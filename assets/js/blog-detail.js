document.addEventListener("DOMContentLoaded", function () {
    // Table of Content accordion toggle
    var tocCard = document.getElementById("blogTocCard");
    var tocToggle = tocCard ? tocCard.querySelector("button") : null;

    if (tocCard && tocToggle) {
        tocToggle.addEventListener("click", function () {
            var isOpen = tocCard.classList.toggle("is-open");
            tocToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    }

    // Recent Blogs live search filter
    var searchInput = document.getElementById("blogDetailSearch");
    var recentItems = document.querySelectorAll(".blog-recent-item");

    if (searchInput) {
        searchInput.addEventListener("input", function () {
            var q = searchInput.value.trim().toLowerCase();
            recentItems.forEach(function (item) {
                var title = item.querySelector(".blog-recent-title");
                var text = title ? title.textContent.toLowerCase() : "";
                item.style.display = (!q || text.indexOf(q) !== -1) ? "" : "none";
            });
        });
    }
});
