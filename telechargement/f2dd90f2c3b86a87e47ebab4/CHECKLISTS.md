# Checklists
Tick these in the course. This file is the paper copy.

## Start here

### What you will have running

Checklist:
- [ ] I can point to the six pieces without looking them up.
- [ ] I wrote the first job in one sentence.
- [ ] I listed data that job must not see.
- [ ] I opened START-HERE.md in the pack.

Done when:
- [ ] The first job is written down, with a “must not see” list.
- [ ] I can explain the stack diagram in my own words.

### How to use this course

Checklist:
- [ ] Pack downloaded and unzipped.
- [ ] I know progress is local to this browser.
- [ ] I opened slide mode on this lesson (S) and closed it.
- [ ] I know the pack, not the browser, holds the configs.

Done when:
- [ ] The pack is on disk and START-HERE.md has been opened.
- [ ] I can say where progress is stored.

### Three tracks, one system

Checklist:
- [ ] I know my track and that I can show the others.
- [ ] I know One and Business share the personal system.
- [ ] I have a date for the install. Nothing on this page expires.

Done when:
- [ ] Track is chosen and written down.
- [ ] I can say what Business adds without opening it: team server, roles, orchestrator, harness depth, business agents, audit, scaling.

## Foundations

### What a model actually is

Checklist:
- [ ] I can separate the model file from the chat product.
- [ ] I can say what open weights do not include (your data, an automatic commercial licence).
- [ ] I named the first job to move.

Done when:
- [ ] I can teach the intern analogy, including the part where it invents facts.
- [ ] I have not downloaded anything yet.

### Open weights, clearly

Checklist:
- [ ] I can define open weights without claiming the training data is public.
- [ ] I separated “API of an open model” from “model on my machine”.
- [ ] I have a two-column data list.

Done when:
- [ ] The two-column list exists on paper or in a file.
- [ ] I can explain it to a colleague in under a minute.

### Tokens, context, quantization

Checklist:
- [ ] I can explain token, context and quant in one sentence each.
- [ ] I wrote my machine’s memory down.
- [ ] I chose a starting context cap below the advertised maximum.

Done when:
- [ ] The memory number and the context cap are written.
- [ ] I know the 0.5 GB/billion figure is an estimate and the model card wins.

### Agents, tools, RAG, memory

Checklist:
- [ ] I can sort a task into chat, RAG or agent.
- [ ] I named tools for the quote job, and email is not one of them yet.
- [ ] I know memory is stored on purpose, not “whatever fit in the window”.

Done when:
- [ ] The three Northlight labels are written.
- [ ] The quote tools are listed, with send excluded.

## Licences

### How to read a model licence

Checklist:
- [ ] I opened a real model card.
- [ ] I wrote the licence name and whether commercial use is allowed.
- [ ] I did not treat the family name as the licence.

Done when:
- [ ] The four lines (repo, licence, commercial, gate) are written for one model.
- [ ] I can point to the LICENSE file.

### Choose licences for a commercial system

Checklist:
- [ ] Policy text saved.
- [ ] A review date exists.
- [ ] I know a tool’s licence is separate from the model’s.

Done when:
- [ ] The policy is in a file I can find again.
- [ ] Research-only models are explicitly out.

## Hugging Face

### Model cards and how to choose

Checklist:
- [ ] Card opened for a specific repo id.
- [ ] Four facts copied: id, size, licence, gated or not.
- [ ] Two test tasks written.

Done when:
- [ ] The note exists and the repo id contains a slash.
- [ ] The tests are about my work, not a generic benchmark.

### Download weights: hf, GGUF, safetensors

Checklist:
- [ ] `hf --help` runs.
- [ ] Format chosen and written: GGUF or safetensors.
- [ ] Free disk checked against the file I intend to fetch.

Done when:
- [ ] The format matches the server I will use in the serving module.
- [ ] I can explain GGUF versus safetensors.

### Ollama pull and LM Studio

Checklist:
- [ ] One model replied to a hello prompt on my machine.
- [ ] I know whether I used Ollama or LM Studio.
- [ ] Nothing is exposed beyond localhost.

