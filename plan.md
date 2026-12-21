# Plan: Stage 1 Backend HTTP Service

## Objective
Implement a robust REST API backend service meeting the Stage 1 specification, complete with a Dockerfile, RUN.md, and thorough tests.

## Parts
1. **Architecture & Schema Design**: Define the state model, routing, validation, and idempotency mechanisms.
2. **Core API Implementation**: Implement all required endpoints (`/health`, `/_test/reset`, `/_test/export`, `/_test/import`, `/tokens`, `/releases`, `/advisories`, `/deployments`, `/scans`, `/changes`, `/exposures`, `/plans`, `/summary`).
3. **Containerization & RUN.md**: Write a production-ready Dockerfile and RUN.md instructions.
4. **Verification**: Run and test the service locally to ensure correctness.

```arch
{
  "kind": "layered",
  "title": "Stage 1 Architecture",
  "layers": [
    { "id": "api", "title": "HTTP API", "items": [
      { "id": "routes", "label": "REST Endpoints" }
    ] },
    { "id": "core", "title": "Service Core", "items": [
      { "id": "state", "label": "State & In-Memory Store" },
      { "id": "idempotency", "label": "Idempotency & Stale Time Guard" }
    ] }
  ],
  "flows": [
    { "from": "api", "to": "core", "label": "HTTP Request" }
  ]
}
```
