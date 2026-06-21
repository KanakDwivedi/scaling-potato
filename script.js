// Countdown to launch date: 1 July 2026, 00:00 IST
const LAUNCH_DATE = new Date("2026-07-01T00:00:00+05:30");

const els = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

function pad(n){
  return String(n).padStart(2, "0");
}

function updateTimer(){
  const now = new Date();
  let diff = LAUNCH_DATE - now;

  if (diff <= 0){
    els.days.textContent = "00";
    els.hours.textContent = "00";
    els.minutes.textContent = "00";
    els.seconds.textContent = "00";
    return;
  }

  const day = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= day * (1000 * 60 * 60 * 24);

  const hour = Math.floor(diff / (1000 * 60 * 60));
  diff -= hour * (1000 * 60 * 60);

  const min = Math.floor(diff / (1000 * 60));
  diff -= min * (1000 * 60);

  const sec = Math.floor(diff / 1000);

  els.days.textContent = pad(day);
  els.hours.textContent = pad(hour);
  els.minutes.textContent = pad(min);
  els.seconds.textContent = pad(sec);
}

updateTimer();
setInterval(updateTimer, 1000);

// Menu button placeholder — not wired to any real nav yet
document.getElementById("menuBtn")?.addEventListener("click", () => {
  console.log("Menu tapped — hook this up to a real nav drawer later.");
});
