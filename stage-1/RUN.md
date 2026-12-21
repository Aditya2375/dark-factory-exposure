# RUN.md - Stage 1 Service

## Build the Docker image
```bash
docker build -t stage-1-service ./stage-1
```

## Run the Docker container
```bash
docker run -d -p 3000:3000 --name stage-1-app stage-1-service
```

## Verify endpoints
- **Health check:**
  ```bash
  curl -i http://localhost:3000/health
  ```
- **Create an item:**
  ```bash
  curl -i -X POST -H "Content-Type: application/json" -d '{"name": "test item", "value": 42}' http://localhost:3000/items
  ```
- **List all items:**
  ```bash
  curl -i http://localhost:3000/items
  ```
- **Get item by ID:**
  ```bash
  curl -i http://localhost:3000/items/<ID>
  ```