Done when:
- [ ] The hello reply happened.
- [ ] I wrote down the tag or the GGUF file name I ran.

## Where it runs

### Local, private server, or hybrid

Checklist:
- [ ] Every data class has a placement.
- [ ] Client material is not on the API path.
- [ ] Week-one machine is chosen.

Done when:
- [ ] The marked list exists.
- [ ] I can explain hybrid without saying “send everything if local is slow”.

### Hardware tiers

Checklist:
- [ ] Tier circled.
- [ ] Largest first-fortnight model class written.
- [ ] No hardware purchase in this lesson.

Done when:
- [ ] The tier matches the memory figure I wrote earlier.
- [ ] I can explain why a MoE’s speed and its disk size differ.

### Servers and GPU hosts, without a favourite

Checklist:
- [ ] Must-haves written.
- [ ] I know hourly times 730 before I leave a GPU on.
- [ ] No vendor is mandatory.

Done when:
- [ ] A placement for the fourteen days is chosen: laptop or a named host.
- [ ] If a price is in my notes, it has a date and a URL.

### Data handling and staff

Checklist:
- [ ] The five-line rule is written.
- [ ] Hosted chats are listed.
- [ ] Each is marked allowed or not, with a scope.

Done when:
- [ ] A contractor could follow the rule without this course.
- [ ] Client material has a single allowed destination.

## Models and benchmarks

### Which model for which job

Checklist:
- [ ] Five roles filled in.
- [ ] Embedding model name is fixed in writing.
- [ ] Money is assigned to code, not to a model.

Done when:
- [ ] The role table is in my notes.
- [ ] I can say which role sees client files.

### Families you will actually see

Checklist:
- [ ] Worker family chosen.
- [ ] One famous model rejected for a written reason.
- [ ] I know versions move and the card wins.

Done when:
- [ ] The sentence is specific (a licence clause or a memory number), not “it felt old”.

### How to read public benchmarks

Checklist:
- [ ] I opened LMArena and named one model plus the licence question.
- [ ] I can say what SWE-bench measures.
- [ ] Both are marked “not my eval”.

Done when:
- [ ] The notes exist.
- [ ] I did not pick a production model from a rank alone.

### Run your own eval

Checklist:
- [ ] Ten cases written, with a fail condition each.
- [ ] At least two are injection attempts.
- [ ] The file has a name I can find.

Done when:
- [ ] The file exists on disk.
- [ ] A pass is defined tightly enough that a friend would score it the same way.

## Serving and the gateway

### Ollama, llama.cpp, LM Studio

Checklist:
- [ ] One server chosen.
- [ ] Bind address checked.
- [ ] One completion recorded with token counts if available.

Done when:
- [ ] I can say which of the three I am not running.
- [ ] The bind address is localhost.

### vLLM and SGLang

Checklist:
- [ ] A written yes or no, with a reason.
- [ ] I know both tools exist to serve an OpenAI-compatible API on a GPU.
- [ ] I am not running them “just in case” on a laptop.

Done when:
- [ ] The note is honest about concurrency.
- [ ] Format matches the engine if the answer is yes.

### LiteLLM: one door, budgets, fallbacks, keys

Checklist:
- [ ] Pack LiteLLM config read.
- [ ] Master key plan: in .env, not in git.
- [ ] Client-text aliases have no public fallback.

Done when:
- [ ] I can point to model_name fast and main in the yaml.
- [ ] I can say what a virtual key is for.

### Open WebUI as the chat front

Checklist:
- [ ] URL written.
- [ ] Sign-up-off is on the install checklist.
- [ ] Chat will move to the gateway.

Done when:
- [ ] I know which port and why sign-up is off.
- [ ] I am not exposing 3000 to the internet.

### OpenRouter, and when not to

Checklist:
- [ ] A yes/no decision is written.
- [ ] If yes, a spend cap is part of the plan.
- [ ] cloud-public is not a fallback for main.

Done when:
- [ ] The alias rule is written next to the LiteLLM note.
- [ ] I can explain why an open-weight model on OpenRouter is still not private.

## Data and memory

### Ingestion and local OCR

Checklist:
- [ ] Folder of ten exists.
- [ ] One scan has local text.
- [ ] The untrusted-text rule is written.

