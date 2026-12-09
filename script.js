const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    target.style.opacity = isIntersecting ? "1" : "0";
  });
});

document.querySelectorAll("body > div").forEach((element) => {
  observer.observe(element);
});


let currentSlideOffset = 0;

const totalSlides = document.querySelectorAll(".slide").length;

const slide = direction => {

  if (direction === "forward") {
    if (currentSlideOffset < totalSlides - 1) {
      currentSlideOffset++;
    }
  }

  else if (direction === "back") {
    if (currentSlideOffset > 0) {
      currentSlideOffset--;
    }
  }

  document.querySelector("#frieze").style.transform =
    `translateX(-${currentSlideOffset * 100}%)`;

};