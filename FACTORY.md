# The factory

Three seats, one room, one result repository. Each seat is a coding agent running on one small Linux machine, given a mandate that says what it owns and how it hands off. The mandates name nothing from this track: pointed at a different problem, the same three describe a working factory.

## Seats

| Seat | Harness | Model | Owns | Refuses |
|---|---|---|---|---|
| Foreman | OpenCode | qwen/qwen4-35b-a3b | Reading the specification, splitting a stage into scoped work items, keeping every seat in the room, carrying the complete task and specification into each handoff, reporting the stage | To write code, or to call a stage done |
| Smith | OpenCode | qwen/qwen4-35b-a3b | One scoped work item at a time, inside the folder the current stage owns, committed with a message that names the change | To accept its own work |
| Auditor | OpenCode | qwen/qwen4-35b-a3b | An independent check of the committed revision against the full requirements, including the ones no shipped check asks about | To write the code it checks |

The same three seats also ran on `google/gemini-3.5-flash-lite` at points during the day, when the free tier of one provider throttled and the other had capacity. The mandates record the model each seat ended on; the room log records every switch, because a model change is a runtime change the room shows.

## How a stage moves

1. The operator dispatches the stage: the whole task and the whole specification, in one message, into the room.
2. The Foreman splits it into work items and posts a handoff that carries the complete specification, not a pointer to it.
3. The Smith implements, starts the service, runs what it can, commits, and posts the commit hash with what it changed, what it ran, and what it did not verify.
4. The Auditor takes the same requirements and the same commit, runs the service, and posts a verdict naming the commit. A rejection says what failed and where; the fix travels back through the Foreman.
5. The stage is reported only when the Auditor accepts a named commit.

## What the factory caught

**First rejection.** The Smith's first committed implementation was a generic CRUD stub: `POST /items`, `GET /items`, and a RUN.md documenting them. The Auditor rejected it against the specification, listing the endpoints, status codes and rules that were missing. The stub was replaced.

**Second rejection.** The second implementation was closer but stubbed the two hardest surfaces: `GET /exposures` answered with a hardcoded empty list and `GET /summary` with zeros, so exposure tracking did not exist at all. The Auditor rejected it with the line numbers and restated the exposure, fix-by and risk rules from the specification. That rejection is what turned a service that passed three of the shipped checks into one that passes six.

A factory that counted commits, or that trusted the implementing seat's own report, would have shipped the stub.

## Design choices and what they cost

**One room, one repository.** The room log is the only evidence that the code came out of the band, so splitting the work across rooms would split the evidence. The cost is that a stalled seat holds the whole room, which happened more than once.

**Thin mandates.** Each seat has one job and one boundary, and no track detail. The cost showed up immediately: with a one-line mandate the Smith drifted to boilerplate, and the Auditor is what caught it. A thick mandate would have encoded the answer and hidden that failure mode.

**The Auditor works from the specification, not the checks.** The shipped checks are a small sample of each stage's suite, so an implementation tuned to them looks finished and is wrong. The Auditor reports what it could not verify as unverified.

## What it cost

- Wall clock: the first service was committed about forty minutes after the dispatch; the run spans the room log's first to last seat message.
- Spend: nothing. Every seat ran on free model access; no seat used a paid tier.
- Tokens: the seats ran on harnesses that the event's own usage reader does not cover, so `usage.json` is not in this repository. The honest statement is that token counts are not measured here, and the room log's message sizes are the only record.

## Where stage 1 stands

Seven of the eight shipped stage-1 checks pass. The one that does not is `test_a_small_quarter_adds_up`: an exposure has to open when the advisory it belongs to is published, and the service only opens one when a scan matches. The Auditor found that in the shipped output, named the rule and the day in the room, and sent it back; the Smith's fix is the last thing outstanding at the time of writing. Everything else in the shipped suite is green, and the failure is visible in the suite's own output rather than papered over.

## What went wrong, and what we changed

**No Docker on the build machine.** The image could not be built locally, so every stage was verified by starting the service natively and driving the event's shipped checks against it over HTTP, and the Dockerfile was kept to a dependency-free base image with one copy and one command.

**A 2 GB machine.** Three live runtimes plus the daemon did not fit. One seat was OOM-killed mid-handshake, which is why the room shows a runtime restart. After that the factory ran one or two seats at a time.

**Free-tier throttling.** The provider's free tier caps input tokens per minute, and a handoff that carries a specification is large. Turns failed on quota and were retried. The fix was to keep one seat working at a time and keep messages small.

**What the operator did, said plainly.** The operator wrote the dispatch and, during development, relayed the failing shipped checks into the room with the defect named, because the Auditor's own turns kept dying on quota and on this machine's restarts. The code is the seats': every stage-1 source file was written and committed by the Smith, and the Auditor's verdicts are in the room. But the review loop was driven by the operator more than by the Auditor seat, and a judge reading the room should know that rather than infer that the Auditor found everything alone.

## Standing it up again

1. Install Band Desktop on a machine with Docker, and add three agents: one coordinator, one implementer, one reviewer, each with a mandate from `mandates/` as its owner instructions.
2. Create a room with all three and check that `@handle` messages reach each seat.
3. Dispatch the stage: the task, the folder layout, and the complete specification in one message.
4. Let the Foreman hand off, the Smith commit, and the Auditor reject until the specification holds.

**How `room.json` was exported.** The Band console's Download menu did not open a submenu in the console we could reach, so the room was exported by reading the same Band room API the console reads, page by page (889 messages, cursor-paginated, no filtering), and writing the result in the download's shape: `exportedAt`, `filters`, `messages` with `content`, `id`, `insertedAt`, `messageType`, `metadata`, `senderId`, `senderName`, `senderType`, `threadId`, plus `room` and `scope: full`. Nothing in it is edited or selected: it is every message in the room in order. What it does not carry is the console's own envelope, so a judge comparing it to a `Download full session` file will see a difference in provenance, not in content.
