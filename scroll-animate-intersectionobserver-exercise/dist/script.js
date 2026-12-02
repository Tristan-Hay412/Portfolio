const moveDivs = entries => {
  entries.forEach(
    entry => {
      // 1. Fill in the property that decides if the entry is visible.
      if (entry.isIntersecting) {
        // 2. Add a style when the div is on screen.
        entry.target.style.opacity = "1" ;
      } else {
        // 3. Add a style when the div is off screen.
        entry.target.style.opacity = "0" ;
      }
    }
  )
} ;
let options = {} ;
// 4. Fill in the constructor that checks viewport intersection.
let divObserver = new IntersectionObserver( moveDivs, options ) ;
document.querySelectorAll("div").forEach(
  divToMove => {
    // 5. Call the function when the divs are observed.
    divObserver.observe( divToMove ) ;
  }
) ;