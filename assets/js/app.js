document.addEventListener("DOMContentLoaded", function () {
    // 1. Elements
    var header = document.getElementById("header");
    var headerToggle = document.getElementById("headerToggle");
    var headerNav = document.getElementById("headerNav");
    var navLinks = document.querySelectorAll(".header-nav-link");
    var searchBtn = document.getElementById("searchBtn");

    // 2. Mobile Navigation Drawer Toggle
    if (headerToggle && headerNav) {
        headerToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            var isOpen = headerNav.classList.toggle("active");
            headerToggle.classList.toggle("active", isOpen);
            headerToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        // Close when clicking outside
        document.addEventListener("click", function (event) {
            if (headerNav.classList.contains("active")) {
                if (!headerNav.contains(event.target) && !headerToggle.contains(event.target)) {
                    headerNav.classList.remove("active");
                    headerToggle.classList.remove("active");
                    headerToggle.setAttribute("aria-expanded", "false");
                }
            }
        });

        // Close on navigation link click
        navLinks.forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.forEach(function (l) { l.classList.remove("active"); });
                this.classList.add("active");

                headerNav.classList.remove("active");
                headerToggle.classList.remove("active");
                headerToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // 3. Header Sticky & Blur on Scroll
    window.addEventListener("scroll", function () {
        if (!header) return;
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // 4. Search Button Interaction
    if (searchBtn) {
        searchBtn.addEventListener("click", function () {
            var term = prompt("Search Veedol products, grades, or specifications:");
            if (term && term.trim()) {
                console.log("Searching for:", term.trim());
            }
        });
    }

    // 5. Initialize Swiper Sliders (Desktop & Mobile)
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

        // Our Categories Mobile Horizontal Drag-to-Scroll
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
    }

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

    // 7. Footer Mobile Accordion Toggle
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

    // 10. Hero Video Slide Poster Responsive Sync & Inline Play/Pause Control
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
            setWidth = slides[5].offsetLeft - slides[0].offsetLeft;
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

    // 12. About Stats Count-Up (0 to target when .about-showcase-grid enters view)
    (function initAboutStatsCounter() {
        var grid = document.querySelector(".about-showcase-grid");
        if (!grid) return;

        var statEls = Array.prototype.slice.call(grid.querySelectorAll(".stat-num"));
        if (!statEls.length) return;

        var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduced) return;

        var items = statEls.map(function (el) {
            var match = el.textContent.trim().match(/^(\d+)(.*)$/);
            if (!match) return null;
            return { el: el, target: parseInt(match[1], 10), suffix: match[2] || "" };
        }).filter(Boolean);

        var started = false;
        function runCount() {
            if (started) return;
            started = true;
            var duration = 1400;
            var startTime = null;

            function step(now) {
                if (!startTime) startTime = now;
                var progress = Math.min(1, (now - startTime) / duration);
                var eased = 1 - Math.pow(1 - progress, 3);
                items.forEach(function (item) {
                    item.el.textContent = Math.round(item.target * eased) + item.suffix;
                });
                if (progress < 1) requestAnimationFrame(step);
            }

            requestAnimationFrame(step);
        }

        if ("IntersectionObserver" in window) {
            var observer = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) {
                    runCount();
                    observer.disconnect();
                }
            }, { threshold: 0.25 });
            observer.observe(grid);
        } else {
            runCount();
        }
    })();

    initCsrAccordion();
});
