# Dark Factory - Exposure track

Starfield x BAND: Dark Factory, Exposure track. Solo entry.

This repository holds three things: the factory that built the work, the room it worked in, and the service the factory produced.

## How to read it

| Path | What it is |
|---|---|
| `FACTORY.md` | The factory: seats, mandates, design choices, what it cost, how it catches bad work |
| `mandates/` | One mandate per seat, named after the seat as the room shows it, each opening with the harness and model that seat runs |
| `room.json` | The room, exported whole and unedited from Band. It is the record of who did what. See the note in `FACTORY.md` on how it was exported |
| `stage-1/` | The service for stage 1, with its `Dockerfile` and `RUN.md` |

## Running a stage

Each stage folder is a complete service on its own. To start stage 1:

```sh
cd stage-1
docker build -t exposure-stage-1 .
docker run -p 8080:8080 exposure-stage-1
curl -s localhost:8080/health
```

`RUN.md` inside the folder has the same instructions in the form the harness reads.

## Track

Exposure is a backend that tracks which software a fleet runs, which published advisories that software is exposed to, and which upgrades to make each day with the maintenance slots available. The specification for each stage is in the event's kickoff package, not here.
