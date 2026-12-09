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

    // About Us Stats Count-Up
    var legacyStats = document.querySelector(".about-legacy-stats");
    if (legacyStats && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
        var statEls = Array.prototype.slice.call(legacyStats.querySelectorAll(".stat-num"));
        var items = statEls.map(function (el) {
            var m = el.textContent.trim().match(/^(\d+)(.*)$/);
            return m ? { el: el, target: parseInt(m[1], 10), suffix: m[2] || "" } : null;
        }).filter(Boolean);

        var started = false;
        function runCount() {
            if (started || !items.length) return;
            started = true;
            var start = null;
            function step(now) {
                if (!start) start = now;
                var p = Math.min(1, (now - start) / 1400);
                var eased = 1 - Math.pow(1 - p, 3);
                items.forEach(function (it) { it.el.textContent = Math.round(it.target * eased) + it.suffix; });
                if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        }

        if ("IntersectionObserver" in window) {
            var obs = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) { runCount(); obs.disconnect(); }
            }, { threshold: 0.25 });
            obs.observe(legacyStats);
        } else {
            runCount();
        }
    }

    // Video Gallery Swiper
    if (typeof Swiper !== "undefined" && document.querySelector(".about-video-swiper")) {
        var galleryVideo = document.getElementById("aboutGalleryVideo");
        var galleryVideoSlide = galleryVideo ? galleryVideo.closest(".about-video-slide--video") : null;
        var galleryPlayBtn = galleryVideoSlide ? galleryVideoSlide.querySelector(".about-video-play-btn") : null;

        function syncGalleryPlayUI() {
            var playing = Boolean(galleryVideo && !galleryVideo.paused);
            if (galleryVideoSlide) galleryVideoSlide.classList.toggle("is-playing", playing);
            if (galleryPlayBtn) {
                galleryPlayBtn.setAttribute("aria-pressed", String(playing));
                galleryPlayBtn.setAttribute("aria-label", playing ? "Pause video" : "Play video");
            }
        }

        if (galleryVideo && galleryPlayBtn) {
            galleryVideo.addEventListener("play", syncGalleryPlayUI);
            galleryVideo.addEventListener("pause", syncGalleryPlayUI);
            galleryPlayBtn.addEventListener("click", function () {
                if (galleryVideo.paused) {
                    galleryVideo.play().catch(function () {});
                } else {
                    galleryVideo.pause();
                }
            });
        }

        new Swiper(".about-video-swiper", {
            initialSlide: 1,
            centeredSlides: true,
            loop: true,
            slidesPerView: "auto",
            spaceBetween: 20,
            grabCursor: true,
            slideToClickedSlide: true,
            on: {
                slideChange: function () {
                    if (galleryVideo && !galleryVideo.paused) {
                        galleryVideo.pause();
                    }
                }
            }
        });
    }

    // Vision & Mission Progressive Scroll Text Reveal
    var revealEls = Array.prototype.slice.call(document.querySelectorAll(".js-reveal-text"));
    if (revealEls.length) {
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var wordGroups = revealEls.map(function (el) {
            var words = el.textContent.trim().split(/\s+/);
            el.textContent = "";
            var spans = words.map(function (word, idx) {
                var span = document.createElement("span");
                span.className = "js-reveal-word" + (reducedMotion ? " is-revealed" : "");
                span.textContent = word + (idx < words.length - 1 ? " " : "");
                el.appendChild(span);
                return span;
            });
            return { el: el, spans: spans, maxRevealed: reducedMotion ? spans.length : 0 };
        });

        if (!reducedMotion) {
            function updateReveal() {
                var vh = window.innerHeight || document.documentElement.clientHeight;
                wordGroups.forEach(function (group) {
                    if (group.maxRevealed >= group.spans.length) return;
                    var rect = group.el.getBoundingClientRect();
                    var start = vh * 0.88;
                    var end = vh * 0.35;
                    var progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
                    var activeCount = Math.round(progress * group.spans.length);
                    if (activeCount > group.maxRevealed) {
                        group.maxRevealed = activeCount;
                        for (var i = 0; i < group.maxRevealed; i++) {
                            group.spans[i].classList.add("is-revealed");
                        }
                    }
                });
            }

            updateReveal();
            window.addEventListener("scroll", updateReveal, { passive: true });
            window.addEventListener("resize", updateReveal);
        }
    }

    // Technology Accordion & Image Switcher
    var techAcc = document.getElementById("aboutTechAccordion");
    var techImg = document.getElementById("aboutTechImg");
    if (techAcc) {
        var techItems = Array.prototype.slice.call(techAcc.querySelectorAll(".about-tech-item"));
        techItems.forEach(function (item) {
            var btn = item.querySelector(".about-tech-btn");
            if (!btn) return;
            btn.addEventListener("click", function () {
                techItems.forEach(function (other) {
                    var active = other === item;
                    other.classList.toggle("is-active", active);
                    var b = other.querySelector(".about-tech-btn");
                    if (b) b.setAttribute("aria-expanded", String(active));
                });
                var nextImg = item.getAttribute("data-img");
                if (techImg && nextImg) techImg.setAttribute("src", nextImg);
            });
        });
    }

    // Our History & Legacy Scroll Timeline
    var historySection = document.getElementById("aboutHistorySection");
    var historyTrack = document.getElementById("aboutHistoryTrack");
    var historyIndicator = document.getElementById("aboutHistoryIndicator");
    var historyYear = document.getElementById("aboutHistoryYear");
    if (historySection && historyTrack) {
        var historyCards = Array.prototype.slice.call(historyTrack.querySelectorAll(".about-history-card"));

        function updateHistoryScroll() {
            if (window.innerWidth <= 991) {
                historyTrack.style.transform = "";
                return;
            }
            var rect = historySection.getBoundingClientRect();
            var vh = window.innerHeight || document.documentElement.clientHeight;
            var totalScroll = Math.max(1, historySection.offsetHeight - vh);
            var progress = Math.max(0, Math.min(1, -rect.top / totalScroll));

            var viewportH = historyTrack.parentElement ? historyTrack.parentElement.clientHeight : vh;
            var startY = viewportH * 0.55;
            var endY = -(historyTrack.scrollHeight - 40);
            var currentY = startY + progress * (endY - startY);
            historyTrack.style.transform = "translate3d(0, " + currentY.toFixed(1) + "px, 0)";

            if (historyIndicator) {
                historyIndicator.style.transform = "translateY(" + (progress * 190).toFixed(1) + "px)";
            }
            if (historyYear && historyCards.length) {
                var idx = Math.min(historyCards.length - 1, Math.floor(progress * historyCards.length));
                historyYear.textContent = historyCards[idx].getAttribute("data-year") || "1913";
            }
        }

        updateHistoryScroll();
        window.addEventListener("scroll", updateHistoryScroll, { passive: true });
        window.addEventListener("resize", updateHistoryScroll);
    }
});
