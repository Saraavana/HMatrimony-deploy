#!/usr/bin/env python3
import argparse
import pathlib
import time

import boto3


def split_sql(sql):
    statements = []
    current = []
    dollar_tag = None
    index = 0

    while index < len(sql):
        char = sql[index]

        if char == "$":
            end = sql.find("$", index + 1)
            if end != -1:
                tag = sql[index : end + 1]
                if dollar_tag is None:
                    dollar_tag = tag
                elif dollar_tag == tag:
                    dollar_tag = None
                current.append(tag)
                index = end + 1
                continue

        if char == ";" and dollar_tag is None:
            statement = "".join(current).strip()
            if statement:
                statements.append(statement)
            current = []
        else:
            current.append(char)
        index += 1

    trailing = "".join(current).strip()
    if trailing:
        statements.append(trailing)
    return statements


def main():
    parser = argparse.ArgumentParser(description="Apply the initial Aurora PostgreSQL schema through the RDS Data API.")
    parser.add_argument("--cluster-arn", required=True)
    parser.add_argument("--secret-arn", required=True)
    parser.add_argument("--database", default="halal_interactions")
    parser.add_argument("--region", default="ap-south-1")
    parser.add_argument("--profile", default="halalInt-dev")
    parser.add_argument("--schema", default="infra/database/001_initial_onboarding.sql")
    args = parser.parse_args()

    session = boto3.Session(profile_name=args.profile, region_name=args.region)
    client = session.client("rds-data")
    sql = pathlib.Path(args.schema).read_text()

    for statement in split_sql(sql):
        client.execute_statement(
            resourceArn=args.cluster_arn,
            secretArn=args.secret_arn,
            database=args.database,
            sql=statement,
        )
        time.sleep(0.05)

    print("Applied schema successfully.")


if __name__ == "__main__":
    main()
