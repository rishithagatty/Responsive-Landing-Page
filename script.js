// Select navbar
const navbar = document.getElementById("navbar");

// Detect scrolling
window.addEventListener("scroll", function(){

    // If page is scrolled more than 50px
    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }

});