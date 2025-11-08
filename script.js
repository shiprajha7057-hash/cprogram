console.log("Javascript linked successfully");

// back-to-top.js
var backToTopBtn = document.getElementById("backToTopBtn");

// Show button after scrolling down 100px
window.onscroll = function() { scrollFunction(); };

function scrollFunction() {
  if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
}

// Smooth scroll to top on click
backToTopBtn.addEventListener("click", function(){
  window.scrollTo({ top: 0, behavior: 'smooth' });
});