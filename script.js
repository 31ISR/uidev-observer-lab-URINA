console.log("Скрипт подключен");

const animatedElements = document.querySelectorAll(".reveal, .slide-left, .slide-right, .scale-up, .stagger-item");

const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;

        if (element.classList.contains("stagger-item")) {
            const parent = element.parenetElement;
            const items = parent.querySelectorAll(".stagger-item");

            items.forEach((item, index)=> {
                setTimeout(()=> {
                    item.classList.add("animate");
                }, index * 200);
            });
        } else {
            element.classList.add("animate");
            observer.unobserve(element);
        }

    });
}, observerOptions);

animatedElements.forEach((element)=> {
    animationObserver.observe(element);
});

const progressBar = document.querySelector(".scroll-progress");

function updateScrollProgress() {
    if (!progressBar) return;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = documentHeight > 0 ? (window.scrollY / documentHeight)*100 : 0;
    progressBar.style.width = `${Math.min(progress, 100)}%`;
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

const header = document.querySelector("header");
function updateHeader(){
    if (!header) return;
    if (window.scrollY > 100) {
        header.style.background = "rgba(0, 0, 0, 0.9)";
    } else {
        header.style.background = "rgba(0, 0, 0, 0.5)";
    }
};

window.addEventListener("scroll", updateHeader);
updateHeader();

// window.addEventListener("scroll", () => {
//     if (window.scrollY > 250) {
//         header.style.background = "rgba(20, 20, 60, 1)";
//     } else {
//         header.style.background = "rgba(20, 20, 60, 0.5)";
//     }
// });

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        const target = document.querySelector(href);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        };
    });
});

const particlesContainer = document.querySelector(".particles");

if (particlesContainer) {
    for (let i=0; i<50; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        particle.style.left = `${Math.random()*100}%`;
        particle.style.animationDelay = `${Math.random()*5}s`;
        particle.style.animationDuration = `${3+Math.random()*5}s`;
        particlesContainer.appendChild(particle);
    };
};

function countUp(element, target, duration = 2000) {
    let startTime = null;
    function updateCounter(timestamp) {
        if (startTime === null) {
            startTime = timestamp;
        }
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed/duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(target * easedProgress);
        element.textContent = current.toLocaleString("ru-RU");
        if (progress<1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString("ru-RU");
        };
    };

    requestAnimationFrame(updateCounter);
};

const statsSection = document.querySelector(".stats");
if (statsSection) {
    const statsObserer = new IntersectionObserver((entries, observer)=>{
        entries.forEach((entry)=>{
            if (!entry.isIntersecting) return;

            const counters = entry.target.querySelectorAll("[data-target]");

            counters
        })
    })
}
