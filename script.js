document.getElementsByClassName("nav-home")[0].addEventListener('click', function(e) {
    document.getElementById("home").scrollIntoView({behavior:"smooth"});
})

document.getElementsByClassName("nav-gallery")[0].addEventListener('click',function(e){
    document.getElementById("gallery").scrollIntoView({behavior:"smooth"});
})

document.getElementsByClassName("nav-menu")[0].addEventListener('click',function(e){
    document.getElementById("menu").scrollIntoView({behavior:"smooth"});
})

document.getElementsByClassName("nav-contact")[0].addEventListener('click',function(e){
    document.getElementById("contact").scrollIntoView({behavior:"smooth"});
})

document.getElementById("submit-button").addEventListener('click',function(e){
    // document.getElementsByClassName("navbar")[0].scrollIntoView({behavior:"smooth"});
    alert("Thank You. Your Feedback response has been successfully recorded...");
})