
const eventDate = new Date();
eventDate.setDate(eventDate.getDate() + 5);

const timer = document.getElementById("timer");

setInterval(() => {
  const now = new Date().getTime();
  const distance = eventDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  timer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

  if (distance < 0) {
    timer.innerHTML = "Event Started!";
  }
}, 1000);


const form = document.getElementById("regForm");
const msg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  msg.textContent = "✅ Registration Successful! See you at the event.";
  form.reset();
});
