const { useEffect } = require("react");

document.addEventListener("DOMContentLoaded", () => {

    // smoth scrolling

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function(e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    // navbar shadow on scroll
    const nav = document.querySelector("nav");
    window.addEventListener("scroll", () => {})
    if (window.scrolly > 50) {
        nav.classList.add("nav-scroll");
    } else {
        nav.classList.remove("nav-scroll");
    }
});
// sections scroll

const section = document.querySelectorAll("section");
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15

});

section.forEach(section => {
    observer.observe(section);
});


// project card hoover Effect
const card = document.querySelectorAll(".projects-card,.projects-card,.projects-card");
card.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.computedStyleMap.transform = "translateY(-8px)";
        card.computedStyleMap.transform = "0.3s";
    });
    card.addEventListener("mouseleave", () => {
        card.computedStyleMap.transform = "translateY(0)";
    });
});


// contact form
const sendBtn = document.querySelector("# contact button");
if (sendBtn) {
    sendBtn.addEventListener("click", () => {
        const inputs = document.querySelectorAll("# contact input,#contact textearea");

        letalid = true;
        input.forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
            }
        });
        if (!valid) {
            alert("please fill all fields.");
            return;

        }
        alert("message sent successfullly !");

        inpu.forEach(input => {

            input.value = "";
        });
    });
}



// active nav link


const navlinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
    let current = "";
    section.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });
    navlinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// typing effect
// for hero title
const title = document.querySelector(".line2");
if (title) {
    const text = "deveoper.";
    title.textContent = "";

    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 120);

        }
    }
    typeWriter();

}
// footer year update


const footer = document.querySelector("fotter p");
if (footer) {
    footer.innerHTML = '© ${new Date().getFullYear()} Pranay Zade. All rights reserved.';

}


// online / offline status
window.addEventListener("online", () => {
    console.log("nternet connected");
});
window.addEventListener("offline", () => {
    console.log("nternet disconnected");
});
// resize event


window.addEventListener("resize", () => {
    console.log(`Width: ${window.innerWidth}px`);

});
console.log("portfolio loaded successfully");