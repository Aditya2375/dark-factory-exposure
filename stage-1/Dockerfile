FROM python:3.10-slim

WORKDIR /app

RUN mkdir -p /app

COPY server.py ./

ENV STATE_FILE=/app/state.json
EXPOSE 3000

CMD ["python", "server.py"]
