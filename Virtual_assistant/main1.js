// Typed.js effect
var typed = new Typed("#typed", {
  strings: ["Needs", "Professionals", "Teams", "Business"],
  typeSpeed: 80,
  backSpeed: 50,
  backDelay: 2000,
  loop: true,
});

// Play button pulse every 4s
const playBtn = document.querySelector(".play-btn");
setInterval(() => {
  playBtn.style.animation = "pulse 2s ease";
  setTimeout(() => {
    playBtn.style.animation = "";
  }, 2000);
}, 4000);

document.addEventListener("DOMContentLoaded", function () {
  const counter = document.getElementById("counter");
  let count = 0;
  const target = 1452; // Target number
  const speed = 5; // Smaller = faster

  function updateCounter() {
    if (count < target) {
      count += Math.ceil(target / 200); // Increment
      if (count > target) count = target;
      counter.textContent = count.toLocaleString(); // Format with commas
      setTimeout(updateCounter, speed);
    }
  }

  updateCounter();
});

//    <!-- Counter Animation Script -->

const counters = document.querySelectorAll(".counter");
counters.forEach((counter) => {
  counter.innerText = "0";
  const updateCounter = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 200; // slow speed

    if (current < target) {
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 20); // slower animation
    } else {
      counter.innerText = target;
    }
  };
  updateCounter();
});