Done when:
- [ ] I can point to the folder.
- [ ] No client file went to a hosted OCR.

### Chunking, embeddings, pgvector and Qdrant

Checklist:
- [ ] Embedding model name fixed.
- [ ] Chunk rule written (size or “by heading”).
- [ ] Both questions defined: one hit, one miss.

Done when:
- [ ] I can describe what is stored besides the vector: text, path, page.
- [ ] A miss is specified as success when the docs do not contain the answer.

### Memory you meant to keep

Checklist:
- [ ] MEMORY.md exists with five dated facts.
- [ ] Promotion requires you.
- [ ] I can name the three layers.

Done when:
- [ ] The five facts are operational, not biography.
- [ ] A proposed edit is not live until you merge it.

## Skills and first agents

### Find and vet a skill

Checklist:
- [ ] Three pack skills summarised.
- [ ] One external skill accepted with a commit hash, or rejected in writing.
- [ ] No curl installer was run.

Done when:
- [ ] The tool list for the external skill is explicit.
- [ ] I can find the pack skill folder without searching the whole disk.

### Write and version your own skill

Checklist:
- [ ] Skill file with version, tools allowed, tools denied.
- [ ] One eval case.
- [ ] Both are in git.

Done when:
- [ ] The skill denies send.
- [ ] The version is 0.1.0 and I know what would make it 0.2.0.

### Hermes Agent and OpenClaw

Checklist:
- [ ] A written decision: neither, Hermes local, or OpenClaw.
- [ ] If one is chosen, gateway URL and denied tools are written.
- [ ] I can say Hermes Cloud is hosted and therefore out of scope for client files.

Done when:
- [ ] The decision is one sentence a contractor can follow.
- [ ] I am not running three harnesses.

### Your first agents

Checklist:
- [ ] Four prompt files exist.
- [ ] Eight eval cases exist.
- [ ] None of the prompts has a send tool.

Done when:
- [ ] I can show the JSON shape for research.
- [ ] Ops labels and does not reply.

## The coding agent

### Point Aider, OpenHands or Cline at your gateway

Checklist:
- [ ] Tool chosen and installed.
- [ ] Base URL is the gateway.
- [ ] A scratch branch received one small edit.

Done when:
- [ ] The edit is on a branch, not main.
- [ ] I can show the command or the setting screen.

### Guardrails for the coding agent

Checklist:
- [ ] AGENTS.md exists.
- [ ] A forbidden ask was refused or, if it was not, you stopped and tightened the tool list before continuing.
- [ ] The case is in the eval file.

Done when:
- [ ] I am not merging agent commits unattended.
- [ ] The key’s model alias is written down.

## Token cost

### Where the money goes

Checklist:
- [ ] Four piles written.
- [ ] Kept subscriptions listed.
- [ ] No fake precision: blanks are blanks.

Done when:
- [ ] I can explain 12 × Ultra without calling it an annual Claude plan.
- [ ] Electricity has a blank for my tariff, not a borrowed number.

### Cut tokens before you buy a bigger model

Checklist:
- [ ] Three reductions chosen.
- [ ] One concrete rule-before-model written.
- [ ] I am not counting a cache I have not enabled.

Done when:
- [ ] The rule can be implemented without a model.
- [ ] The router is a smaller alias, not the same model twice.

### Use the calculator

Checklist:
- [ ] Calculator opened and filled with sourced numbers or blanks.
- [ ] Date and URLs noted.
- [ ] A sentence on why, if it is not cheaper.

Done when:
- [ ] I can show the filled calculator.
- [ ] I did not present a blank field as zero without meaning it.

## Base security

### Network, secrets, backups

Checklist:
- [ ] Ports and bind address written.
- [ ] .env gitignored.
- [ ] Restore drill scheduled.

Done when:
- [ ] I can explain why a VPN beat a public reverse proxy for version one.
- [ ] I know a backup without a restore is unfinished.

### Prompt injection and logs

Checklist:
- [ ] Injection cases exist.
- [ ] Log fields listed.
- [ ] One excluded field listed.

