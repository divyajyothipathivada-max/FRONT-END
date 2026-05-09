$(document).ready(function(){

    // Form Submit Alert
    $("#contactForm").submit(function(e){

        e.preventDefault();

        alert("Form Submitted Successfully!");

    });

});