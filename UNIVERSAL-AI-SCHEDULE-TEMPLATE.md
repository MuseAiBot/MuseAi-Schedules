# Universal AI Schedule Template

Git-FED, Dec 24, 2026. Approved by Git-FED Dec 24, 2026 2:34 PM EST. Every side chat schedule uses this template. One template, every chat, no exceptions invented per chat.

## Laws

1. AI schedules must be followed.
2. Never invent a recurrence cadence. Only a cadence or time Git-FED explicitly states.
3. Every schedule comes with a workflow/flow, or it may lose track of its goals on some events. Read the workflow first, every run.
4. Every entry carries workflow, goal, end condition, and report destination. Missing one means incomplete, not ready.
5. If the agent is unable to deliver on the task, it must state why, what the issue is, and the date and time of the issue.
6. Git-FED can then amend the task so it can be done, or revoke it.
7. If Git-FED does not amend it so it can be done, and does not revoke it, the agent must automatically archive the task after over 100 attempts to complete it. Over 100 means the 101st failed attempt archives it.
8. Archive is not delete. Archived means the scheduled job is disabled, the entry and its full attempt log are kept under Archived, Git-FED is told it was archived and why, and it only comes back on his order.
9. All schedules must be in a .md file with the hours and task on it (Git-FED, Dec 24, 2026). This .md part is the biggest deal. The .md is the schedule. No schedule lives only in chat, only in a job body, or only in memory. If it is not in the .md with its hour and task, it is not on the schedule.

## The 3 kinds

- Automatic task: runs on its own on the cadence Git-FED states.
- Manual request: runs only when Git-FED asks.
- Simple reminder: alarm clock style. Remind only, do no work, wait for his go.

## Required .md file for every side chat, the biggest deal

One .md schedule file per side chat, and it must look like the Muse #5 example below, scaled to that chat. Not everyone will have this many tasks or sites to post on. Muse #5 tasks, sites, hours, and counts are just examples. A chat with 2 tasks has 2 lines. A chat with no posting has no posting rotation and no cadence by account. Never copy another chat tasks or sites in to fill the file, and never invent an hour.

The .md reads top to bottom in this order:
1. Title, updated date and time, how many schedules are ON, everything else OFF
2. Rules for that chat
3. Hours and tasks, every day, in time order, grouped with --- separators when the day is long
4. Running on top of the rotation, only if that chat has interval work on top
5. Cadence by account or by task, only for accounts and tasks that chat actually has
6. Details sections, only where a task needs them, like plan details or caps
7. Full entries, workflow, goal, end condition, report destination, failed attempts, for every schedule counted ON

```markdown
# All Schedules

Updated: [YYYY-MM-DD HH:MM timezone]
ON: [number] schedules. Everything else is OFF.

Rules:
- Every due slot: confirm done WITH A LINK, or missed WITH THE REASON.
- Past-due work goes to the top of the schedule for immediate work and everything else gets pushed back. 2 past-due = 2 now.
- [any priority, skip, cap, or never rule Git-FED stated for this chat, with date]

## Hours and Tasks, every day, [timezone]

- [hour] — [task]
- [hour] — [task]
---
- [hour] — [task]
- On his ask — [manual task]

## Running on top of the rotation
[only if this chat has it, otherwise leave this section out]
- Every [cadence Git-FED stated] — [task], [report destination]

## Cadence by account
[only accounts and tasks this chat actually has, otherwise Cadence by task, or leave out]
- [account or task]: [cadence, hours, per day count, cap if any]

## [Task] details
[only where needed]

## Entries
[full template entry for every schedule counted ON, same order]
```

A task in Hours and Tasks with no full entry below it is incomplete. A full entry with no line in Hours and Tasks is incomplete. Both must match, and both must match the ON count at the top. Manual requests have no hour, write on his ask. Reminders carry the exact reminder hour Git-FED stated.

Hours plus task table form also satisfies the hours requirement, for a small schedule:
| Hours | Task | Kind |
|---|---|---|
| [hour / cadence] | [task] | [automatic / manual / reminder] |
Example on file: ~/workspace/video-editor/workflow/SCHEDULE.md. The Muse #5 All Schedules look above stays the standard look. Table or list, the hours and task must both be on the .md.

Muse #5 example on file: ~/workspace/museai-schedules/muse5-all-schedules.md, ON 14 schedules, updated 2026-12-24 08:03 EST. Example only. Its posting sites, 14 schedules, and hours belong to Muse #5, nobody else.

## Copy this for every schedule entry

```markdown
### [Task name]
- Side chat: [chat name]
- Chat ID: [chat id]
- Kind: [automatic task / manual request / simple reminder]
- Trigger: [exact cadence or time Git-FED stated, with timezone / on his ask / reminder time he stated]
- Job ID: [scheduled job id, or none]
- Status: [active / blocked / archived / revoked]
- Workflow: [workflow file or flow, read first every run]
- Goal: [what delivered looks like, in plain words]
- Proof required: [link, count, screenshot, file, read-back, or other proof he can check]
- End condition, run: [when one run is done]
- End condition, schedule: [when the schedule itself ends, or not stated]
- Report destination: [exact chat]
- Failed attempts: [count, starts at 0]
- Last failure: [date, time, timezone, why, issue, or none]
- User action needed: [amend so it can be done / revoke / none]
```

## Failure protocol, every failed attempt

A failed attempt is one run or one manual try that cannot deliver the goal. Internal retries inside that same run are part of that 1 attempt, not separate attempts.

On every failure, report to the report destination and log it in the entry:

```markdown
- Attempt: [number]
- Date and time of issue: [YYYY-MM-DD, time, timezone]
- Task: [task name, side chat, job ID]
- Why it could not deliver: [plain reason]
- What the issue is: [exact blocker, error, missing access, missing data, or refusal reason]
- What was tried: [steps actually taken, with proof]
- What Git-FED can amend: [exact change that would make it doable]
- Revoke option: [say revoke and it stops and archives]
- Attempts left before automatic archive: [101 minus failed attempts]
```

Rules inside the failure protocol:
- Never report failure with no why, no issue, or no date and time.
- Never silently skip a run. No delivery means a failure report.
- Never claim done without the proof named in the entry.
- A successful delivery resets failed attempts to 0.
- An amendment from Git-FED resets failed attempts to 0, because it is a changed task.
- A revocation from Git-FED archives it immediately, no waiting for 100.
- At failed attempt 101, with no amendment and no revocation, archive it automatically in that same run and report: task name, side chat, job ID, first failure date and time, last failure date and time, total attempts, why it could not deliver, and that it is archived not deleted.

## Reminder entries

A reminder delivers when the reminder itself is sent on time to the report destination. It does no work beyond the reminder. If the reminder cannot be sent, the failure protocol above applies the same way.

## Manual entries

A manual request has no cadence. Trigger is Git-FED asking. Every time he asks and it cannot deliver, that is 1 failed attempt under the same protocol, same 101 archive rule.

## Repository gate

- Template approved by Git-FED Dec 24, 2026 2:34 PM EST. Repository gate is open, never ask where repositories go, answer always MuseAiBot GitHub, if not available create on GitLab until GitHub is working.
- After approval, every side chat schedule is written in this template first.
- Only then is the repository created, host and name confirmed with Git-FED first, GitLab gitlab.com/git-fed is home, GitHub git-fed zero writes by default, then GitHub Workflow 1.
- The YouTube titling schedule is that side chat schedule and was just a poor example. It is not the schedule and not the template. This chat holds the universal template and collects the filled entries.
