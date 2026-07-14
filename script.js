// Smooth scroll

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});




// Scroll animation

const elements = document.querySelectorAll(
    ".card, .features div, .section h2, .description"
);



const observer = new IntersectionObserver((entries)=>{


    entries.forEach(entry=>{


        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }


    });


},{

    threshold:0.2

});





elements.forEach(el=>{


    el.style.opacity="0";

    el.style.transform="translateY(50px)";

    el.style.transition="all .8s ease";


    observer.observe(el);


});






// Navbar scroll effect


window.addEventListener("scroll",()=>{


    const header=document.querySelector("header");


    if(window.scrollY>50){

        header.style.background="rgba(16,59,45,.95)";
        header.style.backdropFilter="blur(10px)";

    }

    else{

        header.style.background="transparent";

    }


});