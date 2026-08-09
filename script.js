/* ============================================================
   script.js — CONFIG ada di bawah ini, edit bagian ini aja
   buat sesuaiin ke kalian. Sisanya logic, gak perlu diutak-atik.
   ============================================================ */
(function () {

    const CONFIG = {
        password: "100626",
        herName: "Emma",
        // format: "YYYY-MM-DDTHH:MM:SS" (24 jam) — tanggal & jam jadian kalian
        startDateTime: "2026-06-10T07:30:00",
        // ganti track id kalau mau lagu lain (ambil dari link spotify: open.spotify.com/track/ID_INI)
        spotifyTrackId: "7DfFc7a6Rwfi3YQMRbDMau",
        // taruh foto2 kalian di folder "photos" di sebelah file index.html ini,
        // dengan nama file persis seperti di bawah. kalau file-nya belum ada,
        // otomatis muncul kotak placeholder gradasi baby blue.
        photos: [
            "2mnth (1).jpg", "2mnth (2).jpg", "2mnth (3).jpg", "2mnth (4).jpg",
            "2mnth (5).jpg", "2mnth (9).jpg", "2mnth (7).jpg", "2mnth (8).jpg"
        ],
        lanyardPhoto: "2mnth (6).jpg",
        letter: [
            "EMMAAAA UDAH 2 BULANN KITAAA YAYAYAYAYYYYYY…",
            "I LOVE YOUU BANGETT N MISS YOU BANGETTTTTTTTTTTTTTTTT.",
            "Besok I udah mulai kuliah and u juga bentar lagi udah mau pergi ke Hongkong…",
            "I bakal kangen bangett, skrg udah kangen banget sii...",
            "Sorry ya sayang setiap kali i bikin u males...",
            "apalagi kalo u nya lagi excited, I gatau sering bgt sedi,",
            "walaupun kadang kejadiannya uda the day before ato paginya",
            "kadang masi aja kepikiran trs and ya jadinya sedi gitu",
            "jawabnya kyk ga semangat…",
            "tapi I seneng banget tiap hari chat ama u…",
            "emma i love you so much…",
            "stay safe ya emma di sana and kita HARUS tiap hari chattan…",
            "gabole ada sehari ga chat…",
            "i suka banget kalo bangun2 liat notif u",
            "walaupun uda males pas I uda bener2 bangun…",
            "disana juga jangan lupa ama Tuhan… baca2 firman Tuhan plsss 🥺…",
            "I'm so happy that u are MINEEEEE, I love you emma…",
            "I LOVE YOUUU I LOVE YOU I LOVE YOUUU BANGET BANGET BANGETTT…",
            "iloveubaby…"
        ],
        // posisi & sisi polaroid (persen dari atas letter section, kiri/kanan)
        polaroids: [
            { side: "left", top: 2, rot: -8 },
            { side: "right", top: 16, rot: 6 },
            { side: "left", top: 34, rot: 5 },
            { side: "right", top: 48, rot: -6 },
            { side: "left", top: 64, rot: -4 },
            { side: "right", top: 78, rot: 7 },
            { side: "left", top: 92, rot: 6 },
            { side: "right", top: 104, rot: -5 }
        ]
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bulanID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    function formatDateID(d) {
        const jam = String(d.getHours()).padStart(2, '0');
        const menit = String(d.getMinutes()).padStart(2, '0');
        return d.getDate() + " " + bulanID[d.getMonth()] + " " + d.getFullYear() + " \u00B7 " + jam + ":" + menit;
    }
    function escapeHtml(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    /* ---------------- lock screen ---------------- */
    const dotsEl = document.getElementById('dots');
    const dots = [...dotsEl.querySelectorAll('.dot')];
    const lockErr = document.getElementById('lockErr');
    const lockEl = document.getElementById('lock');
    const siteEl = document.getElementById('site');
    let entered = "";

    function renderDots() {
        dots.forEach((d, i) => d.classList.toggle('filled', i < entered.length));
    }

    function tryUnlock() {
        if (entered === CONFIG.password) {
            lockErr.textContent = "";
            lockEl.classList.add('hidden');
            siteEl.classList.add('show');
            startCounter();
            setTimeout(() => {
                const hint = document.getElementById('lanyard-hint');
                hint.classList.add('show');
                setTimeout(() => hint.classList.remove('show'), 3200);
            }, 900);
        } else {
            lockErr.textContent = "salah tuh, coba lagi 🥺";
            dotsEl.classList.remove('shake'); void dotsEl.offsetWidth; dotsEl.classList.add('shake');
            setTimeout(() => { entered = ""; renderDots(); }, 380);
        }
    }

    document.getElementById('keypad').addEventListener('click', (e) => {
        const key = e.target.closest('.key');
        if (!key || key.classList.contains('ghost')) return;
        const k = key.dataset.k;
        if (k === 'del') { entered = entered.slice(0, -1); renderDots(); return; }
        if (entered.length >= 6) return;
        entered += k;
        renderDots();
        if (entered.length === 6) setTimeout(tryUnlock, 150);
    });
    document.addEventListener('keydown', (e) => {
        if (lockEl.classList.contains('hidden')) return;
        if (/^[0-9]$/.test(e.key) && entered.length < 6) { entered += e.key; renderDots(); if (entered.length === 6) setTimeout(tryUnlock, 150); }
        if (e.key === 'Backspace') { entered = entered.slice(0, -1); renderDots(); }
    });

    /* ---------------- specular button glow follows pointer ---------------- */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('pointermove', (e) => {
            const r = btn.getBoundingClientRect();
            btn.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
            btn.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
        });
    });
    document.getElementById('openLetterBtn').addEventListener('click', () => {
        document.getElementById('letter-wrap').scrollIntoView({ behavior: 'smooth' });
    });

    /* ---------------- fill in names / photos ---------------- */
    document.getElementById('heroName').textContent = CONFIG.herName;
    document.title = "untuk " + CONFIG.herName + " 🩵";

    function imgOrPlaceholder(container, src, placeholderText) {
        const img = new Image();
        img.onload = () => { container.innerHTML = ""; container.appendChild(img); };
        img.onerror = () => { container.textContent = placeholderText; };
        img.src = src;
        img.alt = "";
    }
    imgOrPlaceholder(document.getElementById('lanyardPhoto'), CONFIG.lanyardPhoto, "foto kalian");
    document.getElementById('lanyardName').textContent = CONFIG.herName[0].toUpperCase() + ".";

    /* ---------------- letter lines + scroll "typing" reveal ---------------- */
    const linesWrap = document.getElementById('letterLines');
    linesWrap.innerHTML = ''; // <-- Tambahkan baris ini untuk mengosongkan teks sebelumnya
    CONFIG.letter.forEach(txt => {
        const p = document.createElement('p');
        const isShout = txt === txt.toUpperCase() && /[A-Z]/.test(txt) && txt.length > 25;
        p.className = 'line' + (isShout ? ' shout' : '');
        p.dataset.text = txt;
        linesWrap.appendChild(p);
    });

    function typeLine(el) {
        const text = el.dataset.text || '';
        if (reduceMotion) { el.textContent = text; return; }
        let i = 0;
        const speed = 22;
        const timer = setInterval(() => {
            i++;
            if (i >= text.length) {
                el.textContent = text;
                clearInterval(timer);
            } else {
                el.innerHTML = escapeHtml(text.slice(0, i)) + '<span class="type-cursor"></span>';
            }
        }, speed);
    }

    const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
            if (en.isIntersecting) {
                en.target.classList.add('visible');
                setTimeout(() => typeLine(en.target), 150);
                io.unobserve(en.target);
            }
        });
    }, { threshold: 0.35 });
    document.querySelectorAll('.line').forEach(l => io.observe(l));

    /* ---------------- polaroids ---------------- */
    const wrapSection = document.getElementById('letter-wrap');
    CONFIG.polaroids.forEach((p, i) => {
        const div = document.createElement('div');
        div.className = 'polaroid side-' + p.side;
        div.style.top = p.top + '%';
        div.style.setProperty('--rot', p.rot + 'deg');
        div.style.transform = `rotate(${p.rot}deg)`;
        div.innerHTML = `<div class="tape"></div><div class="frame" id="pf${i}"></div><div class="cap">kita 🩵</div>`;
        wrapSection.appendChild(div);

        const imgSrc = CONFIG.photos[i] || "";
        imgOrPlaceholder(div.querySelector('.frame'), imgSrc, "foto kalian");

        // Klik polaroid untuk membuka modal pop-up foto
        div.addEventListener('click', () => {
            if (imgSrc) {
                openPhotoModal(imgSrc);
            }
        });
    });


    /* ---------------- spotify ---------------- */
    document.getElementById('spotifyEmbed').src = "https://open.spotify.com/embed/track/" + CONFIG.spotifyTrackId + "?utm_source=generator&theme=0";

    /* ---------------- day counter ---------------- */
    const dayCountEl = document.getElementById('dayCount');
    const hmsEl = document.getElementById('hmsCount');
    let counterTimer = null;
    function startCounter() {
        const start = new Date(CONFIG.startDateTime);
        // document.getElementById('loveSinceDate').textContent = formatDateID(start);
        function tick() {
            const now = new Date();
            let diff = Math.max(0, now - start);
            const days = Math.floor(diff / 86400000);
            diff -= days * 86400000;
            const h = Math.floor(diff / 3600000); diff -= h * 3600000;
            const m = Math.floor(diff / 60000); diff -= m * 60000;
            const s = Math.floor(diff / 1000);
            dayCountEl.innerHTML = days + "<small>days</small>";
            hmsEl.textContent = h + " hours " + m + " minutes " + s + " seconds";
        }
        tick();
        if (counterTimer) clearInterval(counterTimer);
        counterTimer = setInterval(tick, 1000);
    }

    /* ---------------- lanyard physics (glassy verlet rope, no letters) ---------------- */
    const rig = document.getElementById('lanyard-rig');
    const svg = document.getElementById('ropeSvg');
    const card = document.getElementById('lanyardCard');
    const NS = "http://www.w3.org/2000/svg";
    const N_POINTS = 7;
    const SEG_LEN = 34;
    const GRAVITY = 1.1;
    const DAMPING = 0.985;
    const ITER = 6;

    let anchor = { x: 0, y: 0 };
    let points = [];
    let dragging = false;

    const defs = document.createElementNS(NS, 'defs');
    const grad = document.createElementNS(NS, 'linearGradient');
    grad.setAttribute('id', 'ropeGrad'); grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0'); grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
    grad.innerHTML =
        '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>' +
        '<stop offset="18%" stop-color="#cfe9fb" stop-opacity="0.55"/>' +
        '<stop offset="50%" stop-color="#eaf7ff" stop-opacity="0.85"/>' +
        '<stop offset="82%" stop-color="#a9dbf7" stop-opacity="0.5"/>' +
        '<stop offset="100%" stop-color="#ffffff" stop-opacity="0.95"/>';
    defs.appendChild(grad);
    svg.appendChild(defs);

    const ropePath = document.createElementNS(NS, 'path');
    ropePath.setAttribute('fill', 'none');
    ropePath.setAttribute('stroke', 'url(#ropeGrad)');
    ropePath.setAttribute('stroke-width', '10');
    ropePath.setAttribute('stroke-linecap', 'round');
    svg.appendChild(ropePath);

    const ropeHighlight = document.createElementNS(NS, 'path');
    ropeHighlight.setAttribute('fill', 'none');
    ropeHighlight.setAttribute('stroke', '#ffffff');
    ropeHighlight.setAttribute('stroke-width', '2.5');
    ropeHighlight.setAttribute('stroke-linecap', 'round');
    ropeHighlight.setAttribute('opacity', '0.55');
    svg.appendChild(ropeHighlight);

    function sizeRig() {
        const r = rig.getBoundingClientRect();
        anchor.x = r.width * 0.62;
        anchor.y = 6;
        if (points.length === 0) {
            for (let i = 0; i < N_POINTS; i++) {
                const x = anchor.x, y = anchor.y + i * SEG_LEN;
                points.push({ x, y, ox: x, oy: y, pinned: i === 0 });
            }
        }
    }

    function stepPhysics() {
        for (let i = 1; i < points.length; i++) {
            const p = points[i];
            if (p.pinned) continue;
            const vx = (p.x - p.ox) * DAMPING;
            const vy = (p.y - p.oy) * DAMPING;
            p.ox = p.x; p.oy = p.y;
            p.x += vx;
            p.y += vy + GRAVITY;
        }
        points[0].x = anchor.x; points[0].y = anchor.y;

        for (let k = 0; k < ITER; k++) {
            for (let i = 0; i < points.length - 1; i++) {
                const a = points[i], b = points[i + 1];
                let dx = b.x - a.x, dy = b.y - a.y;
                let dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;
                const diff = (dist - SEG_LEN) / dist;
                const aPinned = a.pinned, bPinned = b.pinned;
                if (aPinned && bPinned) continue;
                if (aPinned) { b.x -= dx * diff; b.y -= dy * diff; }
                else if (bPinned) { a.x += dx * diff; a.y += dy * diff; }
                else { a.x += dx * diff * 0.5; a.y += dy * diff * 0.5; b.x -= dx * diff * 0.5; b.y -= dy * diff * 0.5; }
            }
        }
    }

    function render() {
        let d = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length; i++) d += ` L ${points[i].x} ${points[i].y}`;
        ropePath.setAttribute('d', d);
        ropeHighlight.setAttribute('d', d);

        const last = points[points.length - 1];
        const prev = points[points.length - 2];
        const ang = Math.atan2(last.y - prev.y, last.x - prev.x) * 180 / Math.PI + 90;
        card.style.transform = `translate(${last.x}px, ${last.y}px) rotate(${ang}deg)`;
    }

    function loop() {
        if (!dragging) stepPhysics();
        render();
        requestAnimationFrame(loop);
    }

    function localPos(e) {
        const r = rig.getBoundingClientRect();
        const cx = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
        const cy = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
        return { x: cx, y: cy };
    }

    card.addEventListener('pointerdown', (e) => {
        dragging = true;
        card.setPointerCapture(e.pointerId);
        document.getElementById('lanyard-hint').classList.remove('show');
    });
    card.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const pos = localPos(e);
        const last = points[points.length - 1];
        last.ox = last.x; last.oy = last.y;
        last.x = pos.x; last.y = pos.y;
    });
    function releaseDrag() { dragging = false; }
    card.addEventListener('pointerup', releaseDrag);
    card.addEventListener('pointercancel', releaseDrag);

    window.addEventListener('resize', () => {
        points = [];
        sizeRig();
    });

    sizeRig();
    loop();

    /* ---------------- photo modal logic ---------------- */
    const photoModal = document.getElementById('photo-modal');
    const modalImg = document.getElementById('modalImg');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBackdrop = document.getElementById('modalBackdrop');

    function openPhotoModal(src) {
        modalImg.src = src;
        photoModal.classList.add('active');
    }

    function closePhotoModal() {
        photoModal.classList.remove('active');
    }

    modalCloseBtn.addEventListener('click', closePhotoModal);
    modalBackdrop.addEventListener('click', closePhotoModal);

    // Tambahkan efek specular glow ke tombol Back di dalam modal
    modalCloseBtn.addEventListener('pointermove', (e) => {
        const r = modalCloseBtn.getBoundingClientRect();
        modalCloseBtn.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
        modalCloseBtn.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });

    /* ---------------- INSTANT BABY BLUE HEARTS ON CLICK ---------------- */
    const surpriseBtn = document.getElementById('surpriseBtn');
    const heartsArea = document.getElementById('heartsArea');

    const heartIcons = ['🩵', '💙', '✨', '🩵', '🤍'];

    function spawnHeart() {
        if (!heartsArea) return;

        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartIcons[Math.floor(Math.random() * heartIcons.length)];

        // Muncul bertebaran di seluruh lebar box
        const startLeft = Math.random() * 80 + 10; // Area 10% - 90%
        const startTop = Math.random() * 40 + 50;  // Area bagian bawah box

        // Arah gerak melayang ke atas di dalam box
        const tx = (Math.random() - 0.5) * 160 + 'px';
        const ty = -(Math.random() * 120 + 80) + 'px';
        const scale = (Math.random() * 0.8 + 0.7).toFixed(2);
        const rot = ((Math.random() - 0.5) * 60).toFixed(1) + 'deg';
        const fontSize = Math.floor(Math.random() * 14 + 20) + 'px';

        heart.style.left = startLeft + '%';
        heart.style.top = startTop + '%';
        heart.style.fontSize = fontSize;
        heart.style.setProperty('--tx', tx);
        heart.style.setProperty('--ty', ty);
        heart.style.setProperty('--scale', scale);
        heart.style.setProperty('--rot', rot);

        heartsArea.appendChild(heart);

        // Hapus elemen setelah animasi melayang selesai
        setTimeout(() => heart.remove(), 3000);
    }

    if (surpriseBtn) {
        surpriseBtn.addEventListener('click', () => {
            // Semburan 20 hati baby blue seketika di dalam box
            for (let i = 0; i < 20; i++) {
                setTimeout(spawnHeart, i * 35);
            }
        });
    }

})();
