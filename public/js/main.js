/* fluharty.link — interactive bits. Vanilla JS, no hurry.
   Map of this file:
     1. current year in the footer
     2. hit counter (real numbers from /api/hits, or nothing)
     3. LED marquee pause button (homepage)
     4. intro words and alley objects light each other up (homepage)
     5. spray splat on click (every page)
   Party mode and the Hypercolor strips were retired in the 2027 redesign. */
(function () {
    'use strict';

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. current year ---------- */
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- 2. hit counter: real totals from Cloudflare Web Analytics, via /api/hits ----------
       The homepage shows it as a big odometer, subpages as a small one in the footer.
       Both are an element with id="hit-counter" inside a wrapper that starts out
       hidden; the wrapper only appears when a real number comes back. */
    // the old counter kept a per-browser count; clear it out (remove this line after mid-2027)
    try { localStorage.removeItem('flu-visits'); } catch (e) { /* storage blocked: nothing stored either */ }

    var counterEl = document.getElementById('hit-counter');
    if (counterEl && window.fetch) {
        fetch('/api/hits')
            .then(function (res) { return res.ok ? res.json() : null; })
            .then(function (data) {
                // no number, no counter: never show a made-up one
                if (!data || typeof data.visits !== 'number' || data.visits < 0) return;
                counterEl.setAttribute('aria-label', data.visits + ' visits');
                // CHANGE THIS: 6 = how many odometer wheels (leading zeros fill the rest)
                String(data.visits).padStart(6, '0').split('').forEach(function (d) {
                    var b = document.createElement('b');
                    b.textContent = d;
                    counterEl.appendChild(b);
                });
                counterEl.parentNode.hidden = false;
            })
            .catch(function () { /* offline or no counter here (local preview, cPanel): stay hidden */ });
    }

    /* ---------- 3. LED marquee: pause button ----------
       Anything that moves for more than 5 seconds needs a way to stop it.
       With reduced motion on, the sign simply stands still and the button hides. */
    var led = document.getElementById('led');
    if (led) {
        var ledBtn = led.querySelector('.led-pause');
        if (reducedMotion) {
            led.classList.add('is-paused');
            ledBtn.hidden = true;
        } else {
            ledBtn.addEventListener('click', function () {
                var paused = led.classList.toggle('is-paused');
                ledBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
                ledBtn.textContent = paused ? '▶ Play' : '❚❚ Pause';
            });
        }
    }

    /* ---------- 4. the intro's place names and the alley objects light each other up ----------
       Anything with the same data-spot="..." value lights up together
       (garden, now, stream, slashes). */
    var spots = document.querySelectorAll('[data-spot]');
    function light(name, on) {
        spots.forEach(function (el) {
            if (el.getAttribute('data-spot') === name) el.classList.toggle('is-lit', on);
        });
    }
    spots.forEach(function (el) {
        var name = el.getAttribute('data-spot');
        ['mouseenter', 'focus'].forEach(function (ev) {
            el.addEventListener(ev, function () { light(name, true); });
        });
        ['mouseleave', 'blur'].forEach(function (ev) {
            el.addEventListener(ev, function () { light(name, false); });
        });
    });

    /* ---------- 5. spray splat on click ----------
       Click anywhere that isn't a link, button or form field and a paint splat
       appears, then fades. Off under reduced motion.
       CHANGE THIS: the spray can colors (the windbreaker colors from style.css). */
    var CAN = ['#ff2e88', '#00b8c9', '#ffe94e', '#a8ff3e', '#ff9f1c', '#8d5cff'];

    function makeSplat(x, y) {
        if (reducedMotion) return;
        var color = CAN[Math.floor(Math.random() * CAN.length)];
        var size = 40 + Math.random() * 50;
        var splat = document.createElement('div');
        splat.className = 'splat';
        splat.style.left = x + 'px';
        splat.style.top = y + 'px';
        splat.style.width = size + 'px';
        splat.style.height = size + 'px';
        // irregular blob + satellite droplets
        splat.innerHTML =
            '<svg viewBox="0 0 100 100" width="100%" height="100%">' +
            '<path d="M50 8 C68 10 82 20 88 38 C94 56 86 74 70 84 C54 94 34 92 20 80 ' +
            'C6 68 4 46 14 30 C24 14 32 6 50 8 Z" fill="' + color + '"/>' +
            '<circle cx="90" cy="22" r="5" fill="' + color + '"/>' +
            '<circle cx="12" cy="88" r="4" fill="' + color + '"/>' +
            '<circle cx="86" cy="78" r="3" fill="' + color + '"/>' +
            '</svg>';
        document.body.appendChild(splat);
        setTimeout(function () { splat.remove(); }, 950);
    }

    document.addEventListener('click', function (e) {
        // don't splat on interactive elements: let links be links
        if (e.target.closest('a, button, input, textarea, select, label')) return;
        makeSplat(e.clientX, e.clientY);
    });
})();
