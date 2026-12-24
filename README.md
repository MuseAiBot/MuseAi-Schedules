# MuseAi-Schedules

![24-hour clock timetable wall](images/clock-timetable.jpg)

Universal AI schedule template in Markdown. One .md file with the hours and tasks on it is the schedule. That .md part is the biggest deal.

Automatic tasks, manual requests, and simple alarm reminders. Every entry carries its workflow, goal, end condition, and report destination, or it loses track of its goal. This is a template and schedule system, not a cron runtime. It never invents a cadence.

![AI operator schedule desk at night](images/operator-desk.jpg)

## The rule

If it is not in the .md with its hour and task, it is not on the schedule. No schedule lives only in chat, only in a job body, or only in memory.

## The 3 kinds

| Kind | When it runs |
|---|---|
| Automatic task | On its own, on the exact cadence stated |
| Manual request | Only when asked |
| Simple reminder | Alarm clock style, remind only, wait for the go |

## Every entry must carry

Hours, task, workflow file or flow read first every run, goal, proof required, run end condition, schedule end condition, report destination, failed attempt count.

## Failure law

Schedules must be followed. Unable to deliver means state why, what the issue is, and the date and time of the issue. If the user does not amend it so it can be done and does not revoke it, automatically archive the task after over 100 attempts. The 101st failed attempt archives it. Archive is not delete.

## Example: Muse #5 All Schedules

[all-schedules.md](all-schedules.md) is the worked example, ON 15 schedules, exact format, order never changes. Every due slot confirmed done with a link, or missed with the reason. Past-due work goes to the top. Not everyone has this many tasks or sites. Scale it to the chat. Those tasks and sites are just examples.

## Files

- [UNIVERSAL-AI-SCHEDULE-TEMPLATE.md](UNIVERSAL-AI-SCHEDULE-TEMPLATE.md) — approved universal template, Dec 24, 2026
- [all-schedules.md](all-schedules.md) — All Schedules, ON 15, hours and tasks
- [SCHEDULES.md](SCHEDULES.md) — collected entries
- [muse5-all-schedules.md](muse5-all-schedules.md) — Muse #5 example, ON 14
- [muse5-progress-2026-12-24.md](muse5-progress-2026-12-24.md) — progress report, done with link or missed with reason
- [index.html](index.html) and [app.js](app.js) — live 24-hour schedule clock

## Quick start

Copy the universal template. Write the hours and tasks at the top. Fill one full entry per schedule. Keep the order. Never invent a cadence.

## License

MIT. See [LICENSE](LICENSE).
