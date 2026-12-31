// How-to guide
const guide=(title,steps)=>`<details class="card"><summary><b>${title}</b></summary><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol></details>`;
function helpView(){const staff=[["Start of shift",["Open Overview and play <b>Today's challenge</b>.","Read any alerts and announcements.","Check your tables and what is unavailable."]],
  ["During your shift",["Open <b>Tasks</b> and tick each job as you finish it.","Report problems in your handover.","Check <b>Bookings</b> before guests arrive."]],
  ["End of shift",["Finish the Closing checklist.","Send any handover note."]],
  ["Challenge and points",["Five questions a day: 10 points for playing, 10 for each right answer, 20 extra for all five.","<b>Daily three</b>: a guest scenario, a house standard and a recipe, 10 points each right answer.","Play on each working day to keep your streak. Days off do not break it.","Team goal: 80% of those on shift play each day."]],
  ["Training and events",["<b>More → Training</b>: read each section and tap <b>I have read this</b>.","Take the menu quiz under <b>Menu</b>. Your answers are counted.","<b>More → Progress</b> shows your score.","<b>More → Events</b> shows private functions.","<b>More → Complaints</b> logs a guest complaint.","On <b>Bookings</b>, tap <b>No-show</b> if a guest does not come."]],
  ["Leave and PIN",["<b>More → Leave</b> to ask for days off.","<b>More → Staff</b> to change your PIN.","Never share your PIN. Sign out on a shared phone."]]],
  boss=[["Running the shift",["<b>Team</b>: choose Morning or Evening, then <b>Split evenly</b> and adjust tables.","Post announcements and unavailable items in <b>Notices</b>.","Verify each person's checklist under <b>Team</b>."]],
  ["Leave and reports",["Approve or decline under <b>More → Leave</b>, then update the rota site.","<b>More → Settings</b> edits checklists, menu items and recipes."]],
  ["Training, events and records",["<b>More → Progress</b> shows what each person has read and their quiz score.","<b>More → Events</b> plans private functions. Hostesses can edit too.","Managers: <b>More → Staff records</b> holds notes, praise and warnings.","<b>More → Complaints</b>: record the action taken and mark it resolved.","<b>More → Reports → Summary</b> gives weekly and monthly figures."]]];
  return (lead()?boss.concat(staff):staff).map(([t,s])=>guide(t,s)).join("")}
