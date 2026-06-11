function myMenuFunction() {
    let menuBtn = document.getElementById("myNavMenu");

    if(menuBtn.className === "nav-menu") {
        menuBtn.className += "responsive";
    } else {
        menuBtn.className = "nav-menu";
    }
}

let typingEffect = new Typed(".typedText", {
    strings: ["web developer", "Programmer", "Coder", "Freelancer"],

    loop: true,
    typeSpeed: 100,
    backSpeed: 80,
    backDelay:2000,
})



// scroll animation

let sr = ScrollReveal({
    origin: "top",
    distance: "80px",
    duration: 2000,
    reset:true,
});

sr.reveal(".featured-name", { delay: 1000 });
sr.reveal(".text-info", { delay: 200 });
sr.reveal(".text-btn", { delay: 200 });
sr.reveal(".social_icons", { delay: 200 });
sr.reveal(".featured-image", { delay: 320 });


sr.reveal(".project-box", {interval : 200});

sr.reveal(".top-header", {});

let srLeft = ScrollReveal({
    origin: "left",
    distance: "80px",
    duration: 2000,
    reset: true,
});

srLeft.reveal(".about-info", {delay : 100});
srLeft.reveal(".contact-info", {delay : 100});


let srRight = ScrollReveal({
    origin: "left",
    distance: "80px",
    duration: 2000,
    reset: true,
});

srRight.reveal(".skill", {delay : 100});
srRight.reveal(".skill-box", {delay : 100});

// Active Link //

let sections = document.querySelectorAll(".section[id]");

function scrollActive() {
    let scrollY = window.scrollY;

    sections.forEach((current) => {
        let sectionHeight = current.offsetHight,

        sectionTop = current.offsetTop - 50,
        sectionId = current.getAttribute("id");

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document
            .querySelector(".nav-menu a[href*=" + sectionId + "]")
            .classList.add("active-Link");
        } else {
            document
            .querySelector(".nav-menu a[href*=" + sectionId + "]")
            .classList.remove("active-Link");
        }
    });
}

window.addEventListener("scroll", scrollActive);