# MuseAi Schedules

Git-FED order Dec 24, 2026: AI schedules for all side chats.
Three kinds:
1. Automatic tasks - run on their own on a schedule he states
2. Manual requests - he asks, then it runs
3. Simple reminders - alarm clock style, keep in mind, no work done until he says go

Laws:
- Never invent a recurrence cadence. Only schedules he explicitly states.
- All AI schedules need to come with a workflow/flow or else they may lose track of their goals on some events (Git-FED, Dec 24, 2026).
- Every schedule entry must carry: workflow file/flow, goal, end condition, and report destination. An entry missing any of those 4 is incomplete, not ready for the repository.

Entry template:
- Name / kind / cadence or trigger
- Job ID and enabled state, if a scheduled job exists
- Workflow: file or flow to read first each run
- Goal: what done looks like
- End condition: when a run ends, and when the schedule itself ends. If he has not stated a schedule end, write not stated, do not invent one.
- Report destination: exact chat

Status Dec 24, 2026: universal template first. Repository NOT created, and template approved by Git-FED Dec 24, 2026 2:34 PM EST, ~/workspace/museai-schedules/UNIVERSAL-AI-SCHEDULE-TEMPLATE.md. This chat holds the universal template and collects filled entries. The YouTube titling schedule below is that side chat schedule, just a poor example, not the schedule, not the template, not this chat schedule. After template approval and all side chat data in this template, confirm host and name with Git-FED first, then follow GitHub Workflow 1. GitLab gitlab.com/git-fed is home. GitHub git-fed is zero writes by default.

Failure law (Git-FED, Dec 24, 2026): schedules must be followed. If unable to deliver, state why, what the issue is, and the date and time of the issue. If Git-FED does not amend it so it can be done and does not revoke it, automatically archive the task after over 100 attempts, meaning the 101st failed attempt. Archive is not delete.

## Side chat: Check YouTube login status / YouTube titling
Chat: YouTube titling side chat
Role: titling side chat and transcript chat. Transcripts before editing. Titles factual from his exact words.
Schedule size: not vast. 4 automatic tasks, nothing else stated yet.
Shared workflow: ~/workspace/video-editor/workflow/YOUTUBE-TITLING-WORKFLOW.md, read first each run. Verified present Dec 24, 2026, 122 lines.

### Hours and Tasks
- Every 12 hours - Retention check and report - automatic task
- Every 6 hours - Checking titles for YouTube compliance - automatic task
- Daily 9:08 AM America/New_York - Creating transcripts of new podcasts - automatic task
- Daily 9:11 AM America/New_York - Daily YouTube titling check, never publish, Draft - automatic task

### Automatic tasks

#### 1. Retention check and report every 12 hours
- Job: youtube-retention-check-12h, enabled, interval 12h, America/New_York
- Workflow: ~/workspace/video-editor/workflow/YOUTUBE-TITLING-WORKFLOW.md, read first each run
- Goal: fresh retention numbers with proof, retention only, long-form headline, read-only, publish nothing, change nothing
- End condition, run: retention report delivered. Schedule end: not stated.
- Report destination: YouTube titling side chat the YouTube titling side chat

#### 2. Checking titles for YouTube compliance every 6 hours
- Job: youtube-title-compliance-6h, enabled, interval 6h, America/New_York
- Workflow: ~/workspace/video-editor/workflow/YOUTUBE-TITLING-WORKFLOW.md, read first each run
- Goal: new/recent titles checked against title law, violations flagged with exact titles, fix only with transcript/content proof, never publish, delete nothing
- End condition, run: compliance report delivered with every title checked or flagged. Schedule end: not stated.
- Report destination: YouTube titling side chat the YouTube titling side chat

#### 3. Creating transcripts of new podcasts daily
- Job: podcast-transcripts-daily, enabled, daily 9:08 AM America/New_York
- Workflow: ~/workspace/video-editor/workflow/YOUTUBE-TITLING-WORKFLOW.md, read first each run
- Goal: new podcast episodes transcribed before editing, transcript saved, titling plan built from his exact words, titles chosen reported, never publish
- End condition, run: transcripts for new podcasts saved and reported, or plain report that there are no new podcasts. Schedule end: not stated.
- Report destination: YouTube titling side chat the YouTube titling side chat

#### 4. Daily YouTube titling check 9:11 AM America/New_York (existing)
- Job: remind-studio-titling-daily, enabled, daily 9:11 AM
- Workflow: ~/workspace/video-editor/workflow/YOUTUBE-TITLING-WORKFLOW.md, read first each run, follow exactly
- Goal: everything new in the last 7 days titled with titles, descriptions, tags, all settings and thumbnail title prompts, everything Draft, published count always zero, never publish, never ask about publishing
- End condition, run: do not stop until all titles in scope are done, batch by batch, recheck both Draft lists until a full pass finds nothing new untitled, then report counts and titles. Schedule end: not stated.
- Report destination: main chat the main chat, plus dated Markdown file in ~/workspace/your_files/

Gap found Dec 24, 2026, not changed from this chat: only the daily titling job body says follow the workflow exactly. The retention, compliance, and transcript job bodies do not yet say read the workflow first each run. Those 3 job bodies need that line added by whoever owns those jobs, or on Git-FED order here.

### Manual requests
- None stated yet for this chat. Any manual request added later must carry workflow, goal, end condition, and report destination.

### Simple reminders
- None stated yet for this chat. Any reminder added later must carry workflow, goal, end condition, and report destination.
- Existing separate job found: remind-youtube-retention-daily, daily 12:00 PM, reminder only in main chat, do not open Studio, wait for his go.
  - Workflow: none in its job body. Incomplete under the Dec 24 rule.
  - Goal: remind Git-FED the daily retention check is due, do no check itself
  - End condition, run: reminder delivered, wait for his go. Schedule end: not stated.
  - Report destination: main chat the main chat
  - Decision needed: keep it alongside the new automatic 12 hour retention check, or kill it. Not changed.

### Rules that govern the work above (not schedules)
- Title law: Rule #1 factual, adhere to what he says in videos, about the video 100%, alarming/urgency/problematic/controversial themes, read-twice unbelievable, SEO subject first, his name never, every chosen title reported in chat.
- End screens new videos only: Subscribe + Best for viewer + Latest playlist (MuseAi by Meta, Git-fed's Latest Videos Playlist).
- Regular videos both playlists: Latest plus Fedpromptly's popular playlist.
- Podcasts: Late Night with Git-Fed only.

## Still missing
- Schedule data for every other side chat: which chats are in, and for each one its automatic tasks, manual requests, and reminders, with exact cadence/time, workflow file/flow, goal, end condition, and report destination for every entry.
- For this chat: any manual requests, any alarm-style reminders, schedule end conditions if he wants any, and the keep-or-kill call on the old daily 12:00 PM retention reminder.
- The 3 job bodies above that do not yet say read the workflow first each run.
- Repository host and name confirmation before creation. Proposed default to confirm: GitLab gitlab.com/git-fed, name MuseAi-Schedules. Not created.
