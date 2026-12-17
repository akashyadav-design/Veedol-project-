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

    // Who We Are: Read More / Read Less (mobile) – shows the hidden paragraphs right below
    var legacyReadMore = document.getElementById("aboutLegacyReadMore");
    if (legacyReadMore) {
        legacyReadMore.addEventListener("click", function () {
            var expanded = legacyReadMore.closest(".about-legacy-top").classList.toggle("is-expanded");
            legacyReadMore.setAttribute("aria-expanded", String(expanded));
            legacyReadMore.textContent = expanded ? "Read Less" : "Read More";
        });
    }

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

    // Video Gallery (Videos / Snippets tabs, one slider per tab). Autoplay runs only on the open tab
    // and stops while the video popup is open. videoSwiper = slider of the open tab.
    var videoSwiper = null;
    var videoTabs = Array.prototype.slice.call(document.querySelectorAll(".about-video-tab"));
    if (typeof Swiper !== "undefined" && videoTabs.length) {
        var videoSwipers = {};

        function getVideoSwiper(panel) {
            if (!videoSwipers[panel.id] && panel.getAttribute("data-slider") === "snippets") {
                // Snippets: image + text cards, left aligned (no centered slide). Desktop: 3 cards + a bit of the 4th
                // first card lines up with the page container; cards still slide edge to edge (like the videos slider)
                var snippetOffset = function () {
                    var box = document.querySelector(".about-video-header-row").parentNode;
                    return box.getBoundingClientRect().left + parseFloat(getComputedStyle(box).paddingLeft);
                };
                videoSwipers[panel.id] = new Swiper(panel.querySelector(".about-snippet-swiper"), {
                    rewind: true,
                    slidesPerView: "auto",
                    spaceBetween: 12,
                    slidesOffsetBefore: snippetOffset(),
                    slidesOffsetAfter: snippetOffset(),
                    grabCursor: true,
                    breakpoints: {
                        768: { spaceBetween: 16 },
                        1200: { spaceBetween: 24 }
                    },
                    on: {
                        beforeResize: function () {
                            this.params.slidesOffsetBefore = snippetOffset();
                            this.params.slidesOffsetAfter = snippetOffset();
                        }
                    },
                    autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }
                });
            } else if (!videoSwipers[panel.id]) {
                videoSwipers[panel.id] = new Swiper(panel.querySelector(".about-video-swiper"), {
                    initialSlide: 1,
                    centeredSlides: true,
                    loop: true,
                    slidesPerView: "auto",
                    spaceBetween: 20,
                    grabCursor: true,
                    slideToClickedSlide: true,
                    breakpoints: {
                        0: { centeredSlides: false, spaceBetween: 12, slidesOffsetBefore: 20, slidesOffsetAfter: 20 },
                        768: { centeredSlides: true, spaceBetween: 20, slidesOffsetBefore: 0, slidesOffsetAfter: 0 }
                    },
                    autoplay: { delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }
                });
            } else {
                videoSwipers[panel.id].update();
            }
            return videoSwipers[panel.id];
        }

        function showVideoTab(tab) {
            videoTabs.forEach(function (t) {
                var active = t === tab;
                var p = document.getElementById(t.getAttribute("aria-controls"));
                t.classList.toggle("is-active", active);
                t.setAttribute("aria-selected", String(active));
                t.setAttribute("tabindex", active ? "0" : "-1");
                if (p) p.hidden = !active;
                if (!active && p && videoSwipers[p.id]) videoSwipers[p.id].autoplay.stop();
            });
            videoSwiper = getVideoSwiper(document.getElementById(tab.getAttribute("aria-controls")));
            videoSwiper.autoplay.start();
        }

        videoTabs.forEach(function (tab, i) {
            tab.addEventListener("click", function () { showVideoTab(tab); });
            tab.addEventListener("keydown", function (event) {
                var next = event.key === "ArrowRight" ? i + 1 : event.key === "ArrowLeft" ? i - 1 : null;
                if (next === null) return;
                var target = videoTabs[(next + videoTabs.length) % videoTabs.length];
                showVideoTab(target);
                target.focus();
            });
        });

        showVideoTab(videoTabs[0]);
    }

    // Video Popup: any [data-video-popup="LINK"] opens it. Link comes from the HTML:
    // .mp4/.webm/.ogg → <video>, anything else (YouTube / Vimeo embed) → <iframe>. data-video-type="iframe|video" forces one.
    var videoPopup = document.getElementById("videoPopup");
    var videoPopupBody = document.getElementById("videoPopupBody");
    if (videoPopup && videoPopupBody) {
        var lastTrigger = null;

        function buildVideo(url, type, title) {
            var yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
            if (yt) { url = "https://www.youtube.com/embed/" + yt[1]; type = "iframe"; }
            var vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
            if (vm) { url = "https://player.vimeo.com/video/" + vm[1]; type = "iframe"; }
            if (!type) type = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url) ? "video" : "iframe";

            if (type === "video") {
                var v = document.createElement("video");
                v.src = url;
                v.controls = true;
                v.autoplay = true;
                v.setAttribute("playsinline", "");
                return v;
            }
            var f = document.createElement("iframe");
            f.src = url + (url.indexOf("?") > -1 ? "&" : "?") + "autoplay=1&rel=0";
            f.title = title || "Video";
            f.allow = "autoplay; fullscreen; picture-in-picture; encrypted-media";
            f.setAttribute("allowfullscreen", "");
            return f;
        }

        function openVideoPopup(trigger) {
            var url = trigger.getAttribute("data-video-popup");
            if (!url) return;
            lastTrigger = trigger;
            videoPopupBody.innerHTML = "";
            videoPopupBody.appendChild(buildVideo(url, trigger.getAttribute("data-video-type"), trigger.getAttribute("data-video-title")));
            if (videoSwiper && videoSwiper.autoplay) videoSwiper.autoplay.stop();
            videoPopup.classList.add("active");
            videoPopup.setAttribute("aria-hidden", "false");
            document.body.classList.add("video-popup-open");
            var closeBtn = videoPopup.querySelector(".video-popup-close");
            if (closeBtn) closeBtn.focus();
        }

        function closeVideoPopup() {
            if (!videoPopup.classList.contains("active")) return;
            videoPopup.classList.remove("active");
            videoPopup.setAttribute("aria-hidden", "true");
            document.body.classList.remove("video-popup-open");
            if (videoSwiper && videoSwiper.autoplay) videoSwiper.autoplay.start();
            videoPopupBody.innerHTML = ""; // removes the iframe/video → playback stops
            if (lastTrigger) lastTrigger.focus();
        }

        document.addEventListener("click", function (event) {
            var closeEl = event.target.closest("[data-video-close]");
            if (closeEl) { closeVideoPopup(); return; }
            var trigger = event.target.closest("[data-video-popup]");
            if (trigger) {
                event.preventDefault();
                event.stopPropagation();
                openVideoPopup(trigger);
            }
        }, true);

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeVideoPopup();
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

    // Our History & Legacy: desktop shows 4 cards and slides 4 at a time, tablet shows 2, mobile slides 1 centered card at a time.
    // The year nav is built from the cards: first \u2013 last data-year of every 4 cards. It is a slider too:
    // the nav starts at the left and ends at the right, the active range is bigger, and it moves to the next range after every 4 cards.
    var historyEl = document.getElementById("aboutHistorySwiper");
    var historyNav = document.getElementById("aboutHistoryNav");
    var historyNavEl = document.getElementById("aboutHistoryNavSwiper");
    if (historyEl && historyNav && historyNavEl && typeof Swiper !== "undefined") {
        var HISTORY_GROUP = 4;
        var historyYears = Array.prototype.map.call(historyEl.querySelectorAll(".about-history-slide"), function (el) {
            return el.getAttribute("data-year");
        });
        var historyGroups = Math.ceil(historyYears.length / HISTORY_GROUP);
        var historyNavItems = [];

        for (var g = 0; g < historyGroups; g++) {
            (function (group) {
                var first = historyYears[group * HISTORY_GROUP];
                var last = historyYears[Math.min(historyYears.length - 1, group * HISTORY_GROUP + HISTORY_GROUP - 1)];
                var btn = document.createElement("button");
                btn.type = "button";
                btn.className = "swiper-slide about-history-nav-item";
                var label = document.createElement("span");
                label.className = "about-history-nav-label";
                label.textContent = first + "\u2013" + last;
                btn.appendChild(label);
                btn.addEventListener("click", function () {
                    historySwiper.slideTo(group * HISTORY_GROUP);
                });
                historyNav.appendChild(btn);
                historyNavItems.push(btn);
            })(g);
        }

        var historyNavSwiper = new Swiper(historyNavEl, {
            slidesPerView: "auto",
            centeredSlides: true,
            centeredSlidesBounds: true,
            grabCursor: true,
            speed: 500
        });

        // center the nav only when there is clear free space on both sides; when it would touch left and right it starts from the left
        function layoutHistoryNav() {
            var needed = 0;
            historyNavItems.forEach(function (item) { needed += item.offsetWidth; });
            var available = historyNavEl.clientWidth - 28;
            historyNavEl.classList.toggle("is-centered", needed + 160 <= available);
        }
        window.addEventListener("load", layoutHistoryNav);
        if (window.ResizeObserver) new ResizeObserver(layoutHistoryNav).observe(historyNavEl);
        window.addEventListener("resize", layoutHistoryNav);

        function syncHistoryNav() {
            var group = Math.min(historyGroups - 1, Math.floor(historySwiper.activeIndex / HISTORY_GROUP));
            historyNavItems.forEach(function (item, i) {
                item.classList.toggle("is-active", i === group);
            });
            historyNavSwiper.slideTo(group);
        }

        var historyReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        var historySwiper = new Swiper(historyEl, {
            slidesPerView: 1.2,
            centeredSlides: true,
            slidesPerGroup: 1,
            spaceBetween: 16,
            rewind: true,
            grabCursor: true,
            breakpoints: {
                768: { slidesPerView: 2, centeredSlides: false, slidesPerGroup: 2, spaceBetween: 16, slidesOffsetBefore: 40, slidesOffsetAfter: 40 },
                992: { slidesPerView: 4, centeredSlides: false, slidesPerGroup: HISTORY_GROUP, spaceBetween: 24 }
            },
            autoplay: historyReduced ? false : { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
            on: { slideChange: function () { syncHistoryNav(); } }
        });
        layoutHistoryNav();
        syncHistoryNav();
    }
});
