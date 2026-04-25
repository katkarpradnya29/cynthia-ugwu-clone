const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  smooth: true
});

function firstpageAnima() {
    var t1 = gsap.timeline();

    t1.from("#nav", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        ease: "expo.out"
    })

    .to(".boundingele", {
        y: 0,
        ease: "expo.inOut",
        duration: 1.5,
        delay: -1,
        stagger: 0.2
    })

    .from("#footer", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        delay: -0.5,
        ease: "expo.inOut"
    });
}

var timeout;

function circleflat(){
    var xscale = 1;
    var yscale = 1;
    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", function(details){
        clearTimeout(timeout);

        var xdiff = details.clientX - xprev;
        var ydiff = details.clientY - yprev;

        xprev = details.clientX;
        yprev = details.clientY;

        xscale = gsap.utils.clamp(0.8, 1.2, 1 + xdiff * 0.01);
        yscale = gsap.utils.clamp(0.8, 1.2, 1 + ydiff * 0.01);

        circleMouseFollower(xscale, yscale, details.clientX, details.clientY);

        timeout = setTimeout(function(){
            document.querySelector("#minicircle").style.transform =
                `translate(${details.clientX}px, ${details.clientY}px) scale(1, 1)`;
        }, 100);
    });
}


function circleMouseFollower(xscale, yscale, x, y) {
    document.querySelector("#minicircle").style.transform =
        `translate(${x}px, ${y}px) scale(${xscale}, ${yscale})`;
}

circleMouseFollower();
firstpageAnima();
circleflat();
var rotate = 0;

document.querySelectorAll(".ele")
.forEach(function(ele){

    ele.addEventListener("mousemove", function(details){

        var rect = ele.getBoundingClientRect();

        var diffY = details.clientY - rect.top;
        var diffX = details.clientX - rotate;

        rotate = details.clientX;

        gsap.to(ele.querySelector("img"), {
            opacity: 1,
            top: diffY,
            left: details.clientX,
            rotate: gsap.utils.clamp(-20, 20, diffX),
            ease: "power1.out"
        });

    });

    ele.addEventListener("mouseleave", function(details){

        gsap.to(ele.querySelector("img"), {
            opacity: 0,
            ease: "power3.out"
        });

    });

});
document.addEventListener("DOMContentLoaded", function () {

    function updateTime() {
        const now = new Date();

        let hours = now.getHours();
        let minutes = now.getMinutes();

        const ampm = hours >= 12 ? "PM" : "AM";

        hours = hours % 12 || 12;
        minutes = minutes < 10 ? "0" + minutes : minutes;

        document.getElementById("time").textContent =
            `${hours}:${minutes} ${ampm} IST`;
    }

    function updateYear() {
        document.getElementById("year").textContent =
            new Date().getFullYear() + " ©";
    }

    updateTime();
    updateYear();

    setInterval(updateTime, 1000);
});