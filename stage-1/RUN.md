# RUN.md - Stage 1 Exposure Service

## Build the Docker image
```bash
docker build -t exposure-stage-1 ./stage-1
```

## Run the Docker container
```bash
docker run -d -p 3000:3000 -e PORT=3000 --name exposure-app exposure-stage-1
```

## Verify endpoints
- **Health check:**
  ```bash
  curl -i http://localhost:3000/health
  ```
- **Reset test state (`POST /_test/reset`):**
  ```bash
  curl -i -X POST -H "Content-Type: application/json" -d '{
    "teams": [{"team_id": "t1", "token": "team-token-1"}],
    "deployments": [{"deployment_id": "d1", "team_id": "t1", "criticality": 3, "windows": [0, 3]}],
    "feed_token": "feed-token-1",
    "scanner_token": "scanner-token-1",
    "ops_token": "ops-token-1"
  }' http://localhost:3000/_test/reset
  ```
- **Publish a release (`POST /releases`):**
  ```bash
  curl -i -X POST -H "Authorization: Bearer feed-token-1" -H "Idempotency-Key: key-rel-1" -H "Content-Type: application/json" -d '{"package": "libz", "version": "1.2.0", "day": 0}' http://localhost:3000/releases
  ```
- **Publish an advisory (`POST /advisories`):**
  ```bash
  curl -i -X POST -H "Authorization: Bearer feed-token-1" -H "Idempotency-Key: key-adv-1" -H "Content-Type: application/json" -d '{"advisory_id": "A1", "package": "libz", "ranges": [{"introduced": "1.0.0", "fixed": "1.2.0"}], "severity": 75, "likelihood": 120, "day": 3}' http://localhost:3000/advisories
  ```
- **Report scan (`POST /deployments/{id}/scans`):**
  ```bash
  curl -i -X POST -H "Authorization: Bearer scanner-token-1" -H "Idempotency-Key: key-scan-1" -H "Content-Type: application/json" -d '{"day": 4, "packages": [{"package": "libz", "version": "1.0.0"}]}' http://localhost:3000/deployments/d1/scans
  ```
- **Get deployment (`GET /deployments/{id}`):**
  ```bash
  curl -i -H "Authorization: Bearer team-token-1" http://localhost:3000/deployments/d1
  ```
- **Get exposures (`GET /exposures`):**
  ```bash
  curl -i -H "Authorization: Bearer ops-token-1" http://localhost:3000/exposures
  ```
- **Get summary (`GET /summary`):**
  ```bash
  curl -i -H "Authorization: Bearer ops-token-1" http://localhost:3000/summary
  ```
