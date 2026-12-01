// ==============================
// SHRI SAI FABRICATION WORKS
// WEBSITE INTERACTIONS & GALLERY
// ==============================

// 1. CUSTOM CIRCULAR CURSOR
const cursorGlow = document.querySelector(".cursor-glow");
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

if (hasFinePointer && cursorGlow) {
    document.addEventListener("mousemove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });

    function animateCursor() {
        glowX += (mouseX - glowX) * 0.18;
        glowY += (mouseY - glowY) * 0.18;
        cursorGlow.style.left = glowX + "px";
        cursorGlow.style.top = glowY + "px";
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll("a, button, .service-card, .portfolio-item").forEach((el) => {
        el.addEventListener("mouseenter", () => cursorGlow.classList.add("active"));
        el.addEventListener("mouseleave", () => cursorGlow.classList.remove("active"));
    });
}

// 2. SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
    (entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                obs.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1 }
);
revealElements.forEach((el) => observer.observe(el));

// 3. MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// 4. PORTFOLIO CATEGORY FILTERING & HOVER VIDEO PREVIEW
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        portfolioItems.forEach((item) => {
            const categories = item.dataset.category || "";
            if (filter === "all" || categories.includes(filter)) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});

// Play video preview softly on hover
portfolioItems.forEach((item) => {
    const vid = item.querySelector("video");
    if (vid) {
        item.addEventListener("mouseenter", () => vid.play().catch(() => {}));
        item.addEventListener("mouseleave", () => {
            vid.pause();
            vid.currentTime = 0;
        });
    }
});

// 5. LIGHTBOX MODAL FOR FULL PHOTO & VIDEO INSPECTION
const lightbox = document.getElementById("lightbox");
const lightboxMedia = document.getElementById("lightboxMedia");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxClose = document.getElementById("lightboxClose");

portfolioItems.forEach((item) => {
    item.addEventListener("click", () => {
        const type = item.dataset.type;
        const src = item.dataset.src;
        const title = item.dataset.title || "";
        const desc = item.dataset.desc || "";

        lightboxMedia.innerHTML = "";
        if (type === "video") {
            const video = document.createElement("video");
            video.src = src;
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            lightboxMedia.appendChild(video);
        } else {
            const img = document.createElement("img");
            img.src = src;
            img.alt = title;
            lightboxMedia.appendChild(img);
        }

        lightboxTitle.textContent = title;
        lightboxDesc.textContent = desc;
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
    });
});

function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxMedia.innerHTML = "";
}

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
    }
});

// 6. DYNAMIC FOOTER YEAR
const footerText = document.querySelector(".footer p");
if (footerText) {
    footerText.textContent = `© ${new Date().getFullYear()} Shri Sai Fabrication Works. All rights reserved.`;
}