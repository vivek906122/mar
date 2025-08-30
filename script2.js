// Auto slide effect for recommendations
const slider = document.getElementById("recSlider");

 let target = new Date().getTime() + ((14 * 60 * 60) + (22 * 60) + 24) * 1000;

    function updateTimer() {
      let now = new Date().getTime();
      let diff = target - now;

      if (diff <= 0) {
        document.getElementById("timer").innerHTML = "Time's up!";
        clearInterval(x);
        return;
      }

      let hours = Math.floor(diff / (1000 * 60 * 60));
      let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      let seconds = Math.floor((diff % (1000 * 60)) / 1000);

      document.getElementById("timer").innerHTML =
        `Time left: ${hours}h ${minutes}m ${seconds}s`;
    }

    let x = setInterval(updateTimer, 1000); // run every second
    updateTimer(); // call once immediately

let scrollAmount = 0;
function autoSlide() {
  if (slider.scrollLeft + slider.clientWidth >= slider.scrollWidth) {
    slider.scrollTo({ left: 0, behavior: "smooth" }); // restart
    scrollAmount = 0;
  } else {
    scrollAmount += 160; // move one card width
    slider.scrollTo({ left: scrollAmount, behavior: "smooth" });
  }
}

setInterval(autoSlide, 2500); // slide every 2.5s

