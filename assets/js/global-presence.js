document.addEventListener("DOMContentLoaded", function () {
    // 1. Letter-by-letter scroll reveal (stays revealed once revealed)
    var revealEl = document.getElementById("gpRevealText");
    var chars = [];
    var maxRevealed = 0;

    if (revealEl) {
        var text = revealEl.textContent.replace(/\s+/g, " ").trim();
        revealEl.textContent = "";
        var frag = document.createDocumentFragment();
        for (var i = 0; i < text.length; i++) {
            var span = document.createElement("span");
            span.className = "gp-reveal-char";
            span.textContent = text[i];
            frag.appendChild(span);
            chars.push(span);
        }
        revealEl.appendChild(frag);

        function updateReveal() {
            var rect = revealEl.getBoundingClientRect();
            var vh = window.innerHeight || document.documentElement.clientHeight;
            var progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.25)));
            var targetCount = Math.floor(progress * chars.length);
            if (targetCount > maxRevealed) {
                for (var j = maxRevealed; j < targetCount; j++) {
                    chars[j].classList.add("is-revealed");
                }
                maxRevealed = targetCount;
            }
        }

        updateReveal();
        window.addEventListener("scroll", updateReveal, { passive: true });
    }

    // 2. Counter animation
    var counters = document.querySelectorAll(".gp-counter");
    if (counters.length && "IntersectionObserver" in window) {
        var counterObserver = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var el = entry.target;
                obs.unobserve(el);

                var target = parseInt(el.getAttribute("data-target"), 10) || 0;
                var suffix = el.getAttribute("data-suffix") || "";
                var duration = 1200;
                var start = performance.now();

                function tick(now) {
                    var t = Math.min(1, (now - start) / duration);
                    var val = Math.round(t * target);
                    el.textContent = val + suffix;
                    if (t < 1) requestAnimationFrame(tick);
                }

                requestAnimationFrame(tick);
            });
        }, { threshold: 0.3 });

        counters.forEach(function (c) { counterObserver.observe(c); });
    }
});
