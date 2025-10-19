function updateTime() {
  const timeEl = document.querySelector('[data-testid="test-user-time"]');
  if (timeEl) timeEl.textContent = Date.now();
}

updateTime(); // show time immediately
setInterval(updateTime, 1000); // update every second