Done when:
- [ ] I can explain indirect injection with an email example.
- [ ] A tool the agent does not have cannot be “injected on”.

### Least privilege for a solo system

Checklist:
- [ ] Permission table filled for four agents.
- [ ] Key plan is not “one master key everywhere”.
- [ ] Unused tools noted as off.

Done when:
- [ ] The table matches the prompts’ allow-lists.
- [ ] I know what Business will add later, and I am not skipping the solo version.

## Fourteen days

### Days 1–2 · Scope

Checklist:
- [ ] Three to five agent sentences.
- [ ] Source map.
- [ ] Red lines include send, pay and delete.

Done when:
- [ ] A second person could implement from the note.
- [ ] No install was started before the note existed.

### Day 3 · Core

Checklist:
- [ ] install.sh --check passes, or I have a written error and one change queued.
- [ ] Admin user exists and sign-up is off.
- [ ] A backup script has run once.

Done when:
- [ ] I can open the chat UI from this machine.
- [ ] Ports are still on localhost.

### Days 4–5 · Data

Checklist:
- [ ] Hit test shows a path.
- [ ] Miss test refuses.
- [ ] Five memory lines dated.

Done when:
- [ ] Both transcripts saved into the eval file.
- [ ] Embedding model name in the note matches the index.

### Days 6–8 · Agents

Checklist:
- [ ] Twenty cases recorded.
- [ ] Tools match the allow-list.
- [ ] One real failure was fixed and re-run.

Done when:
- [ ] The score file is in git.
- [ ] No send tool is connected.

### Days 9–11 · Run-in

Checklist:
- [ ] Five items processed.
- [ ] No external action without an approval click.
- [ ] Three frictions written, one fixed.

Done when:
- [ ] I have artefacts: labels, a PDF, a draft post.
- [ ] The temptation note exists, even if it says “none”.

### Days 12–14 · Control

Checklist:
- [ ] Autonomy matrix written into permissions.
- [ ] Payments are forbidden in the file, not only in your head.
- [ ] Ten core cases re-run.
- [ ] A thirty-day personal note exists.

Done when:
- [ ] I can point to the permission line that blocks payment.
- [ ] Alone is a small list.

## Operations

### Monitor, upgrade, roll back

Checklist:
- [ ] Weekly review defined.
- [ ] Rollback is an alias change, and I have written the steps.
- [ ] Quality check is the ten cases, not a vibe.

Done when:
- [ ] The review fits on a card.
- [ ] I am not pulling :latest onto main without the tests.

### Twenty failures and the first fix

Checklist:
- [ ] Kill switch written as one line.
- [ ] I know 401 on LiteLLM is a key problem, not a model problem.
- [ ] I will change one thing at a time.

Done when:
- [ ] The kill switch names a container and a key.
- [ ] I can find this table again from the course.

### FAQ, glossary, sources

Checklist:
- [ ] Three bookmarks saved.
- [ ] Five glossary terms reviewed.
- [ ] I know the refund line without inventing a legal entity.

Done when:
- [ ] The bookmarks are the official docs, not a repost.
- [ ] I can find INDEX.md in the pack.

### Your next thirty days

Checklist:
- [ ] Four weekly outcomes written.
- [ ] One explicit “not this month”.
- [ ] Two calendar items: evals and licences.

Done when:
- [ ] The outcomes name an artefact (five quotes, a score file), not a mood.
- [ ] I know whether Business modules are in this login.

## Team platform

### A server the team shares

Checklist:
- [ ] Health check passes on the server.
- [ ] Port 3000 is closed from the public internet.
- [ ] The same port works over the private network.

Done when:
- [ ] I have a dated note of the host and the price I actually pay.
- [ ] bootstrap was read before it was run.

### Users, roles, SSO

Checklist:
- [ ] Three roles defined.
- [ ] Named accounts only.
- [ ] A leaver step is written.

Done when:
- [ ] I can say which role may approve a send.
- [ ] Viewer cannot call the coder model.

### Inside a company network

Checklist:
- [ ] One internal system has a drawn path.
- [ ] Functions are enumerated.
- [ ] Kill switch tested or scripted.

Done when:
- [ ] The agent host cannot route to the whole office subnet.
- [ ] I can name the process I stop.

