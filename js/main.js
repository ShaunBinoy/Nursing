document.addEventListener("DOMContentLoaded", () => {
    // Mobile Menu Toggle
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (btn && menu) {
        btn.addEventListener("click", () => {
            menu.classList.toggle("hidden");
        });
    }

    // Scroll Reveal Animation
    const revealElements = document.querySelectorAll(".reveal");
    const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));

    // Active Navbar Highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('text-teal-600', 'font-semibold');
            link.classList.remove('text-gray-600');
        }
    });

    // FAQ Accordion
    const faqs = document.querySelectorAll(".faq-btn");
    faqs.forEach(faq => {
        faq.addEventListener("click", function() {
            const content = this.nextElementSibling;
            const icon = this.querySelector(".fas");
            
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
                icon.classList.replace("fa-chevron-up", "fa-chevron-down");
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
                icon.classList.replace("fa-chevron-down", "fa-chevron-up");
            }
        });
    });

    // Testimonial Slider (Home Page)
    const slides = document.querySelectorAll(".testimonial-slide");
    if (slides.length > 0) {
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove("opacity-100", "z-10");
            slides[currentSlide].classList.add("opacity-0", "z-0");
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.remove("opacity-0", "z-0");
            slides[currentSlide].classList.add("opacity-100", "z-10");
        }, 4000);
    }

    // Back to Top Button
    const bttBtn = document.getElementById("back-to-top");
    if (bttBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                bttBtn.classList.remove("opacity-0", "pointer-events-none");
                bttBtn.classList.add("opacity-100", "pointer-events-auto");
            } else {
                bttBtn.classList.remove("opacity-100", "pointer-events-auto");
                bttBtn.classList.add("opacity-0", "pointer-events-none");
            }
        });
        bttBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }


    
});