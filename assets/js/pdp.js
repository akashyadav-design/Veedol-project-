document.addEventListener("DOMContentLoaded", function () {
    // Grade tabs + Mobile Grade Dropdown -> show matching .pdp-content-panel[data-content]
    var gradeDropdownBtn = document.getElementById("pdpGradeDropdownBtn");
    var gradeDropdownLabel = gradeDropdownBtn ? gradeDropdownBtn.querySelector("span") : null;
    var gradeList = document.getElementById("pdpGradeList");
    var gradeBtns = document.querySelectorAll(".pdp-grade-btn");
    var contentPanels = document.querySelectorAll(".pdp-content-panel");

    if (gradeDropdownBtn && gradeList) {
        gradeDropdownBtn.addEventListener("click", function () {
            var isOpen = gradeList.classList.toggle("is-open");
            gradeDropdownBtn.classList.toggle("is-open", isOpen);
            gradeDropdownBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    }

    gradeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var rel = btn.getAttribute("data-rel");
            gradeBtns.forEach(function (b) {
                b.classList.remove("active");
                b.setAttribute("aria-checked", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-checked", "true");

            if (gradeDropdownLabel) {
                gradeDropdownLabel.textContent = btn.textContent.trim();
            }
            if (gradeList && gradeDropdownBtn) {
                gradeList.classList.remove("is-open");
                gradeDropdownBtn.classList.remove("is-open");
                gradeDropdownBtn.setAttribute("aria-expanded", "false");
            }

            contentPanels.forEach(function (panel) {
                panel.classList.toggle("active", panel.getAttribute("data-content") === rel);
            });
        });
    });

    // Pack size buttons -> show matching .pdp-main-img[data-content] inside the same panel
    var packBtns = document.querySelectorAll(".pdp-pack-btn");
    packBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var panel = btn.closest(".pdp-content-panel") || document;
            var rel = btn.getAttribute("data-rel");

            panel.querySelectorAll(".pdp-pack-btn").forEach(function (b) {
                b.classList.remove("active");
                b.setAttribute("aria-checked", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-checked", "true");

            panel.querySelectorAll(".pdp-main-img").forEach(function (img) {
                img.classList.toggle("active", img.getAttribute("data-content") === rel);
            });
        });
    });

    // Applications accordion toggle
    document.querySelectorAll(".pdp-apps-toggle").forEach(function (toggle) {
        toggle.addEventListener("click", function () {
            var box = toggle.closest(".pdp-applications");
            if (!box) return;
            var isOpen = box.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });

    // Show scrollbar only while scrolling
    document.querySelectorAll(".pdp-desc, .pdp-apps-list, .pdp-grade-list").forEach(function (el) {
        var timer;
        el.addEventListener("scroll", function () {
            el.classList.add("is-scrolling");
            clearTimeout(timer);
            timer = setTimeout(function () {
                el.classList.remove("is-scrolling");
            }, 600);
        });
    });
});