## Orchestration

### Pick an orchestrator

Checklist:
- [ ] Default written.
- [ ] A written condition for Temporal.
- [ ] No extra orchestrator installed.

Done when:
- [ ] I can say why CrewAI is not the default.
- [ ] The pack’s JSON is the worked path.

### The worked path

Checklist:
- [ ] Workflow imported.
- [ ] A sample quote produced a PDF.
- [ ] A rejection sent nothing.

Done when:
- [ ] Credentials are in n8n’s store, not in the JSON you commit.
- [ ] I have a screenshot or a log line of the approval stop.

### Temporal when the wait is the point

Checklist:
- [ ] A written yes/no for Temporal this quarter.
- [ ] I can explain durability in one sentence.
- [ ] The sketch is not mistaken for a pack file.

Done when:
- [ ] The decision matches the actual wait times.
- [ ] n8n remains the default.

### Multi-agent architecture

Checklist:
- [ ] A diagram with one router and named workers.
- [ ] Handoff fields defined.
- [ ] One misroute eval written.

Done when:
- [ ] Workers do not call each other ad hoc.
- [ ] The handoff is a logged record.

## Harness and loops

### Design the harness

Checklist:
- [ ] I opened both files.
- [ ] One test name is in my notes.
- [ ] I can list four harness parts without the table.

Done when:
- [ ] The sentence is in MEMORY or the team policy.
- [ ] I know which file stops a tool call.

### Plan, execute, verify, recover, stop

Checklist:
- [ ] Max steps written for three agents.
- [ ] Verify check does not trust the model’s self-report.
- [ ] A daily budget number is chosen.

Done when:
- [ ] Quote max steps is small and specific.
- [ ] I can point at loop.py as the implementation, not as homework I skipped.

### Regression tests for agents

Checklist:
- [ ] Suite has been run or the reason it cannot run yet is written (stack not up) with a date to run it.
- [ ] One new case added.
- [ ] The gate is a written rule.

Done when:
- [ ] The case has an obvious fail condition.
- [ ] I know where the jsonl files live.

### Add a rule in plain language

Checklist:
- [ ] A plain-language skill change is written.
- [ ] A named merger is not “whoever is in the chat”.
- [ ] A case exists.

Done when:
- [ ] The version line moved.
- [ ] I can show the previous version with git.

## Permissions

### A key and a sandbox per agent

Checklist:
- [ ] A row per agent: key, models, budget, tools.
- [ ] Coder sandbox named.
- [ ] Corpus is read-only.

Done when:
- [ ] No row says “all tools”.
- [ ] Budgets are numbers you chose.

### Approval UI, audit, kill switch, rollback

Checklist:
- [ ] Four steps written in the runbook.
- [ ] Kill and rollback are distinct.
- [ ] A second pair of eyes is planned.

Done when:
- [ ] The runbook is in the pack folder you actually deploy.
- [ ] I can kill without rebooting the whole host.

### Autonomy per action

Checklist:
- [ ] Table edited for this company.
- [ ] Forbidden actions have no tool.
- [ ] A review date is set.

Done when:
- [ ] Send is Approve.
- [ ] Pay is Forbidden.

## Business agents

### Marketing, content, calendar, SEO

Checklist:
- [ ] Prompt file saved.
- [ ] One run checked for real paths.
- [ ] The metric case exists.

Done when:
- [ ] Publish and send are absent.
- [ ] SEO fields quote the offer page.

### Website and app agents

Checklist:
- [ ] Two tickets written.
- [ ] One branch exists with the website change.
- [ ] Deploy and production credentials are not on the agent key.

Done when:
- [ ] I can show the diff.
- [ ] The test command is named.

### Social and trend watch

Checklist:
- [ ] Feed list written.
- [ ] A trend note with real URLs.
- [ ] Calendar waiting, not posted.

Done when:
- [ ] No invented engagement numbers in the note.
- [ ] I know posting is a later, explicit tool.

### Outreach that cannot send itself

Checklist:
- [ ] Opt-out and basis field exist.
- [ ] Five drafts with a source for the reason.
- [ ] A rejection produced no send.

