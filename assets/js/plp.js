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

    // PLP Category Tabs
    var tabBtns = document.querySelectorAll(".plp-tab-btn");
    var bannerTitle = document.querySelector(".inner-banner-title");
    var breadcrumbCurrent = document.querySelector(".plp-breadcrumb-current");
    var categoryHeading = document.getElementById("plpCategoryHeading");

    tabBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            tabBtns.forEach(function (t) {
                t.classList.remove("is-active");
                t.setAttribute("aria-selected", "false");
            });
            btn.classList.add("is-active");
            btn.setAttribute("aria-selected", "true");
            var label = btn.textContent.trim();
            if (bannerTitle) bannerTitle.textContent = label.toUpperCase();
            if (breadcrumbCurrent) breadcrumbCurrent.textContent = label;
            if (categoryHeading) categoryHeading.textContent = label;
        });
    });

    // Filter Accordion Toggles
    document.querySelectorAll(".plp-filter-toggle").forEach(function (toggle) {
        toggle.addEventListener("click", function () {
            var group = this.closest(".plp-filter-group");
            if (!group) return;
            var isOpen = group.classList.toggle("is-open");
            this.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });

    // Filter Checkboxes, Clear All & Sort
    var checkboxes = document.querySelectorAll(".plp-filter-checkbox");
    var clearBtn = document.getElementById("plpClearFilters");
    var sortSelect = document.getElementById("plpSortSelect");
    var grid = document.getElementById("plpProductsGrid");
    var resultsCount = document.getElementById("plpResultsCount");

    function updateGrid() {
        if (!grid) return;
        var activeSubs = Array.prototype.slice.call(checkboxes)
            .filter(function (c) { return c.checked; })
            .map(function (c) { return c.value; });

        var cards = Array.prototype.slice.call(grid.querySelectorAll(".plp-product-card"));
        var visibleCount = 0;

        cards.forEach(function (card) {
            var sub = card.getAttribute("data-sub");
            var show = !activeSubs.length || activeSubs.indexOf(sub) !== -1;
            card.style.display = show ? "" : "none";
            if (show) visibleCount++;
        });

        if (sortSelect && sortSelect.value !== "featured") {
            cards.sort(function (a, b) {
                var na = (a.getAttribute("data-name") || "").toLowerCase();
                var nb = (b.getAttribute("data-name") || "").toLowerCase();
                return sortSelect.value === "name-asc" ? na.localeCompare(nb) : nb.localeCompare(na);
            }).forEach(function (c) { grid.appendChild(c); });
        }

        if (resultsCount) {
            resultsCount.textContent = visibleCount + (visibleCount === 1 ? " Result" : " Results");
        }
    }

    checkboxes.forEach(function (cb) { cb.addEventListener("change", updateGrid); });
    if (sortSelect) sortSelect.addEventListener("change", updateGrid);
    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            checkboxes.forEach(function (cb) { cb.checked = false; });
            updateGrid();
        });
    }
});
