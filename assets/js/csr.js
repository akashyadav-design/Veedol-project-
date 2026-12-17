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
// if (typeof Swiper !== "undefined" && document.querySelector(".csr-health-swiper")) {
//     var healthSwiper = null;
//     var healthMq = window.matchMedia("(min-width: 992px)");

//     var initHealthSwiper = function () {
//         if (healthSwiper) {
//             healthSwiper.destroy(true, true);
//             healthSwiper = null;
//         }

//         healthSwiper = new Swiper(".csr-health-swiper", healthMq.matches ? {
//             effect: "creative",
//             grabCursor: true,
//             loop: true,
//             loopAdditionalSlides: 2,
//             watchSlidesProgress: true,
//             speed: 600,
//             creativeEffect: {
//                 limitProgress: 3,
//                 prev: {
//                     translate: ["-100%", 0, 0],
//                     opacity: 0,
//                 },
//                 next: {
//                     translate: ["28%", 0, -1],
//                     scale: 0.8,
//                     opacity: 0.8
//                 }
//             }
//         } : {
//             slidesPerView: 1.15,
//             spaceBetween: 16,
//             grabCursor: true,
//             loop: true
//         });
//     };

//     initHealthSwiper();
//     healthMq.addEventListener("change", initHealthSwiper);
// }


/* health and safety swiper starts here */
if (typeof Swiper !== "undefined" && document.querySelector(".csr-health-swiper")) {
    var healthSwiper = null;
    var healthMq = window.matchMedia("(min-width: 992px)");

    var toggleHealthSlides = function (swiper) {
        swiper.slides.forEach(function (slide) {
            slide.style.visibility = slide.progress > 3 ? "hidden" : "";
        });
    };

    var initHealthSwiper = function () {
        if (healthSwiper) {
            healthSwiper.destroy(true, true);
            healthSwiper = null;
        }

        healthSwiper = new Swiper(".csr-health-swiper", healthMq.matches ? {
            effect: "creative",
            slidesPerView: 1,
            grabCursor: true,
            loop: true,
            loopAdditionalSlides: 2,
            watchSlidesProgress: true,
            speed: 600,
            creativeEffect: {
                limitProgress: 3,
                prev: {
                    translate: ["-100%", 0, 0],
                    opacity: 0
                },
                next: {
                    translate: ["28%", 0, -1],
                    scale: 0.85,
                    opacity: 0.6
                }
            },
            on: {
                init: toggleHealthSlides,
                setTranslate: toggleHealthSlides
            }
        } : {
            slidesPerView: 1.15,
            spaceBetween: 16,
            grabCursor: true,
            loop: true
        });
    };

    initHealthSwiper();
    healthMq.addEventListener("change", initHealthSwiper);
}
/* health and safety swiper ends here */
});
