"use strict";
const zone = document.querySelector("#zone"),
  format = document.querySelector("#format");
function tick() {
  const options = zone.value === "local" ? {} : { timeZone: zone.value };
  const now = new Date();
  document.querySelector("#time").textContent = now.toLocaleTimeString(
    "en-GB",
    { ...options, hour12: format.checked },
  );
  document.querySelector("#date").textContent = now.toLocaleDateString(
    "en-GB",
    {
      ...options,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );
}
zone.addEventListener("change", tick);
format.addEventListener("change", tick);
tick();
setInterval(tick, 1000);
