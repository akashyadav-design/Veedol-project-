document.addEventListener("DOMContentLoaded", function () {
    // Mobile Type Dropdown
    var mobileFilterBtn = document.getElementById("plpMobileFilterBtn");
    var mobileFilterLabel = mobileFilterBtn ? mobileFilterBtn.querySelector("span") : null;
    var sidebar = document.getElementById("plpSidebar");

    // PLP Type Sidebar (Active state + Subcategory accordion)
    var typeLinks = document.querySelectorAll(".plp-type-link");
    typeLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            var parentLi = link.closest("li");
            var hasSub = parentLi && parentLi.querySelector(".plp-subtype-list");

            typeLinks.forEach(function (other) {
                if (other !== link) {
                    other.classList.remove("active");
                    other.setAttribute("aria-expanded", "false");
                    var otherLi = other.closest("li");
                    if (otherLi) otherLi.classList.remove("is-open");
                }
            });

            link.classList.add("active");
            if (mobileFilterLabel) {
                var textEl = link.querySelector("span");
                mobileFilterLabel.textContent = (textEl ? textEl.textContent : link.textContent).trim();
            }

            if (hasSub) {
                var isOpen = parentLi.classList.toggle("is-open");
                link.setAttribute("aria-expanded", isOpen ? "true" : "false");
            } else if (sidebar && mobileFilterBtn) {
                sidebar.classList.remove("is-open");
                mobileFilterBtn.classList.remove("is-open");
                mobileFilterBtn.setAttribute("aria-expanded", "false");
            }
        });
    });

    // PLP Category Tabs
    var tabBtns = document.querySelectorAll(".plp-tab-btn");
    var bannerTitle = document.querySelector(".inner-banner-title");
    var breadcrumbCurrent = document.querySelector(".inner-breadcrumb-current");

    tabBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            tabBtns.forEach(function (t) {
                t.classList.remove("active");
                t.setAttribute("aria-selected", "false");
            });

            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
            btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

            var label = btn.textContent.trim();
            if (bannerTitle) bannerTitle.textContent = label.toUpperCase();
            if (breadcrumbCurrent) breadcrumbCurrent.textContent = label;
        });
    });

    // Mobile Type Dropdown
    var mobileFilterBtn = document.getElementById("plpMobileFilterBtn");
    var sidebar = document.getElementById("plpSidebar");

    if (mobileFilterBtn && sidebar) {
        mobileFilterBtn.addEventListener("click", function () {
            var isOpen = sidebar.classList.toggle("is-open");
            mobileFilterBtn.classList.toggle("is-open", isOpen);
            mobileFilterBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    }
});
