document.addEventListener("DOMContentLoaded", function () {
    // Read More / Read Less toggle for .csr-skill-desc
    var readMoreBtn = document.querySelector(".csr-skill-readmore");
    var skillDesc = document.querySelector(".csr-skill-desc");
    if (readMoreBtn && skillDesc) {
        readMoreBtn.addEventListener("click", function (e) {
            e.preventDefault();
            var expanded = skillDesc.classList.toggle("is-expanded");
            readMoreBtn.textContent = expanded ? "READ LESS" : "READ MORE";
        });
    }

    // Skill Development & Livelihood Generation tabs
    var items = document.querySelectorAll(".csr-skill-item");
    var pictures = document.querySelectorAll(".csr-skill-picture");

    items.forEach(function (item) {
        item.addEventListener("click", function () {
            var rel = item.getAttribute("data-rel");

            items.forEach(function (other) {
                other.classList.remove("active");
            });
            item.classList.add("active");

            pictures.forEach(function (pic) {
                pic.classList.toggle("active", pic.getAttribute("data-content") === rel);
            });
        });
    });

    // Rural / Community Development cards (click + drag-to-scroll)
    var communityCardsWrap = document.querySelector(".csr-community-cards");
    var communityCards = document.querySelectorAll(".csr-community-card");
    communityCards.forEach(function (card) {
        card.addEventListener("click", function () {
            communityCards.forEach(function (c) {
                c.classList.remove("active");
            });
            card.classList.add("active");
            card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        });
    });

    if (communityCardsWrap) {
        var isDown = false, startX = 0, scrollLeft = 0;
        communityCardsWrap.addEventListener("mousedown", function (e) {
            isDown = true;
            startX = e.pageX - communityCardsWrap.offsetLeft;
            scrollLeft = communityCardsWrap.scrollLeft;
        });
        window.addEventListener("mouseup", function () { isDown = false; });
        communityCardsWrap.addEventListener("mousemove", function (e) {
            if (!isDown) return;
            e.preventDefault();
            var x = e.pageX - communityCardsWrap.offsetLeft;
            communityCardsWrap.scrollLeft = scrollLeft - (x - startX);
        });
    }

    // Environmental Sustainability tabs
    var sustainTabs = document.querySelectorAll(".csr-sustain-tab");
    var sustainBgs = document.querySelectorAll(".csr-sustain-bg");
    var sustainImgs = document.querySelectorAll(".csr-sustain-img");
    var sustainPanels = document.querySelectorAll(".csr-sustain-panel");

    sustainTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            var rel = tab.getAttribute("data-rel");

            sustainTabs.forEach(function (t) {
                t.classList.remove("active");
            });
            tab.classList.add("active");

            sustainBgs.forEach(function (bg) {
                bg.classList.toggle("active", bg.getAttribute("data-content") === rel);
            });
            sustainImgs.forEach(function (img) {
                img.classList.toggle("active", img.getAttribute("data-content") === rel);
            });
            sustainPanels.forEach(function (panel) {
                panel.classList.toggle("active", panel.getAttribute("data-content") === rel);
            });
        });
    });

    // // Health and Safety Swiper (Cards stack on desktop, horizontal peek on mobile)
    // if (typeof Swiper !== "undefined" && document.querySelector(".csr-health-swiper")) {
    //     var isDesktop = window.innerWidth >= 992;
    //     new Swiper(".csr-health-swiper", isDesktop ? {
    //         effect: "cards",
    //         grabCursor: true,
    //         rewind: true,
    //         cardsEffect: {
    //             perSlideOffset: 24,
    //             perSlideRotate: 0,
    //             rotate: false,
    //             slideShadows: false
    //         }
    //     } : {
    //         slidesPerView: 1.15,
    //         spaceBetween: 16,
    //         grabCursor: true,
    //         loop: true
    //     });
    // }

//     /* health and safety swiper starts here */
    var healthWrap = document.querySelector(".csr-health-swiper");
    if (healthWrap) {
        var healthSwiper = null;
        var healthMq = window.matchMedia("(min-width: 992px)");
        var healthSlides = Array.prototype.slice.call(healthWrap.querySelectorAll(".csr-health-slide"));
        var activeIdx = 0;
        var dragStartX = 0;
        var isDragging = false;

        function renderDesktopStack() {
            var total = healthSlides.length;
            healthSlides.forEach(function (slide, i) {
                slide.classList.remove("is-pos-0", "is-pos-1", "is-pos-2");
                var offset = (i - activeIdx + total) % total;
                if (offset === 0) slide.classList.add("is-pos-0");
                else if (offset === 1) slide.classList.add("is-pos-1");
                else if (offset === 2) slide.classList.add("is-pos-2");
            });
        }

        function stepStack(dir) {
            var total = healthSlides.length;
            if (total < 2) return;
            activeIdx = (activeIdx + dir + total) % total;
            renderDesktopStack();
        }

        healthWrap.addEventListener("pointerdown", function (e) {
            if (!healthMq.matches) return;
            isDragging = true;
            dragStartX = e.clientX;
        });

        window.addEventListener("pointerup", function (e) {
            if (!isDragging || !healthMq.matches) return;
            isDragging = false;
            var dx = e.clientX - dragStartX;
            if (Math.abs(dx) > 30) {
                stepStack(dx < 0 ? 1 : -1);
            }
        });

        healthSlides.forEach(function (slide) {
            slide.addEventListener("click", function () {
                if (!healthMq.matches) return;
                if (slide.classList.contains("is-pos-1")) stepStack(1);
                else if (slide.classList.contains("is-pos-2")) stepStack(2);
            });
        });

        var initHealthSwiper = function () {
            if (healthSwiper) {
                healthSwiper.destroy(true, true);
                healthSwiper = null;
            }

            if (healthMq.matches) {
                renderDesktopStack();
            } else {
                healthSlides.forEach(function (slide) {
                    slide.classList.remove("is-pos-0", "is-pos-1", "is-pos-2");
                });
                if (typeof Swiper !== "undefined") {
                    healthSwiper = new Swiper(".csr-health-swiper", {
                        slidesPerView: "auto",
                        spaceBetween: 12,
                        grabCursor: true,
                        rewind: true
                    });
                }
            }
        };

        initHealthSwiper();
        healthMq.addEventListener("change", initHealthSwiper);
    }
    /* health and safety swiper ends here */
});
