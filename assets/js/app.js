/**
 * Veedol theme JS â€“ only the parts that are live, one block per section.
 * Order: Header, Footer, then page sections (Banner...). Numbers = same as _local/veedol_html/assets/js/app.js.
 * New section goes live â†’ add a new ///// block at the end and copy its code from veedol_html.
 * Live: header 1â€“3, our search panel 4, footer accordion 7, hero slider (part of 5) + hero video 10, our About counter, categories drag (part of 5),
 *       partnerships marquee 11, blogs mobile slider (part of 5), CSR accordion 8, testimonials slider (part of 5), Connect With Us carousel 5b, FAQs 6.
 */
document.addEventListener("DOMContentLoaded", function () {

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////// HEADER (menu, sticky, search) ///////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // 1. Header elements used below.
    var header = document.getElementById("header");
    var headerToggle = document.getElementById("headerToggle");
    var headerNav = document.getElementById("headerNav");
    var navLinks = document.querySelectorAll(".header-nav-link");
    var searchBtn = document.getElementById("searchBtn") || document.getElementById("headerSearchBtn");

    // 2. Mobile menu: hamburger opens/closes it.
    //    e.g. tap â˜° â†’ menu opens; tap outside or on a link â†’ it closes.
    if (headerToggle && headerNav) {
        headerToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            var isOpen = headerNav.classList.toggle("active");
            headerToggle.classList.toggle("active", isOpen);
            headerToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        // click outside the menu â†’ close
        document.addEventListener("click", function (event) {
            if (headerNav.classList.contains("active")) {
                if (!headerNav.contains(event.target) && !headerToggle.contains(event.target)) {
                    headerNav.classList.remove("active");
                    headerToggle.classList.remove("active");
                    headerToggle.setAttribute("aria-expanded", "false");
                }
            }
        });

        // click a menu link â†’ mark it active, close the menu
        navLinks.forEach(function (link) { link.addEventListener("click", function () { var item = link.closest(".header-nav-item"); if (item && item.querySelector(".header-megamenu")) return;
                navLinks.forEach(function (l) { l.classList.remove("active"); });
                this.classList.add("active");

                headerNav.classList.remove("active");
                headerToggle.classList.remove("active");
                headerToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. Sticky header: adds "scrolled" after 40px of scroll (CSS gives it the dark/blur look).
    //    e.g. scroll down â†’ <header class="header-section scrolled">
    window.addEventListener("scroll", function () {
        if (!header) return;
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 4. Search panel (ours â€“ the HTML had a prompt()): search icon opens a box below the header.
    //    e.g. click ðŸ” â†’ box opens, cursor in the input; (x), Esc or click outside â†’ closes.
    var searchPanel = document.getElementById("headerSearch");
    if (searchBtn && searchPanel) {
        var searchInput = searchPanel.querySelector(".header-search-input");
        var searchClose = document.getElementById("headerSearchClose");

        // setSearch(true) = open, setSearch(false) = close
        var setSearch = function (open) {
            searchPanel.classList.toggle("active", open);
            searchPanel.setAttribute("aria-hidden", open ? "false" : "true");
            searchBtn.setAttribute("aria-expanded", open ? "true" : "false");

            if (open) {
                // one panel at a time: close the mobile menu
                if (headerNav && headerToggle) {
                    headerNav.classList.remove("active");
                    headerToggle.classList.remove("active");
                    headerToggle.setAttribute("aria-expanded", "false");
                }
                if (searchInput) {
                    setTimeout(function () { searchInput.focus(); }, 50);
                }
            }
        };

        // ðŸ” click â†’ open if closed, close if open
        searchBtn.addEventListener("click", function (event) {
            event.stopPropagation();
            setSearch(!searchPanel.classList.contains("active"));
        });

        // (x) click â†’ close
        if (searchClose) {
            searchClose.addEventListener("click", function () {
                setSearch(false);
                searchBtn.focus();
            });
        }

        // opening the mobile menu closes the search
        if (headerToggle) {
            headerToggle.addEventListener("click", function () { setSearch(false); });
        }

        // Esc key â†’ close
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && searchPanel.classList.contains("active")) {
                setSearch(false);
                searchBtn.focus();
            }
        });

        // click outside the box â†’ close
        document.addEventListener("click", function (event) {
            if (searchPanel.classList.contains("active") && !searchPanel.contains(event.target) && !searchBtn.contains(event.target)) {
                setSearch(false);
            }
        });

        // empty search is not submitted, e.g. "   " + Enter â†’ stays on the page
        var searchForm = searchPanel.querySelector("form");
        if (searchForm && searchInput) {
            searchForm.addEventListener("submit", function (event) {
                if (!searchInput.value.trim()) {
                    event.preventDefault();
                    searchInput.focus();
                }
            });
        }
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////////// FOOTER //////////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // 7. Footer columns on mobile (â‰¤ 991px): tap the arrow to open/close a column's links.
    //    e.g. tap "Products" âŒ„ â†’ its links slide open; tap again â†’ close. Desktop: always open.
    var footerAccordionBtns = document.querySelectorAll(".footer-accordion-btn");
    footerAccordionBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            if (window.innerWidth <= 991) {
                var parentItem = this.closest(".footer-accordion-item");
                if (parentItem) {
                    var isActive = parentItem.classList.toggle("active");
                    this.setAttribute("aria-expanded", isActive ? "true" : "false");
                }
            }
        });
    });

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////// BANNER SECTION (hero slider + video) ///////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // 5. Hero slider (only the hero part of the design's section 5). Needs Swiper (functions.php).
    //    Slides change every 5s; the shared text box (#heroContent) takes the new slide's data-subtitle,
    //    data-heading ("A|B" â†’ A<br>B), data-cta-text/href. e.g. slide 2 â†’ "YOUR NEED. OUR SOLUTION."
    //    Leaving slide 1 pauses its video; coming back resumes it if the visitor had pressed play.
    if (typeof Swiper !== "undefined") {
        // Hero Banner Slider (Slide 1: Video, Slides 2-4: Images; Separate Dynamic Content)
        if (document.querySelector(".hero-swiper")) {
            var heroVideoEl = document.getElementById("heroSlideVideo");
            var heroContentEl = document.getElementById("heroContent");
            var heroSubtitleEl = document.getElementById("heroSubtitle");
            var heroHeadingEl = document.getElementById("heroHeading");
            var heroCtaBtnEl = document.getElementById("heroCtaBtn");
            var heroCtaTextEl = document.getElementById("heroCtaText");
            var heroContentTimer = null;

            function applyHeroSlideContent(slideEl, animate) {
                if (!slideEl || !heroContentEl) return;
                var subtitle = slideEl.getAttribute("data-subtitle") || "";
                var headingRaw = slideEl.getAttribute("data-heading") || "";
                var ctaText = slideEl.getAttribute("data-cta-text") || "";
                var ctaHref = slideEl.getAttribute("data-cta-href") || "#products";

                function writeFields() {
                    if (heroSubtitleEl) heroSubtitleEl.textContent = subtitle;
                    if (heroHeadingEl) {
                        heroHeadingEl.textContent = "";
                        var lines = headingRaw.split("|");
                        lines.forEach(function (line, idx) {
                            heroHeadingEl.appendChild(document.createTextNode(line));
                            if (idx < lines.length - 1) {
                                heroHeadingEl.appendChild(document.createElement("br"));
                            }
                        });
                    }
                    if (heroCtaTextEl) heroCtaTextEl.textContent = ctaText;
                    if (heroCtaBtnEl) heroCtaBtnEl.setAttribute("href", ctaHref);
                }

                if (!animate) {
                    writeFields();
                    return;
                }

                clearTimeout(heroContentTimer);
                heroContentEl.classList.add("is-updating");
                heroContentTimer = setTimeout(function () {
                    writeFields();
                    heroContentEl.classList.remove("is-updating");
                }, 160);
            }

            var heroSwiper = new Swiper(".hero-swiper", {
                slidesPerView: 1,
                speed: 700,
                rewind: true,
                grabCursor: true,
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true
                },
                pagination: {
                    el: ".hero-pagination",
                    clickable: true
                },
                on: {
                    init: function () {
                        applyHeroSlideContent(this.slides[this.activeIndex], false);
                    },
                    slideChange: function () {
                        applyHeroSlideContent(this.slides[this.activeIndex], true);

                        if (!heroVideoEl) return;
                        var videoSlide = heroVideoEl.closest(".hero-slide--video");
                        var playBtn = videoSlide ? videoSlide.querySelector(".hero-play-btn") : null;
                        var hasStream = Boolean(heroVideoEl.currentSrc || heroVideoEl.querySelector("source"));

                        if (this.activeIndex !== 0) {
                            if (!heroVideoEl.paused) {
                                heroVideoEl.pause();
                            }
                            if (videoSlide) {
                                videoSlide.classList.remove("is-playing", "is-poster-playing");
                            }
                            if (playBtn) {
                                playBtn.setAttribute("aria-pressed", "false");
                                playBtn.setAttribute("aria-label", "Play Veedol video");
                            }
                        } else if (heroVideoEl.getAttribute("data-resume-video") === "true") {
                            if (hasStream) {
                                var p = heroVideoEl.play();
                                if (p && p.then) {
                                    p.then(function () {
                                        if (videoSlide) videoSlide.classList.add("is-playing");
                                        if (playBtn) {
                                            playBtn.setAttribute("aria-pressed", "true");
                                            playBtn.setAttribute("aria-label", "Pause Veedol video");
                                        }
                                    }).catch(function () {});
                                }
                            } else if (videoSlide) {
                                videoSlide.classList.add("is-playing", "is-poster-playing");
                                if (playBtn) {
                                    playBtn.setAttribute("aria-pressed", "true");
                                    playBtn.setAttribute("aria-label", "Pause Veedol video");
                                }
                            }
                        }
                    }
                }
            });

            var heroBannerEl = document.querySelector(".hero-banner");
            if (heroBannerEl && heroSwiper.autoplay) {
                heroBannerEl.addEventListener("pointerenter", function (e) {
                    if (e.pointerType === "mouse") {
                        heroSwiper.autoplay.pause();
                    }
                });
                heroBannerEl.addEventListener("pointerleave", function (e) {
                    if (e.pointerType === "mouse") {
                        heroSwiper.autoplay.resume();
                    }
                });
            }

            window.heroSwiperInstance = heroSwiper;
        }
    }

    // Ours: load the video only on the first â–¶ click (page load skips the ~2.3 MB file).
    //   e.g. page opens â†’ just the poster image; first â–¶ â†’ <source> is added and the video loads, then
    //   section 10 below plays it. Must stay ABOVE section 10, so the source exists when that click code runs.
    (function loadHeroVideoOnPlay() {
        var video = document.getElementById("heroSlideVideo");
        var slide = video ? video.closest(".hero-slide--video") : null;
        var playBtn = slide ? slide.querySelector(".hero-play-btn") : null;
        if (!video || !playBtn || !video.getAttribute("data-src")) return;

        playBtn.addEventListener("click", function () {
            if (video.querySelector("source")) return; // already loaded
            var source = document.createElement("source");
            source.src = video.getAttribute("data-src");
            source.type = "video/mp4";
            video.appendChild(source);
            video.load();
        });
    })();

    // 10. Hero video (slide 1): play/pause button + poster swap.
    //     e.g. tap â–¶ â†’ video plays, button shows âšâš; screen â‰¤ 767px â†’ mobile poster (data-mobile-poster).
    (function initHeroVideoControl() {
        var heroVideo = document.getElementById("heroSlideVideo");
        var videoSlide = heroVideo ? heroVideo.closest(".hero-slide--video") : null;
        var heroPlayBtn = videoSlide ? videoSlide.querySelector(".hero-play-btn") : document.querySelector(".hero-play-btn");

        function syncHeroVideoPoster() {
            if (!heroVideo) return;
            var desktopPoster = heroVideo.getAttribute("data-desktop-poster");
            var mobilePoster = heroVideo.getAttribute("data-mobile-poster");
            var desiredPoster = (window.innerWidth <= 767 && mobilePoster) ? mobilePoster : desktopPoster;
            if (desiredPoster && heroVideo.getAttribute("poster") !== desiredPoster) {
                heroVideo.setAttribute("poster", desiredPoster);
            }
        }

        function setPlayingState(playing) {
            if (videoSlide) {
                videoSlide.classList.toggle("is-playing", playing);
                var hasStream = Boolean(heroVideo && (heroVideo.currentSrc || heroVideo.querySelector("source")));
                videoSlide.classList.toggle("is-poster-playing", playing && !hasStream);
            }
            if (heroPlayBtn) {
                heroPlayBtn.setAttribute("aria-pressed", playing ? "true" : "false");
                heroPlayBtn.setAttribute("aria-label", playing ? "Pause Veedol video" : "Play Veedol video");
            }
        }

        syncHeroVideoPoster();
        window.addEventListener("resize", syncHeroVideoPoster);

        if (heroPlayBtn) {
            heroPlayBtn.addEventListener("click", function () {
                var hasStream = Boolean(heroVideo && (heroVideo.currentSrc || heroVideo.querySelector("source")));
                if (hasStream) {
                    if (heroVideo.paused) {
                        heroVideo.setAttribute("data-resume-video", "true");
                        heroVideo.play().then(function () {
                            setPlayingState(true);
                        }).catch(function () {
                            setPlayingState(true);
                        });
                    } else {
                        heroVideo.setAttribute("data-resume-video", "false");
                        heroVideo.pause();
                        setPlayingState(false);
                    }
                } else {
                    var nextPlaying = !(videoSlide && videoSlide.classList.contains("is-playing"));
                    if (heroVideo) {
                        heroVideo.setAttribute("data-resume-video", nextPlaying ? "true" : "false");
                    }
                    setPlayingState(nextPlaying);
                }
            });
        }
    })();

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////// ABOUT SECTION (number counter) /////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // About stats count up from 0 when they scroll into view (ours â€“ not in the design's JS; user's request 2026-12-08).
    //   Only the digits count; letters/symbols stay, e.g. "50K" â†’ 0K â€¦ 50K, "1,200" â†’ 0 â€¦ 1,200. Runs once per number.
    //   The page prints the final number, so without JS (or with "reduce motion" on) the real value just shows.
    //   The number's width is held while counting, so the label next to it doesn't move.
    var statNums = document.querySelectorAll(".about-section .stat-num");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (statNums.length && "IntersectionObserver" in window && !reduceMotion) {
        var statDuration = 1500; // ms

        // "50K" â†’ { before: "", value: 50, decimals: 0, comma: false, after: "K" }
        var parseStat = function (text) {
            var m = text.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/);
            if (!m) return null;
            var digits = m[2].replace(/,/g, "");
            return { before: m[1], value: parseFloat(digits), decimals: (digits.split(".")[1] || "").length, comma: m[2].indexOf(",") > -1, after: m[3] };
        };

        var formatStat = function (stat, n) {
            var s = n.toFixed(stat.decimals);
            if (stat.comma) s = Number(s).toLocaleString("en-US", { minimumFractionDigits: stat.decimals, maximumFractionDigits: stat.decimals });
            return stat.before + s + stat.after;
        };

        var runCounter = function (el, stat) {
            var start = null;
            var step = function (now) {
                if (start === null) start = now;
                var t = Math.min(1, (now - start) / statDuration);
                var eased = 1 - Math.pow(1 - t, 3); // fast start, slow finish
                el.textContent = formatStat(stat, stat.value * eased);
                if (t < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    el.textContent = el.dataset.final; // exact original text at the end
                    el.style.minWidth = "";
                    el.style.display = "";
                }
            };
            window.requestAnimationFrame(step);
        };

        var statObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                statObserver.unobserve(entry.target);
                runCounter(entry.target, entry.target._stat);
            });
        }, { threshold: 0.6 });

        statNums.forEach(function (el) {
            var stat = parseStat(el.textContent.trim());
            if (!stat) return; // no number in it â†’ leave as is
            el.dataset.final = el.textContent.trim();
            el._stat = stat;
            el.style.display = "inline-block";
            el.style.minWidth = el.getBoundingClientRect().width + "px"; // hold the final width
            el.textContent = formatStat(stat, 0);
            statObserver.observe(el);
        });
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////// CATEGORIES SECTION (mobile drag-scroll) //////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // Categories cards on mobile (â‰¤ 767px): drag with the mouse to scroll them sideways (touch scrolls by itself).
    //   e.g. drag left â†’ next cards come in; a drag doesn't count as a click on a card's link.
    //   From the design's section 5 ("Our Categories Mobile Horizontal Drag-to-Scroll"); doesn't need Swiper.
    var categoriesGrid = document.querySelector(".categories-bento-grid");
    if (categoriesGrid) {
        var isCatDown = false;
        var catStartX = 0;
        var catScrollStart = 0;
        var catDragged = false;

        categoriesGrid.addEventListener("mousedown", function (e) {
            if (window.innerWidth > 767) return;
            isCatDown = true;
            catDragged = false;
            catStartX = e.pageX;
            catScrollStart = categoriesGrid.scrollLeft;
            categoriesGrid.classList.add("is-dragging");
        });

        window.addEventListener("mousemove", function (e) {
            if (!isCatDown) return;
            var dx = e.pageX - catStartX;
            if (Math.abs(dx) > 4) catDragged = true;
            categoriesGrid.scrollLeft = catScrollStart - dx;
        });

        window.addEventListener("mouseup", function () {
            if (!isCatDown) return;
            isCatDown = false;
            categoriesGrid.classList.remove("is-dragging");
        });

        categoriesGrid.addEventListener("click", function (e) {
            if (catDragged) {
                e.preventDefault();
                catDragged = false;
            }
        }, true);
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////// PARTNERSHIPS SECTION (logo marquee) /////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // Design's block 11, copied as is except ONE line (marked "ours"): the design read slides[5] = exactly 5 logos.
    //   Logos come from admin now (any count); partnerships.php prints the list twice when there are 5+, so the 2nd copy starts at the middle.
    //   e.g. 6 logos â†’ 12 slides â†’ 2nd copy starts at slides[6]; fewer than 5 logos â†’ printed once, < 10 slides â†’ no motion.
    // 11. Partnerships Seamless rAF Marquee (0ms Hover Pause & Drag Support)
    (function initPartnershipsMarquee() {
        var marquee = document.getElementById("partnershipsMarquee");
        var track = document.getElementById("partnershipsTrack");
        if (!marquee || !track) return;

        var slides = track.querySelectorAll(".partnerships-slide");
        if (slides.length < 10) return;

        var offset = 0;
        var setWidth = 0;
        var speedPxPerSec = 56;
        var isHoverPaused = false;
        var isDragging = false;
        var dragLastX = 0;
        var lastTime = 0;
        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        function measureSetWidth() {
            setWidth = slides[slides.length / 2].offsetLeft - slides[0].offsetLeft; // ours: was slides[5] (start of the 2nd copy)
            if (setWidth <= 0) {
                setWidth = track.scrollWidth / 2;
            }
            wrapOffset();
        }

        function wrapOffset() {
            if (setWidth <= 0) return;
            offset = ((offset % setWidth) + setWidth) % setWidth;
        }

        function applyTransform() {
            track.style.transform = "translate3d(-" + offset.toFixed(2) + "px, 0, 0)";
        }

        function tick(now) {
            if (!lastTime) lastTime = now;
            var dt = Math.min(0.05, (now - lastTime) / 1000);
            lastTime = now;

            if (!isHoverPaused && !isDragging && !reducedMotion && setWidth > 0) {
                offset += speedPxPerSec * dt;
                wrapOffset();
                applyTransform();
            }
            window.requestAnimationFrame(tick);
        }

        var hoverTarget = marquee.closest(".partnerships-box") || marquee;

        hoverTarget.addEventListener("pointerenter", function (e) {
            if (e.pointerType === "mouse") {
                isHoverPaused = true;
            }
        });

        hoverTarget.addEventListener("pointerleave", function (e) {
            if (e.pointerType === "mouse") {
                isHoverPaused = false;
                isDragging = false;
                marquee.classList.remove("is-dragging");
            }
        });

        marquee.addEventListener("pointerdown", function (e) {
            isDragging = true;
            dragLastX = e.clientX;
            marquee.classList.add("is-dragging");
        });

        window.addEventListener("pointermove", function (e) {
            if (!isDragging) return;
            var dx = e.clientX - dragLastX;
            dragLastX = e.clientX;
            offset -= dx;
            wrapOffset();
            applyTransform();
        });

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            marquee.classList.remove("is-dragging");
        }

        window.addEventListener("pointerup", endDrag);
        window.addEventListener("pointercancel", endDrag);

        measureSetWidth();
        window.addEventListener("load", measureSetWidth);
        window.addEventListener("resize", measureSetWidth);
        window.requestAnimationFrame(tick);
    })();

    ////////////////////////////////////////////////////////////////////////////////////////////////////
    /////////////////////////////////// BLOGS SECTION (mobile slider) ///////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // Blogs mobile slider = blogs part of the design's section 5 (copied unchanged). Only â‰¤ 767px; desktop uses the CSS grid.
        // Blogs Mobile Swiper (Active only under 767px; desktop uses CSS grid)
        var blogsSwiperEl = document.querySelector(".blogs-mobile-swiper");
        if (blogsSwiperEl) {
            var blogsMq = window.matchMedia("(max-width: 767px)");
            var blogsSwiper = null;
            function syncBlogsSwiper() {
                if (blogsMq.matches && !blogsSwiper) {
                    blogsSwiper = new Swiper(blogsSwiperEl, {
                        slidesPerView: 1.1,
                        spaceBetween: 16,
                        grabCursor: true,
                        breakpoints: {
                            480: { slidesPerView: 1.1, spaceBetween: 18 },
                            640: { slidesPerView: 1.45, spaceBetween: 20 }
                        }
                    });
                } else if (!blogsMq.matches && blogsSwiper) {
                    blogsSwiper.destroy(true, true);
                    blogsSwiper = null;
                }
            }
            syncBlogsSwiper();
            blogsMq.addEventListener("change", syncBlogsSwiper);
        }



    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////////////// CSR SECTION (accordion) ///////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // 8. Responsibility in Action (CSR) 4-Panel Expanding Accordion
    function initCsrAccordion() {
        var container = document.getElementById("csrAccordion");
        if (!container) return;

        var panels = Array.prototype.slice.call(container.querySelectorAll(".csr-panel"));
        if (!panels.length) return;

        function activatePanel(targetPanel) {
            panels.forEach(function (panel) {
                var isTarget = panel === targetPanel;
                panel.classList.toggle("is-active", isTarget);
                var btn = panel.querySelector(".csr-panel-strip");
                if (btn) {
                    btn.setAttribute("aria-expanded", isTarget ? "true" : "false");
                }
            });
        }

        panels.forEach(function (panel) {
            var stripBtn = panel.querySelector(".csr-panel-strip");
            if (stripBtn) {
                stripBtn.addEventListener("click", function () {
                    activatePanel(panel);
                });
            }
        });
    }

    initCsrAccordion();


    ////////////////////////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////// TESTIMONIALS SECTION (Swiper) //////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

        // Testimonials Swiper (Desktop shows 3 slides + unlocks pagination if >3; Tablet 2 slides; Mobile 1 slide)
        if (document.querySelector(".testimonials-swiper")) {
            var testimonialsSwiper = new Swiper(".testimonials-swiper", {
                slidesPerView: 1,
                spaceBetween: 16,
                speed: 550,
                grabCursor: true,
                watchOverflow: true,
                pagination: {
                    el: ".testimonials-pagination",
                    clickable: true
                },
                breakpoints: {
                    0: {
                        slidesPerView: 1,
                        spaceBetween: 16
                    },
                    500: {
                        slidesPerView: 1.5,
                        spaceBetween: 16
                    },
                    768: {
                        slidesPerView: "auto",
                        spaceBetween: 20
                    },
                    1121: {
                        slidesPerView: "auto",
                        spaceBetween: 24
                    }
                },
                on: {
                    resize: function () {
                        this.update();
                    }
                }
            });
            window.testimonialsSwiperInstance = testimonialsSwiper;
        }


    ////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////// CONNECT WITH US SECTION (stepped video carousel) /////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////

    // 5b. Knowledge Behind Performance Stepped Carousel (Exact Figma Proportions)
    (function initKnowledgeCarousel() {
        var track = document.getElementById("knowledgeTrack");
        if (!track) return;

        var slides = Array.prototype.slice.call(track.querySelectorAll(".knowledge-slide"));
        var total = slides.length;
        if (total < 7) return;

        var activeIndex = 3; // Starts with knowledge-img1.png (racing bike) centered
        var prevOffsets = {};
        var autoplayTimer = null;
        var isSectionVisible = true;
        var sectionEl = track.closest(".knowledge-section");

        function getLayoutSpec(containerWidth) {
            if (containerWidth <= 767) {
                return {
                    gap: 12,
                    sizes: {
                        0: { w: 216, h: 298 },
                        1: { w: 168, h: 232 },
                        2: { w: 136, h: 188 },
                        3: { w: 108, h: 150 }
                    }
                };
            }
            if (containerWidth <= 991) {
                return {
                    gap: 14,
                    sizes: {
                        0: { w: 234, h: 322 },
                        1: { w: 186, h: 256 },
                        2: { w: 152, h: 210 },
                        3: { w: 122, h: 168 }
                    }
                };
            }

            // Proportional scaling on desktop so 5 full center cards + 2 outer edge peeks (7 total)
            // match the design cleanly across 1024px, 1280px, 1366px, 1440px, and 1920px
            var wScale = containerWidth / 1440;
            var hScale = Math.min(1.16, wScale);
            return {
                gap: Math.round(20 * wScale),
                sizes: {
                    0: { w: Math.round(316 * wScale), h: Math.round(434 * hScale) },
                    1: { w: Math.round(252 * wScale), h: Math.round(348 * hScale) },
                    2: { w: Math.round(211 * wScale), h: Math.round(291 * hScale) },
                    3: { w: Math.round(167 * wScale), h: Math.round(232 * hScale) }
                }
            };
        }

        function syncSlideVideos() {
            slides.forEach(function (slide, i) {
                var video = slide.querySelector("video");
                if (!video) return;

                var isCenter = (i === activeIndex);
                var dataSrc = video.getAttribute("data-src");
                var directSrc = video.getAttribute("src");
                var sourceEl = video.querySelector("source");
                var hasSource = Boolean(video.currentSrc || directSrc || dataSrc || (sourceEl && sourceEl.getAttribute("src")));

                if (isCenter && isSectionVisible) {
                    if (!directSrc && dataSrc) {
                        video.setAttribute("src", dataSrc);
                        video.load();
                    }
                    if (hasSource) {
                        if (video.preload !== "auto") {
                            video.preload = "auto";
                        }
                        video.muted = true;
                        video.playsInline = true;
                        var tryPlay = function () {
                            if (!isSectionVisible || !slide.classList.contains("is-video-active")) return;
                            var playPromise = video.play();
                            if (playPromise && typeof playPromise.catch === "function") {
                                playPromise.catch(function () {});
                            }
                        };
                        slide.classList.add("is-video-active");
                        tryPlay();
                        if (video.readyState < 2 && !video.dataset.canplayBound) {
                            video.dataset.canplayBound = "1";
                            video.addEventListener("canplay", function () {
                                delete video.dataset.canplayBound;
                                tryPlay();
                            }, { once: true });
                        }
                    } else {
                        slide.classList.add("is-video-active");
                    }
                } else {
                    if (!video.paused) {
                        video.pause();
                    }
                    if (!isCenter && video.currentTime > 0 && hasSource) {
                        try {
                            video.currentTime = 0;
                        } catch (err) {}
                    }
                    slide.classList.remove("is-video-active");
                }
            });
        }

        function render(animateWrap) {
            var cw = track.clientWidth || window.innerWidth;
            var spec = getLayoutSpec(cw);
            var centerX = cw / 2;
            var positions = {};

            // Center slot (0)
            var s0 = spec.sizes[0];
            track.style.height = s0.h + "px";
            positions[0] = { left: centerX - s0.w / 2, w: s0.w, h: s0.h, z: 4 };

            // Right slots (+1, +2, +3)
            var rightEdge = positions[0].left + s0.w;
            for (var r = 1; r <= 3; r++) {
                var sr = spec.sizes[r];
                var rLeft = rightEdge + spec.gap;
                positions[r] = { left: rLeft, w: sr.w, h: sr.h, z: 4 - r };
                rightEdge = rLeft + sr.w;
            }

            // Left slots (-1, -2, -3)
            var leftEdge = positions[0].left;
            for (var l = 1; l <= 3; l++) {
                var sl = spec.sizes[l];
                var lLeft = leftEdge - spec.gap - sl.w;
                positions[-l] = { left: lLeft, w: sl.w, h: sl.h, z: 4 - l };
                leftEdge = lLeft;
            }

            slides.forEach(function (slide, i) {
                var d = ((i - activeIndex + total + 3) % total) - 3;
                var pos = positions[d];
                var oldD = prevOffsets[i];
                var isWrapping = animateWrap && oldD !== undefined && Math.abs(d - oldD) > 2;

                if (isWrapping) {
                    slide.classList.add("is-wrapping");
                }

                slide.style.left = Math.round(pos.left) + "px";
                slide.style.width = pos.w + "px";
                slide.style.height = pos.h + "px";
                slide.style.zIndex = String(pos.z);
                slide.classList.toggle("is-active", d === 0);

                if (isWrapping) {
                    // Force reflow before re-enabling transition
                    void slide.offsetWidth;
                    slide.classList.remove("is-wrapping");
                }

                prevOffsets[i] = d;
            });

            syncSlideVideos();
        }

        function goTo(index) {
            activeIndex = ((index % total) + total) % total;
            render(true);
        }

        var suppressClickUntil = 0;

        slides.forEach(function (slide, idx) {
            slide.addEventListener("click", function (e) {
                if (Date.now() < suppressClickUntil) {
                    e.preventDefault();
                    return;
                }
                if (idx !== activeIndex) {
                    goTo(idx);
                    restartAutoplay();
                }
            });
        });

        // Responsive Pointer Drag + Touch Swipe Support (handles horizontal flicks & cancel cleanly)
        var dragPointerId = null;
        var dragStartX = 0;
        var dragStartY = 0;
        var dragCurrentX = 0;
        var dragStartTime = 0;
        var isHorizontalDrag = false;

        track.addEventListener("pointerdown", function (e) {
            if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
            dragPointerId = e.pointerId;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            dragCurrentX = e.clientX;
            dragStartTime = Date.now();
            isHorizontalDrag = false;
            track.style.transition = "none";
            if (autoplayTimer) clearInterval(autoplayTimer);
        });

        window.addEventListener("pointermove", function (e) {
            if (dragPointerId === null || e.pointerId !== dragPointerId) return;
            var dx = e.clientX - dragStartX;
            var dy = e.clientY - dragStartY;

            if (!isHorizontalDrag) {
                if (Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy)) {
                    isHorizontalDrag = true;
                    track.classList.add("is-dragging");
                } else if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
                    dragPointerId = null;
                    restartAutoplay();
                    return;
                }
            }

            if (isHorizontalDrag) {
                dragCurrentX = e.clientX;
                var damped = Math.max(-220, Math.min(220, dx * 0.65));
                track.style.transform = "translate3d(" + Math.round(damped) + "px, 0, 0)";
            }
        });

        function finishPointerDrag(e) {
            if (dragPointerId === null || (e.pointerId !== undefined && e.pointerId !== dragPointerId)) return;
            var diff = dragCurrentX - dragStartX;
            var elapsed = Date.now() - dragStartTime;
            dragPointerId = null;
            track.classList.remove("is-dragging");

            track.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
            track.style.transform = "translate3d(0px, 0, 0)";

            var isQuickFlick = Math.abs(diff) > 16 && elapsed < 250;
            if (isHorizontalDrag && (Math.abs(diff) > 26 || isQuickFlick)) {
                suppressClickUntil = Date.now() + 300;
                var stepCount = Math.min(2, Math.max(1, Math.round(Math.abs(diff) / 210)));
                goTo(diff < 0 ? activeIndex + stepCount : activeIndex - stepCount);
            }
            isHorizontalDrag = false;
            restartAutoplay();
        }

        window.addEventListener("pointerup", finishPointerDrag);
        window.addEventListener("pointercancel", finishPointerDrag);

        // Smooth Horizontal Trackpad / Shift+Wheel Scroll Support
        var wheelAccum = 0;
        var wheelCooldown = 0;
        track.addEventListener("wheel", function (e) {
            var delta = Math.abs(e.deltaX) > Math.abs(e.deltaY)
                ? e.deltaX
                : (e.shiftKey ? e.deltaY : 0);

            if (Math.abs(delta) < 2) return;
            e.preventDefault();

            var now = Date.now();
            if (now - wheelCooldown < 240) return;

            wheelAccum += delta;
            if (Math.abs(wheelAccum) >= 36) {
                goTo(wheelAccum > 0 ? activeIndex + 1 : activeIndex - 1);
                restartAutoplay();
                wheelAccum = 0;
                wheelCooldown = now;
            }
        }, { passive: false });

        // Keyboard Left/Right Arrow Navigation
        track.addEventListener("keydown", function (e) {
            if (e.key === "ArrowRight") {
                e.preventDefault();
                goTo(activeIndex + 1);
                restartAutoplay();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                goTo(activeIndex - 1);
                restartAutoplay();
            }
        });

        function restartAutoplay() {
            if (autoplayTimer) clearInterval(autoplayTimer);
            autoplayTimer = setInterval(function () {
                goTo(activeIndex + 1);
            }, 4500);
        }

        track.addEventListener("mouseenter", function () {
            if (autoplayTimer) clearInterval(autoplayTimer);
        });
        track.addEventListener("mouseleave", function () {
            if (dragPointerId === null) {
                restartAutoplay();
            }
        });

        if (sectionEl && "IntersectionObserver" in window) {
            var rect = sectionEl.getBoundingClientRect();
            var vh = window.innerHeight || document.documentElement.clientHeight;
            isSectionVisible = rect.bottom > 0 && rect.top < vh;
            var sectionObserver = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    isSectionVisible = entry.isIntersecting;
                    syncSlideVideos();
                });
            }, { threshold: 0.05 });
            sectionObserver.observe(sectionEl);
        }

        render(false);
        restartAutoplay();
        window.addEventListener("resize", function () { render(false); });
    })();


    // 6. FAQs Accordion Interaction
    var faqQuestionBtns = document.querySelectorAll(".faq-question-btn");
    faqQuestionBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var currentItem = this.closest(".faq-item");
            if (!currentItem) return;

            var isCurrentlyActive = currentItem.classList.contains("active");

            // Close all other FAQ items within the same grid so only one is active at a time
            var grid = currentItem.closest(".faqs-grid") || currentItem.closest(".faqs-col") || document;
            var items = grid.querySelectorAll(".faq-item");
            items.forEach(function (item) {
                item.classList.remove("active");
                var itemBtn = item.querySelector(".faq-question-btn");
                if (itemBtn) itemBtn.setAttribute("aria-expanded", "false");
            });

            if (!isCurrentlyActive) {
                currentItem.classList.add("active");
                this.setAttribute("aria-expanded", "true");
            }
        });
    });

});
document.addEventListener("DOMContentLoaded", function () {
    var modal = document.getElementById("testimonialVideoModal");
    var backdrop = document.getElementById("testimonialVideoBackdrop");
    var closeBtn = document.getElementById("testimonialVideoClose");
    var player = document.getElementById("testimonialVideoPlayer");

    function openVideoModal(src) {
        if (!modal || !player) return;
        if (src) {
            player.src = src;
        }
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.documentElement.style.overflow = "hidden";
        document.body.style.overflow = "hidden";
        player.play().catch(function () {});
    }

    function closeVideoModal() {
        if (!modal || !player) return;
        player.pause();
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".testimonial-media").forEach(function (media) {
        media.addEventListener("click", function () {
            openVideoModal(media.getAttribute("data-video"));
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeVideoModal);
    if (backdrop) backdrop.addEventListener("click", closeVideoModal);
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal && modal.classList.contains("active")) {
            closeVideoModal();
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".megamenu-toggle").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var item = btn.closest(".header-nav-item");
            if (!item) return;
            var isOpen = item.classList.toggle("is-open");
            btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });

    document.querySelectorAll(".megamenu-sub-toggle").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var parent = btn.closest(".megamenu-has-sub");
            if (!parent) return;
            var isOpen = parent.classList.toggle("is-open");
            btn.textContent = isOpen ? "-" : "+";
            btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".header-nav-item").forEach(function (item) {
        item.addEventListener("mouseenter", function () {
            if (window.innerWidth >= 992) item.classList.add("is-open");
        });
        item.addEventListener("mouseleave", function () {
            if (window.innerWidth >= 992) item.classList.remove("is-open");
        });
    });
});

document.addEventListener("DOMContentLoaded", function () {
    var mobileNavClose = document.getElementById("mobileNavClose");
    var headerNavEl = document.getElementById("headerNav");
    var headerToggleEl = document.getElementById("headerToggle");

    if (mobileNavClose && headerNavEl && headerToggleEl) {
        mobileNavClose.addEventListener("click", function () {
            headerNavEl.classList.remove("active");
            headerToggleEl.classList.remove("active");
            headerToggleEl.setAttribute("aria-expanded", "false");
            document.querySelectorAll(".header-nav-item.is-open").forEach(function (el) {
                el.classList.remove("is-open");
            });
        });
    }

    document.querySelectorAll(".header-nav-item .header-nav-link").forEach(function (link) {
        link.addEventListener("click", function (e) {
            if (window.innerWidth <= 991) {
                var item = link.closest(".header-nav-item");
                if (item && item.querySelector(".header-megamenu")) {
                    e.preventDefault();
                    e.stopPropagation();
                    item.classList.add("is-open");
                }
            }
        });
    });

    document.querySelectorAll(".megamenu-mobile-back").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            var item = btn.closest(".header-nav-item");
            if (item) item.classList.remove("is-open");
        });
    });
});