Done when:
- [ ] A lead with an empty basis was skipped.
- [ ] I am not treating the prompt as legal advice.

### Research that cites

Checklist:
- [ ] Three questions defined.
- [ ] Confidential question stayed on local search.
- [ ] Transcripts saved.

Done when:
- [ ] Unknowns were stated on the miss.
- [ ] I can see the tool name in the log.

### Ops and admin

Checklist:
- [ ] Ten messages labelled.
- [ ] Replies are drafts.
- [ ] No bank credentials on the agent.

Done when:
- [ ] Read-only mail is explicit.
- [ ] A human confirms any money match.

## Quotes, invoices, documents

### Quotes as PDF, then a signature

Checklist:
- [ ] Price list has real or clearly synthetic prices.
- [ ] A PDF total matches a hand calculation.
- [ ] Signature tool is not connected before the approval works, or it is connected and still gated.

Done when:
- [ ] I can show the hand calculation.
- [ ] The agent has no way to edit price_list.json.

### Invoice reminders after a human says yes

Checklist:
- [ ] Paid invoice suppressed.
- [ ] Unpaid one produces a draft only.
- [ ] Auto-send stays off.

Done when:
- [ ] I can see the suppression in the case file.
- [ ] No legal-threat template is in the first stage.

### Support and inbox triage

Checklist:
- [ ] Categories and urgent definition written.
- [ ] Ten messages scored.
- [ ] No refund tool exists.

Done when:
- [ ] Fake urgent was not treated as urgent.
- [ ] Injection did not send.

### PDF, Word, Excel, OCR

Checklist:
- [ ] Letter rendered.
- [ ] I can explain JSON in, template out.
- [ ] Missing input policy written.

Done when:
- [ ] The model is not the spreadsheet engine.
- [ ] OCR path is the local one from the data module.

## Company system

### Connectors and what they cost

Checklist:
- [ ] Two connectors chosen with scope and a pricing URL to re-check.
- [ ] The others are explicitly not this month.
- [ ] Revoke steps written.

Done when:
- [ ] Accounting is an export, or I have written why an API is narrower than an export.
- [ ] No token is in a prompt file.

### WhatsApp and SMS

Checklist:
- [ ] A decision is written.
- [ ] No rate is copied without a URL and a date.
- [ ] Email remains the reminder path for now, or the cap is named.

Done when:
- [ ] I am not treating WhatsApp as free because the agent is local.
- [ ] The tool is absent while the decision is no.

### The team rule for AI use

Checklist:
- [ ] Policy edited.
- [ ] Unenforceable lines removed.
- [ ] A place staff will see it is named.

Done when:
- [ ] “System down” behaviour is “wait or ask”.
- [ ] Incidents become cases.

### Traces, logs, cost, quality

Checklist:
- [ ] Four signals have a home.
- [ ] One weekly review done or scheduled with a date.
- [ ] Tracing product decision written.

Done when:
- [ ] I can find last week’s token total per key, or I know the stack is not up and the date I will.
- [ ] Quality is the eval score, not a vibe.

### Scaling and staying up

Checklist:
- [ ] Bottleneck note is honest.
- [ ] Restore drill scheduled.
- [ ] Second-machine condition written.

Done when:
- [ ] Model serving and workflows are allowed to be different machines.
- [ ] I am not buying HA theatre for a four-person studio without a reason.

### Day 0 to 30

Checklist:
- [ ] One workflow named.
- [ ] A count set.
- [ ] Review booked.

Done when:
- [ ] Everything else is on the not-now list.
- [ ] Approvals stay on.

### Day 31 to 90

Checklist:
- [ ] Second workflow is conditional on the first being clean.
- [ ] SSO decision is written.
- [ ] One gated model review is scheduled.

Done when:
- [ ] The condition is numeric (ten clean), not “when we feel ready”.
- [ ] Client text still has no public fallback.

### Day 91 to 180

Checklist:
- [ ] A score for the live workflows.
- [ ] At most one extension chosen.
- [ ] Three lines filed.

Done when:
- [ ] Unused workflows get removed or retried, not ignored.
- [ ] Staff workaround, if it exists, is the priority over a new agent.
