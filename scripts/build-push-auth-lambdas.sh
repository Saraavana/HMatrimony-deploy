#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TF_DIR="${TF_DIR:-$ROOT_DIR/infra/terraform}"
AWS_PROFILE="${AWS_PROFILE:-halalInt-dev}"
AWS_REGION="${AWS_REGION:-ap-south-1}"
IMAGE_TAG="${IMAGE_TAG:-dev}"

tmp_repos="$(mktemp)"
trap 'rm -f "$tmp_repos"' EXIT

terraform -chdir="$TF_DIR" output -json auth_lambda_ecr_repository_urls | python3 -c '
import json
import sys

repos = json.load(sys.stdin)
for key in sorted(repos):
    print(f"{key} {repos[key]}")
' > "$tmp_repos"

if [ ! -s "$tmp_repos" ]; then
  echo "No auth Lambda ECR repositories found. Run Terraform apply with enable_auth_lambdas=false first." >&2
  exit 1
fi

first_repo="$(awk "NR==1 {print \$2}" "$tmp_repos")"
registry="${first_repo%%/*}"

aws ecr get-login-password \
  --profile "$AWS_PROFILE" \
  --region "$AWS_REGION" |
  docker login --username AWS --password-stdin "$registry"

while read -r lambda_key repository_url; do
  lambda_dir="${lambda_key//_/-}"
  context_dir="$ROOT_DIR/services/lambda/auth/$lambda_dir"

  if [ ! -d "$context_dir" ]; then
    echo "Missing Lambda source directory: $context_dir" >&2
    exit 1
  fi

  image_uri="$repository_url:$IMAGE_TAG"
  echo "Building $lambda_key -> $image_uri"
  docker build --platform linux/amd64 -t "$image_uri" "$context_dir"
  docker push "$image_uri"
done < "$tmp_repos"
