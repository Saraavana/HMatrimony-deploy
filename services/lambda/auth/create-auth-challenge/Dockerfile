FROM public.ecr.aws/lambda/python:3.12

COPY requirement.txt .
RUN pip install --no-cache-dir -r requirement.txt

COPY index.py ${LAMBDA_TASK_ROOT}/

CMD ["index.handler"]
