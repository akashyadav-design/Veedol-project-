document.addEventListener("DOMContentLoaded", function () {
    var tabs = document.querySelectorAll(".blog-filter-tab");
    var searchInput = document.getElementById("blogSearchInput");
    var cards = document.querySelectorAll(".blog-card");
    var activeCategory = "all";

    function filterBlogs() {
        var query = searchInput ? searchInput.value.trim().toLowerCase() : "";

        cards.forEach(function (card) {
            var cat = card.getAttribute("data-category") || "";
            var title = card.querySelector(".blog-card-title");
            var text = title ? title.textContent.toLowerCase() : "";

            var matchesCat = activeCategory === "all" || cat === activeCategory;
            var matchesSearch = !query || text.indexOf(query) !== -1;

            card.classList.toggle("is-hidden", !(matchesCat && matchesSearch));
        });
    }

    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            tabs.forEach(function (t) {
                t.classList.remove("active");
            });
            tab.classList.add("active");
            activeCategory = tab.getAttribute("data-category") || "all";
            tab.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
            filterBlogs();
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", filterBlogs);
    }

    // Pagination active state
    var pageBtns = document.querySelectorAll(".blog-page-numbers .blog-page-btn");
    var prevBtn = document.getElementById("blogPrevPage");
    var nextBtn = document.getElementById("blogNextPage");
    var currentPage = 1;

    function setActivePage(page) {
        if (page < 1) page = 1;
        if (page > pageBtns.length) page = pageBtns.length;
        currentPage = page;
        pageBtns.forEach(function (btn) {
            btn.classList.toggle("active", parseInt(btn.getAttribute("data-page"), 10) === currentPage);
        });
    }

    pageBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            setActivePage(parseInt(btn.getAttribute("data-page"), 10));
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener("click", function () { setActivePage(currentPage - 1); });
    }
    if (nextBtn) {
        nextBtn.addEventListener("click", function () { setActivePage(currentPage + 1); });
    }
});
