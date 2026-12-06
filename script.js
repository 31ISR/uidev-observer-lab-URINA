console.log("Скрипт подключен")

const animatedElements = document.querySelectorAll(
    ".animate-on-scroll, .slide-left, .slide-right, .scale-up, .fade-in, .stagger-item"
)

const options = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
}

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {

            const element = entry.target;

            if (element.classList.contains("stagger-item")) {
                const parent = element.parentElement;
                const items = parent.querySelectorAll(".stagger-item");

                items.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add("animate");
                    }, index * 200);

                    observer.unobserve(item);
                });

            } else {
                element.classList.add("animate");
                observer.unobserve(element);
            }
        }
    });
}, options)


animatedElements.forEach((element) => {
    observer.observe(element);
})


const progressBar = document.querySelector(".scroll-progress")

function updateProgress() {
    if (progressBar) {
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / documentHeight) * 100;

        progressBar.style.width = progress + "%";
    }
}

window.addEventListener("scroll", updateProgress)
window.addEventListener("resize", updateProgress)
updateProgress()


const header = document.querySelector("header")

function changeHeader() {
    if (header) {
        if (window.scrollY > 100) {
            header.style.background = "rgba(10, 10, 10, 1)";
        } else {
            header.style.background = "rgba(10, 10, 10, 0.9)";
        }
    }
}

window.addEventListener("scroll", changeHeader)
changeHeader()


const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href")

        if (href.length > 1) {
            const target = document.querySelector(href)

            if (target) {
                event.preventDefault()

                if (header) {
                    target.style.scrollMarginTop = header.offsetHeight + "px";
                }

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                })
            }
        } else {
            event.preventDefault();
        }
    })
})

const particlesContainer = document.querySelector(".particles");

if (particlesContainer) {
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement("div");

        particle.classList.add("particle");
        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 5 + "s";
        particle.style.animationDuration = (3 + Math.random() * 5) + "s";

        particlesContainer.appendChild(particle);
    }
}

function countUp(element, target, duration = 2000, suffix = "", decimals = 0) {
    let startTime = null;

    function updateCounter(timestamp) {
        if (startTime === null) {
            startTime = timestamp;
        }

        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = target * progress;

        element.textContent = current.toFixed(decimals) + suffix;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toFixed(decimals) + suffix;
        }
    }

    requestAnimationFrame(updateCounter);
}

const statsSection = document.querySelector(".stats");

if (statsSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const counters = entry.target.querySelectorAll(".stat-number");

                counters.forEach((counter) => {
                    const text = counter.textContent.trim();
                    const match = text.match(/^(\d+(?:\.\d+)?)(.*)$/);

                    if (match) {
                        const target = parseFloat(match[1]);
                        const suffix = match[2];

                        let decimals = 0;

                        if (match[1].includes(".")) {
                            decimals = match[1].split(".")[1].length;
                        }

                        countUp(counter, target, 2000, suffix, decimals);
                    }
                })

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.4
    });

    statsObserver.observe(statsSection);
}