// How-to guide
const guide=(title,steps)=>`<details class="card"><summary><b>${title}</b></summary><ol>${steps.map(s=>`<li>${s}</li>`).join("")}</ol></details>`;
function helpView(){const staff=[["Start of shift",["Open Overview and tap <b>Clock in</b>.","Read any alerts and announcements.","Check your tables and what is unavailable."]],
  ["During your shift",["Open <b>Tasks</b> and tick each job as you finish it.","Report problems in your handover.","Check <b>Bookings</b> before guests arrive."]],
  ["End of shift",["Finish the Closing checklist.","Tap <b>Clock out</b> on Overview."]],
  ["Leave and PIN",["<b>More → Leave</b> to ask for days off.","<b>More → Staff</b> to change your PIN.","Never share your PIN. Sign out on a shared phone."]]],
  boss=[["Running the shift",["<b>Team</b>: choose Morning or Evening, then <b>Split evenly</b> and adjust tables.","Post announcements and unavailable items in <b>Notices</b>.","Verify each person's checklist under <b>Team</b>."]],
  ["Attendance and leave",["<b>More → Attendance</b> shows who is in or late. Tap <b>Edit</b> to fix a missed time.","Approve or decline under <b>More → Leave</b>, then update the rota site.","<b>More → Reports</b> gives the monthly totals.","<b>More → Settings</b> edits checklists, menu items and recipes."]]];
  return (lead()?boss.concat(staff):staff).map(([t,s])=>guide(t,s)).join("")}
