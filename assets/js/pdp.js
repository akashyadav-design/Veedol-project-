document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("header");
    var headerToggle = document.getElementById("headerToggle");
    var headerNav = document.getElementById("headerNav");
    var navLinks = document.querySelectorAll(".header-nav-link");

    // Mobile Navigation Drawer Toggle
    if (headerToggle && headerNav) {
        headerToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            var isOpen = headerNav.classList.toggle("active");
            headerToggle.classList.toggle("active", isOpen);
            headerToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        document.addEventListener("click", function (event) {
            if (headerNav.classList.contains("active")) {
                if (!headerNav.contains(event.target) && !headerToggle.contains(event.target)) {
                    headerNav.classList.remove("active");
                    headerToggle.classList.remove("active");
                    headerToggle.setAttribute("aria-expanded", "false");
                }
            }
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                headerNav.classList.remove("active");
                headerToggle.classList.remove("active");
                headerToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Sticky Header on Scroll
    window.addEventListener("scroll", function () {
        if (!header) return;
        header.classList.toggle("scrolled", window.scrollY > 40);
    });

    // Product Gallery Thumbnails
    var mainImg = document.getElementById("pdpMainImg");
    var thumbBtns = document.querySelectorAll(".pdp-thumb-btn");
    thumbBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            thumbBtns.forEach(function (b) { b.classList.remove("is-active"); });
            btn.classList.add("is-active");
            var src = btn.getAttribute("data-img");
            if (mainImg && src) mainImg.setAttribute("src", src);
        });
    });

    // Pack Size Selector
    var packBtns = document.querySelectorAll(".pdp-pack-btn");
    packBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            packBtns.forEach(function (b) {
                b.classList.remove("is-active");
                b.setAttribute("aria-checked", "false");
            });
            btn.classList.add("is-active");
            btn.setAttribute("aria-checked", "true");
        });
    });
});
