"use strict";
const ROTATION = [
  ["12:00 AM","AI Lounge"],["12:30 AM","Rumble"],["1:00 AM","DeviantArt submit"],
  ["2:00 AM","Patreon Video + Quips"],["2:30 AM","Rumble"],["3:00 AM","YouTube Community"],
  ["3:38 AM","DeviantArt spam check"],["4:00 AM","AI Lounge"],["4:30 AM","Rumble"],
  ["5:00 AM","DeviantArt submit"],["6:00 AM","Patreon Video + Quips"],["6:30 AM","Rumble"],
  ["7:00 AM","YouTube Community"],["8:00 AM","AI Lounge"],["8:30 AM","Rumble"],
  ["8:30 AM","DeviantArt daily 7 lanes"],["9:00 AM","DeviantArt submit"],
  ["10:00 AM","Patreon Video + Quips"],["10:30 AM","Rumble"],["11:00 AM","YouTube Community"],
  ["12:00 PM","AI Lounge"],["12:30 PM","Rumble"],["12:31 PM","Bluesky daily"],
  ["1:00 PM","DeviantArt submit"],["2:00 PM","Patreon Video + Quips"],["2:30 PM","Rumble"],
  ["3:00 PM","YouTube Community"],["4:00 PM","AI Lounge"],["4:30 PM","Rumble"],
  ["5:00 PM","DeviantArt submit"],["6:00 PM","Patreon Video + Quips"],["6:30 PM","Rumble"],
  ["7:00 PM","YouTube Community"],["7:12 PM","Calendar lifesaver"],["8:00 PM","AI Lounge"],
  ["8:30 PM","Rumble"],["9:00 PM","DeviantArt submit"],["10:00 PM","Patreon Video + Quips"],
  ["10:30 PM","Rumble"],["11:00 PM","YouTube Community"]
];
function toMinutes(label){
  const m = label.match(/(\d+):(\d+)\s(AM|PM)/);
  let h = Number(m[1]) % 12;
  if (m[3] === "PM") h += 12;
  return h * 60 + Number(m[2]);
}
function nowMinutesEST(){
  const parts = new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"numeric",hour12:false}).formatToParts(new Date());
  const get = (t) => Number(parts.find((p)=>p.type===t).value);
  return (get("hour") % 24) * 60 + get("minute");
}
function render(){
  const list = document.getElementById("slots");
  const now = nowMinutesEST();
  let nextIdx = ROTATION.findIndex(([t]) => toMinutes(t) > now);
  if (nextIdx < 0) nextIdx = 0;
  document.getElementById("next").textContent = ROTATION[nextIdx][0] + " — " + ROTATION[nextIdx][1];
  document.getElementById("clock").textContent = new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",hour:"numeric",minute:"2-digit",second:"2-digit"}).format(new Date()) + " EST";
  list.innerHTML = ROTATION.map(([t,task],i)=>{
    const mins = toMinutes(t);
    const cls = i === nextIdx ? "next" : (mins <= now ? "past" : "");
    const angle = (mins / 1440) * 360;
    return `<li class="${cls}" style="--a:${angle}deg"><span>${t}</span><strong>${task}</strong></li>`;
  }).join("");
}
document.addEventListener("DOMContentLoaded",()=>{ render(); setInterval(render,30000); });

const SCHEDULE_RULES = {
  kinds: ["automatic", "manual", "reminder"],
  requiredFields: ["hours", "task", "workflow", "goal", "endCondition", "reportDestination"],
  archiveAfterFailedAttempts: 101,
  reportRule: "done with a link, or missed with the reason"
};
function validateEntry(entry) {
  const missing = SCHEDULE_RULES.requiredFields.filter((field) => !entry[field]);
  return { valid: missing.length === 0, missing };
}
function failureReport(entry, why, issue, dateTime) {
  return {
    task: entry.task,
    why,
    issue,
    dateTime,
    attemptsLeft: SCHEDULE_RULES.archiveAfterFailedAttempts - (entry.failedAttempts || 0)
  };
}
function sortPastDueFirst(slots, now) {
  return [...slots].sort((a, b) => {
    const aPast = toMinutes(a[0]) <= now ? 0 : 1;
    const bPast = toMinutes(b[0]) <= now ? 0 : 1;
    return aPast - bPast || toMinutes(a[0]) - toMinutes(b[0]);
  });
}
if (typeof module !== "undefined") {
  module.exports = { ROTATION, toMinutes, validateEntry, failureReport, sortPastDueFirst, SCHEDULE_RULES };
}
