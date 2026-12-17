document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // MOBILE NAVIGATION
    // =================================

    const menuButton =
        document.getElementById("menu") ||
        document.querySelector(".menu-toggle");

    const navigation =
        document.getElementById("navigation") ||
        document.querySelector(".nav-links");

    function closeMenu() {
        if (!navigation || !menuButton) return;

        navigation.classList.remove("active", "show");
        menuButton.classList.remove("active");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    }

    if (menuButton && navigation) {

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.contains("active") ||
                           navigation.classList.contains("show");

            navigation.classList.toggle("active", !isOpen);
            navigation.classList.toggle("show", !isOpen);

            menuButton.classList.toggle("active", !isOpen);
            menuButton.textContent = isOpen ? "☰" : "✕";

            menuButton.setAttribute("aria-expanded", String(!isOpen));

        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", closeMenu);
        });

    }


    // =================================
    // LOADER
    // =================================

    const loader = document.querySelector(".loader");

    window.addEventListener("load", () => {

        if (loader) {
            setTimeout(() => {
                loader.style.display = "none";
            }, 1200);
        }

    });


    // =================================
    // GSAP ANIMATIONS
    // =================================

    if (window.gsap && window.ScrollTrigger) {

        gsap.registerPlugin(ScrollTrigger);

        if (document.querySelector(".hero-content")) {

            gsap.from(".hero-content > *", {
                opacity: 0,
                y: 30,
                duration: 1,
                stagger: 0.15,
                delay: 0.3
            });

        }

        gsap.utils.toArray(
            ".service-card, .process-item, .intro-content"
        ).forEach(element => {

            gsap.from(element, {
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%",
                    once: true
                },
                opacity: 0,
                y: 35,
                duration: 0.8
            });

        });

    }


    // =================================
    // INTERACTIVE ROOM SELECTOR
    // =================================

    const rooms = {

        living: {
            title: "Living Room",
            number: "01 / 04",
            description: "Where comfort meets contemporary elegance.",
            image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600"
        },

        kitchen: {
            title: "Modern Kitchen",
            number: "02 / 04",
            description: "Functionality meets sophisticated design.",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600"
        },

        bedroom: {
            title: "Private Bedroom",
            number: "03 / 04",
            description: "A personal retreat designed for relaxation.",
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600"
        },

        dining: {
            title: "Dining Space",
            number: "04 / 04",
            description: "Beautiful moments deserve beautiful spaces.",
            image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600"
        }

    };

    const roomImage = document.getElementById("roomImage");
    const roomTitle = document.getElementById("roomTitle");
    const roomNumber = document.getElementById("roomNumber");
    const roomDescription = document.getElementById("roomDescription");

    document.querySelectorAll(".room-btn").forEach(button => {

        button.addEventListener("click", () => {

            const room = rooms[button.dataset.room];

            if (!room) return;

            document.querySelectorAll(".room-btn").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            if (roomTitle) roomTitle.textContent = room.title;
            if (roomNumber) roomNumber.textContent = room.number;
            if (roomDescription) roomDescription.textContent = room.description;

            if (roomImage) {

                roomImage.style.opacity = "0";

                const newImage = new Image();

                newImage.onload = () => {
                    roomImage.src = room.image;
                    roomImage.style.opacity = "1";
                };

                newImage.onerror = () => {
                    roomImage.style.opacity = "1";
                };

                newImage.src = room.image;

            }

        });

    });


    // =================================
    // REVEAL ANIMATIONS
    // =================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        document.querySelectorAll(
            ".service, .collection-card, .project, .process-grid > div, .stats-grid > div"
        ).forEach(element => {

            element.classList.add("reveal");
            observer.observe(element);

        });

    }


    // =================================
    // PRODUCT SLIDER
    // =================================

    const track = document.getElementById("productsTrack");
    const nextProduct = document.getElementById("nextProduct");
    const prevProduct = document.getElementById("prevProduct");

    if (track && nextProduct && prevProduct) {

        nextProduct.addEventListener("click", () => {

            track.scrollBy({
                left: track.clientWidth * 0.75,
                behavior: "smooth"
            });

        });

        prevProduct.addEventListener("click", () => {

            track.scrollBy({
                left: -track.clientWidth * 0.75,
                behavior: "smooth"
            });

        });

    }


    // =================================
    // PROJECT FILTER
    // =================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project[data-category]");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            projectCards.forEach(card => {

                const matches =
                    filter === "all" ||
                    card.dataset.category === filter;

                card.hidden = !matches;

            });

        });

    });


    // =================================
    // FAQ ACCORDION
    // =================================

    document.querySelectorAll(".faq-question").forEach(button => {

        button.addEventListener("click", () => {

            const currentItem = button.closest(".faq-item");

            if (!currentItem) return;

            const isActive = currentItem.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(item => {

                item.classList.remove("active");

                const icon = item.querySelector(".faq-question span");

                if (icon) icon.textContent = "+";

            });

            if (!isActive) {

                currentItem.classList.add("active");

                const icon = button.querySelector("span");

                if (icon) icon.textContent = "−";

            }

        });

    });


    // =================================
    // INQUIRY FORM
    // =================================

    const inquiryForm = document.getElementById("inquiryForm");

    if (inquiryForm) {

        inquiryForm.addEventListener("submit", event => {

            event.preventDefault();

            const name = document.getElementById("clientName")?.value.trim();
            const email = document.getElementById("clientEmail")?.value.trim();
            const type = document.getElementById("projectType")?.value;
            const message = document.getElementById("projectMessage")?.value.trim();

            if (!name || !email || !type || !message) return;

            const formMessage = document.getElementById("formMessage");

            if (formMessage) {

                formMessage.textContent =
                    "Demo only: Form is ready. Connect it to the company email before launch.";

            }

            inquiryForm.reset();

        });

    }


    // =================================
    // NAVBAR SCROLL EFFECT
    // =================================

    const navbar = document.querySelector(".nav");
    const progressBar = document.getElementById("scrollProgress");
    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll", () => {

        const scrollTop = window.scrollY;

        if (navbar) {
            navbar.classList.toggle("scrolled", scrollTop > 50);
        }

        const scrollHeight =
            document.documentElement.scrollHeight - window.innerHeight;

        const progress =
            scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = progress + "%";
        }

        if (backToTop) {
            backToTop.classList.toggle("visible", scrollTop > 500);
        }

    });


    // =================================
    // BACK TO TOP
    // =================================

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    console.log("Ultraspace Interio website initialized successfully.");

});