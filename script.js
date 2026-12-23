{
  const $ = (s, el = document) => el.querySelector(s);
  const make = (tag, props = {}, ...kids) => {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...kids);
    return el;
  };
  const rupees = n => "₹" + n.toLocaleString("en-IN");
  const link = (text, href, cls = "btn") =>
    make("a", { textContent: text, href, className: cls, target: "_blank", rel: "noopener noreferrer" });
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Sidebar: every page ---------- */
  const menu = $(".menu"), shade = $(".shade");
  if (menu && shade) {
    const setMenu = open => {
      document.body.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", open);
      menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    menu.addEventListener("click", () => setMenu(!document.body.classList.contains("open")));
    shade.addEventListener("click", () => setMenu(false));
    addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
    addEventListener("pageshow", () => setMenu(false));
  }

  /* ---------- Story: home page ---------- */
  const story = $(".story");
  if (story) {
    const screen = $(".screen", story), shown = {};
    for (const pose of story.querySelectorAll(".pose")) shown[pose.dataset.pose] = pose;
    // A clip named in data.js replaces the drawing for that chapter.
    for (const [name, src] of Object.entries(SITE.clips)) {
      if (!src || !shown[name]) continue;
      const clip = make("video", { src, poster: src.replace(/\.\w+$/, ".jpg"), muted: true, loop: true, playsInline: true, preload: name === "hello" ? "auto" : "none" });
      clip.setAttribute("aria-label", shown[name].getAttribute("aria-label"));
      const drawing = shown[name];
      clip.addEventListener("error", () => {          // missing file: keep the drawing
        clip.remove(); shown[name] = drawing;
        if (story.dataset.now === name) drawing.classList.add("on");
      });
      drawing.classList.remove("on");
      screen.append(clip); shown[name] = clip;
    }
    const scene = name => {
      story.dataset.now = name;
      for (const [key, el] of Object.entries(shown)) {
        el.classList.toggle("on", key === name);
        el.setAttribute("aria-hidden", key !== name);
        if (el.play) key === name && !calm.matches ? el.play().catch(() => {}) : el.pause();
      }
    };
    scene("hello");
    const seen = new IntersectionObserver(list => {
      for (const e of list) if (e.isIntersecting) scene(e.target.dataset.scene);
    }, { rootMargin: "-65% 0px -34% 0px" });
    for (const c of story.querySelectorAll(".chapter")) seen.observe(c);
  }

  /* ---------- Desk: wishlist page ---------- */
  const caption = $("#desk-caption");
  if (caption) {
    const idle = caption.textContent;
    for (const el of document.querySelectorAll(".wish")) {
      const item = SITE.wishlist.find(i => i.id === el.dataset.id);
      if (!item) { el.remove(); continue; }          // removed from data.js
      el.classList.toggle("got", item.got);
      el.setAttribute("aria-label", `${item.name}, ${item.got ? "got it" : rupees(item.price)}`);
      const show = () => caption.replaceChildren(
        make("b", { textContent: item.name }), item.got ? ", got it!" : `, ${rupees(item.price)}`);
      const hide = () => { caption.textContent = idle; };
      el.addEventListener("pointerenter", show);
      el.addEventListener("focus", show);
      el.addEventListener("pointerleave", hide);
      el.addEventListener("blur", hide);
    }
  }

  // Things Rium already owns pop onto the desk when it scrolls into view.
  const deskArt = $(".desk svg");
  if (deskArt) new IntersectionObserver((es, o) => {
    if (es[0].isIntersecting) { deskArt.classList.add("in"); o.disconnect(); }
  }, { threshold: .4 }).observe(deskArt);

  /* ---------- Carousel: wishlist page ----------
     There are no cloned cards. Each card's place is worked out from one
     number, "pos", and wraps round, so there is no reset to notice. */
  const track = $(".track");
  if (track && SITE.wishlist.length) {
    const items = SITE.wishlist, n = items.length, AUTO = 4500;
    const cards = items.map(item => {
      const card = make("article", { className: "card" },
        make("img", { src: `images/${item.id}.jpg`, alt: "", draggable: false }),
        make("h3", { textContent: item.name }),
        ...(item.got ? [] : [make("p", { className: "price", textContent: rupees(item.price) })]));
      if (item.got) { card.classList.add("owned"); card.append(make("p", { className: "thanks", textContent: "Got it!" })); }
      else {
        const row = make("div", { className: "btns" });
        if (item.amazon) row.append(link("Amazon", item.amazon));
        if (item.flipkart) row.append(link("Flipkart", item.flipkart));
        if (item.other) row.append(link(item.other.name, item.other.url));
        card.append(row);
      }
      track.append(card);
      return card;
    });

    const count = $("#count");
    const wrap = v => ((v % n) + n) % n;
    let pos = Math.max(0, items.findIndex(i => "#" + i.id === location.hash));
    let target = pos, running = false, last = 0, step = 330, timer, held = null, over = false;

    const draw = () => {
      const active = wrap(Math.round(pos));
      cards.forEach((card, i) => {
        let d = wrap(i - pos);
        if (d > n / 2) d -= n;
        const near = Math.min(Math.abs(d), 1);
        card.style.transform = `translateX(${d * step}px) scale(${1 - near * .15})`;
        card.style.opacity = 1 - near * .5;
        card.style.visibility = Math.abs(d) * step < innerWidth / 2 + step ? "visible" : "hidden";
        for (const a of card.querySelectorAll("a")) a.tabIndex = i === active ? 0 : -1;
        card.setAttribute("aria-hidden", i !== active);
      });
      count.textContent = `${active + 1} of ${n}`;
    };
    const frame = now => {
      const dt = Math.min(now - last, 50); last = now;
      pos += (target - pos) * (1 - Math.exp(-dt / 110));
      if (Math.abs(target - pos) < .001) { pos = target = wrap(target); running = false; }
      draw();
      if (running) requestAnimationFrame(frame);
    };
    const go = to => {
      target = to;
      if (calm.matches) { pos = target = wrap(to); draw(); return; }
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    };
    const play = () => {
      clearInterval(timer);
      if (calm.matches || held || over || document.hidden) return;
      timer = setInterval(() => go(Math.round(target) + 1), AUTO);
    };
    const move = by => { go(Math.round(target) + by); play(); };

    $("#prev").addEventListener("click", () => move(-1));
    $("#next").addEventListener("click", () => move(1));
    const box = $(".carousel");
    box.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
    });

    // One set of pointer events covers mouse, touch and pen.
    let dragged = false;
    track.addEventListener("pointerdown", e => {
      if (e.button || held) return;
      running = false; dragged = false;
      held = { id: e.pointerId, x: e.clientX, pos, lastX: e.clientX, t: e.timeStamp, v: 0 };
      clearInterval(timer);
    });
    addEventListener("pointermove", e => {
      if (!held || e.pointerId !== held.id) return;
      const dx = e.clientX - held.x;
      if (!dragged && Math.abs(dx) < 6) return;
      if (!dragged) { dragged = true; track.classList.add("held"); }
      const dt = Math.max(e.timeStamp - held.t, 1);
      held.v = .7 * (e.clientX - held.lastX) / dt + .3 * held.v;
      held.lastX = e.clientX; held.t = e.timeStamp;
      pos = target = held.pos - dx / step;
      draw();
    });
    const release = e => {
      if (!held || e.pointerId !== held.id) return;
      const moved = held.pos - pos, start = held.pos;
      const flick = e.timeStamp - held.t < 80 ? held.v : 0;
      held = null; track.classList.remove("held");
      if (dragged) {
        let to = Math.round(pos);
        // A short swipe or a flick still moves one card.
        if (to === Math.round(start) && (Math.abs(moved) * step > 60 || Math.abs(flick) > .35))
          to -= Math.sign(moved || flick);
        go(to);
      } else go(Math.round(target));
      play();
    };
    addEventListener("pointerup", release);
    addEventListener("pointercancel", release);

    track.addEventListener("click", e => {
      const i = cards.indexOf(e.target.closest(".card"));
      if (dragged) { e.preventDefault(); dragged = false; return; }   // a drag is not a click
      if (i < 0 || i === wrap(Math.round(target))) return;
      e.preventDefault();                                             // side card: bring it to the middle
      let d = wrap(i - target); if (d > n / 2) d -= n;
      go(target + d); play();
    }, true);

    box.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { over = true; play(); } });
    box.addEventListener("pointerleave", () => { over = false; play(); });
    box.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) { over = true; play(); } });
    box.addEventListener("focusout", () => { over = false; play(); });
    document.addEventListener("visibilitychange", play);
    const size = () => { step = cards[0].offsetWidth + (innerWidth < 600 ? 4 : 30); draw(); };
    addEventListener("resize", size);
    size(); play();
    // Picking something on the desk brings its card to the middle.
    for (const el of document.querySelectorAll(".wish")) el.addEventListener("click", e => {
      e.preventDefault();
      const i = items.findIndex(x => x.id === el.dataset.id);
      let d = wrap(i - target); if (d > n / 2) d -= n;
      go(Math.round(target + d)); play();
      box.scrollIntoView({ block: "center" });
    });
  }

  /* ---------- Support button: wishlist page ---------- */
  const support = $("#support");
  if (support && SITE.supportUrl) {
    $("a", support).href = SITE.supportUrl;
    support.hidden = false;
  }

  /* ---------- YouTube page ---------- */
  const channels = $("#channels");
  if (channels) for (const c of SITE.channels) {
    channels.append(make("article", { className: "channel" },
      make("div", {}, make("h3", { textContent: c.name }), make("p", { textContent: c.about })),
      c.url ? link("Visit channel", c.url) : make("p", { textContent: "Link coming soon" })));
  }
  const videos = $("#videos");
  if (videos) {
    const idOf = url => (url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|live\/)([\w-]{11})/) || [])[1];
    const list = SITE.videos.filter(v => idOf(v.url));
    if (!list.length) videos.replaceWith(make("p", { className: "empty", textContent: "New videos will show up here." }));
    for (const v of list) {
      const id = idOf(v.url), frame = make("div", { className: "frame" });
      const button = make("button", { type: "button" });
      button.setAttribute("aria-label", "Play " + v.title);
      button.innerHTML = '<svg width="64" height="64" viewBox="0 0 64 64"><circle cx="32" cy="32" r="32" fill="#ff7a7a"/><path d="M25 19l22 13-22 13z" fill="#14142a"/></svg>';
      button.addEventListener("click", () => {
        const player = make("iframe", {
          src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`, title: v.title,
          allow: "autoplay; encrypted-media; picture-in-picture; fullscreen", allowFullscreen: true,
          referrerPolicy: "strict-origin-when-cross-origin",
        });
        frame.replaceChildren(player);
      });
      frame.append(make("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", loading: "lazy" }), button);
      videos.append(make("article", {}, frame, make("h3", { textContent: v.title }),
        link("Watch on YouTube", v.url, "")));
    }
  }

  /* ---------- Clips on other pages: play only while on screen ---------- */
  const clips = document.querySelectorAll("video.clip");
  if (clips.length && !calm.matches) {
    const watch = new IntersectionObserver(list => {
      for (const e of list) e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause();
    }, { threshold: .2 });
    for (const c of clips) watch.observe(c);
  }

  /* ---------- YouTube page extras ---------- */
  const main = $("#main-channel");
  if (main) main.href = (SITE.channels.find(c => c.url) || {}).url || "https://www.youtube.com/";
  const playing = $("#playing");
  if (playing) playing.append(...SITE.playing.map(t => make("li", { textContent: t })));
  const poke = $("#poke");
  if (poke && SITE.says.length) {
    let turn = 0;
    poke.addEventListener("click", () => {
      const says = $("#says");
      says.textContent = SITE.says[turn++ % SITE.says.length];
      if (!calm.matches) for (const el of [says, $("video", poke)])
        el.animate([{ transform: "scale(1)" }, { transform: "scale(1.05) rotate(-1.5deg)" }, { transform: "scale(1)" }], { duration: 320, easing: "ease-out" });
    });
  }

  /* ---------- Novel page ---------- */
  const doom = $("#doom");
  if (doom) {
    const N = SITE.novel, para = t => make("p", { textContent: t });
    $("#read").append(N.readUrl ? link("Start reading", N.readUrl)
      : make("p", { className: "soon", textContent: N.status }));
    $("#premise-title").textContent = N.premiseTitle;
    $("#cast-title").textContent = N.castTitle;
    $("#rules-title").textContent = N.rulesTitle;
    $("#premise").append(...N.premise.map(para));
    $("#rules").append(...N.rules.map(t => make("li", { textContent: t })));
    $("#last-word").textContent = N.lastWord;

    const icons = {
      cleavers: '<g transform="rotate(-20 60 70)"><path d="M34 24h28q5 0 5 7v44H34Z" fill="#c9c6d6"/><path d="M34 50q12-4 17 13t-8 12h-9ZM56 24h6q5 0 5 7v10q-12-4-11-17Z" fill="#a5603a"/><path d="M36 75h11v36H36Z" fill="#3a2a22"/></g><g transform="matrix(-1 0 0 1 150 0) rotate(-20 60 70)"><path d="M34 24h28q5 0 5 7v44H34Z" fill="#dedbe8"/><path d="M34 50q12-4 17 13t-8 12h-9Z" fill="#a5603a"/><path d="M36 75h11v36H36Z" fill="#3a2a22"/></g>',
      notebook: '<path d="M34 26h70v88H34Z" fill="#e9dcc6"/><path d="M34 26h12v88H34Z" fill="#8f2b33"/><path d="M56 46h36M56 60h36M56 74h22" stroke="#6b4a3c" stroke-width="4" stroke-linecap="round"/><path d="M70 92l14 10 18-26" fill="none" stroke="#e8a83a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
      coin: '<circle cx="92" cy="52" r="26" fill="#7a5a24" opacity=".55"/><circle cx="66" cy="78" r="34" fill="#e8b64a"/><circle cx="66" cy="78" r="26" fill="none" stroke="#a5742a" stroke-width="4"/><path d="M66 60l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1Z" fill="#a5742a"/>',
      blade: '<g transform="rotate(30 70 70)"><path d="M46 -4h46q8 0 8 9v70q-22 14-54 6Z" fill="#c9c6d6"/><path d="M46 -4h10v86l-10-1Z" fill="#8f8ca6"/><path d="M100 20l-8 6 8 6v12l-8 6 8 6" fill="#4d1f20"/><path d="M48 81h15v56H48Z" fill="#6f452c"/><path d="M48 92h15M48 104h15M48 116h15" stroke="#3a2a22" stroke-width="3"/></g>',
      feather: '<path d="M106 18C62 20 34 52 36 96c34 4 68-24 70-78Z" fill="#f2b3c6"/><path d="M106 18C84 50 56 78 24 124" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M62 92l-20-6M78 74l-24-8M91 54l-20-8M56 98l6 0M74 80l16 2M88 60l14 0" stroke="#d98aa4" stroke-width="4" stroke-linecap="round"/>',
      juice: '<path d="M44 46h54v74H44Z" fill="#f0923a"/><path d="M44 46l8-14h38l8 14Z" fill="#f7b46a"/><path d="M78 32V14h18" fill="none" stroke="#f4ead9" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="71" cy="84" r="20" fill="#ffd27a"/><path d="M71 66v36M53 84h36M58 71l26 26M84 71l-26 26" stroke="#f0923a" stroke-width="3"/>',
      crystal: '<path d="M70 16l20 26-10 74H60L50 42Z" fill="#8fe0ea"/><path d="M70 16l20 26-20 10Z" fill="#d6f8fb"/><path d="M70 52v64H60L50 42Z" fill="#5fbccb"/><path d="M34 60l12 16-4 40H28l-6-38Z" fill="#6cc7d6"/><path d="M106 66l12 14-6 36H98l-6-32Z" fill="#a8ecf2"/>',
      goggles: '<path d="M10 62q60-34 120 0" fill="none" stroke="#6f452c" stroke-width="13" stroke-linecap="round"/><circle cx="44" cy="76" r="27" fill="#c08f3e"/><circle cx="96" cy="76" r="27" fill="#c08f3e"/><circle cx="44" cy="76" r="18" fill="#4f9a78"/><circle cx="96" cy="76" r="18" fill="#4f9a78"/><path d="M34 72q4-9 13-9M86 72q4-9 13-9" fill="none" stroke="#d8f5e4" stroke-width="5" stroke-linecap="round"/>',
      whistle: '<path d="M22 56h84v20H86a27 27 0 1 1-50-2H22Z" fill="#c9c6d6"/><circle cx="60" cy="86" r="12" fill="#4d1f20"/><path d="M106 56V42h-14v14" fill="#8f8ca6"/><path d="M99 42C108 14 60 8 26 24" fill="none" stroke="#e8563a" stroke-width="6" stroke-linecap="round"/>',
      egg: '<path d="M70 26c22 0 34 34 34 54a34 32 0 0 1-68 0c0-20 12-54 34-54Z" fill="#f4ead9"/><path d="M58 40c-8 8-13 22-13 34" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M18 104q13-12 26 0t26 0 26 0 26 0" fill="none" stroke="#6da6d8" stroke-width="6" stroke-linecap="round"/>',
      map: '<path d="M20 38l32-10 36 12 32-10v72l-32 10-36-12-32 10Z" fill="#dcc59c"/><path d="M52 28v72M88 40v72" stroke="#a8875a" stroke-width="3"/><path d="M28 84q12-12 22-2t20-8" fill="none" stroke="#8f2b33" stroke-width="4" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M96 58q6-12 12 0t8 2M94 72q8-8 14 0" fill="none" stroke="#3a2a22" stroke-width="4" stroke-linecap="round"/>',
      sword: '<g transform="rotate(24 70 70)"><path d="M66 -8l5-12 5 12v112H66Z" fill="#f3f1fa"/><path d="M71 -20l5 12v112h-5Z" fill="#a9a6bd"/><path d="M52 104h38v6H52Z" fill="#3a3040"/><path d="M67 110h8v26h-8Z" fill="#3a3040"/></g><path d="M20 120q24-22 48-6t52-12" fill="none" stroke="#000" stroke-width="12" opacity=".35" stroke-linecap="round"/>',
    };
    // Character select: every portrait and text is stacked in place, and picking one shows it.
    const pick = $("#select"), faces = $("#faces"), arts = $("#portraits"), infos = $("#infos");
    const cast = N.cast.map((c, i) => {
      const emblem = () => {
        const s = make("span", { className: "emblem" });
        s.innerHTML = `<svg viewBox="0 0 140 140" aria-hidden="true">${icons[c.icon] || icons.map}</svg>`;
        return s;
      };
      const picture = (src, lazy) => {                                    // missing picture: show the emblem
        if (!c.art) return emblem();
        const img = make("img", { alt: "", draggable: false, loading: lazy ? "lazy" : "eager" });
        img.addEventListener("error", () => img.replaceWith(emblem()));
        img.src = src;
        return img;
      };
      const art = make("div", { className: "portrait" }, picture(c.art, true));
      const info = make("div", { className: "info" }, make("h3", { textContent: c.name }),
        make("p", { className: "role", textContent: c.role }), para(c.text), ...(c.quote ? [make("q", { textContent: c.quote })] : []));
      const face = make("button", { type: "button", className: "face" }, picture(c.art.replace(/\.(\w+)$/, "-small.$1"), true));
      face.setAttribute("aria-label", c.name.startsWith("?") ? "Unknown character" : c.name);
      face.style.setProperty("--c", c.color);
      face.addEventListener("click", () => choose(i));
      arts.append(art); infos.append(info); faces.append(face);
      return { c, art, info, face };
    });
    let at = -1;
    const choose = (i, focus) => {
      i = (i + cast.length) % cast.length;
      if (i === at) return;
      pick.style.setProperty("--from", i > at ? "50px" : "-50px");
      at = i;
      pick.style.setProperty("--c", cast[i].c.color);
      cast.forEach((x, k) => {
        x.art.classList.toggle("show", k === i); x.info.classList.toggle("show", k === i);
        x.info.setAttribute("aria-hidden", k !== i); x.face.setAttribute("aria-pressed", k === i);
      });
      if (focus) cast[i].face.focus({ preventScroll: true });
    };
    choose(0);
    $("#pick-prev").addEventListener("click", () => choose(at - 1));
    $("#pick-next").addEventListener("click", () => choose(at + 1));
    faces.addEventListener("keydown", e => {
      const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      if (d) { e.preventDefault(); choose(at + d, true); }
    });
    // Swipe anywhere on the picture or the text.
    const stage = $("#pick-stage");
    let sx = null, sy = 0;
    stage.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; });
    addEventListener("pointercancel", () => { sx = null; });
    addEventListener("pointerup", e => {
      if (sx === null) return;
      const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) choose(at + (dx < 0 ? 1 : -1));
    });
    for (const l of N.lore) {
      const item = make("details", {}, make("summary", { textContent: l.title }), para(l.text));
      $("#lore").append(item);
    }
    // A lantern glow follows the pointer.
    doom.addEventListener("pointermove", e => {
      const r = doom.getBoundingClientRect();
      doom.style.setProperty("--x", e.clientX - r.left + "px");
      doom.style.setProperty("--y", e.clientY - r.top + "px");
    });
  }

  /* ---------- Quiz ---------- */
  const quiz = $("#quiz");
  if (quiz) {
    const Q = SITE.quiz, who = key => SITE.novel.cast.find(c => c.art === `cards/${key}.jpg`);
    const glow = c => quiz.style.setProperty("--c", c);
    const friend = document.body.dataset.result;                 // the page a shared result opens on
    let points, last, heading;

    const show = (...kids) => {
      const step = make("div", { className: "quiz-step" }, ...kids);
      quiz.replaceChildren(make("div", { className: "glow" }), step);
      heading = $("h1, h2", step);
      return step;
    };
    const settle = () => {                                       // move focus and the view to the new step
      heading.tabIndex = -1; heading.focus({ preventScroll: true });
      if (quiz.getBoundingClientRect().top < 0) quiz.scrollIntoView();
    };
    const button = (text, act, cls = "btn") => {
      const b = make("button", { type: "button", className: cls, textContent: text });
      b.addEventListener("click", act);
      return b;
    };
    const ask = i => {
      const { ask: text, answers } = Q.questions[i];
      glow("#e8763a");
      show(make("p", { className: "hint", textContent: `Question ${i + 1} of ${Q.questions.length}` }),
        make("h2", { textContent: text }),
        make("div", { className: "answers" }, ...answers.map(([label, first, second]) => button(label, () => {
          points[first] = (points[first] || 0) + 3; points[second] = (points[second] || 0) + 1;
          last.unshift(first);
          if (i + 1 < Q.questions.length) { ask(i + 1); settle(); } else finish();
        }, "answer"))));
    };
    const start = () => { points = {}; last = []; ask(0); settle(); };
    const finish = () => {
      const top = Math.max(...Object.values(points));
      result(last.find(k => points[k] === top), false); settle();   // a tie goes to the latest answer
    };
    const result = (key, shared) => {
      const c = who(key);
      glow(c.color);
      const img = make("img", { src: c.art, alt: "" });
      const note = make("p", { className: "hint" });
      note.setAttribute("aria-live", "polite");
      const url = new URL(`you-${key}.html`, location.href).href;
      const share = async () => {
        const text = `I got ${c.name}. Which character are you?`;
        try {
          if (navigator.share && matchMedia("(pointer: coarse)").matches) { await navigator.share({ title: document.title, text, url }); return; }
          await navigator.clipboard.writeText(`${text} ${url}`);
          note.textContent = "Copied. Paste it anywhere.";
        } catch (e) { if (e.name !== "AbortError") note.textContent = url; }
      };
      const step = show(img, make("div", { className: "quiz-text" },
        make("p", { className: "hint", textContent: shared ? "Someone sent you this. They got" : "You are" }),
        make(shared ? "h1" : "h2", { textContent: c.name }),
        make("p", { className: "role", textContent: c.role }),
        make("p", { textContent: Q.results[key] }),
        make("div", { className: "btns" }, ...(shared
          ? [make("a", { className: "btn", href: "quiz.html", textContent: "Which one are you?" })]
          : [button("Share your result", share), button("Take it again", start, "btn quiet")]),
          make("a", { className: "btn quiet", href: "novel.html#select", textContent: "Meet everyone" })),
        note));
      step.classList.add("quiz-result");
    };
    if (friend) result(friend, true);
    else $("#quiz-go").addEventListener("click", start);
  }

  /* ---------- Game page: the tiny nap ---------- */
  const field = $("#nap-field");
  if (field) {
    const kinds = [
      ["Alarm clock", '<circle cx="30" cy="33" r="19" fill="#fff" stroke="#ef8fa6" stroke-width="6"/><path d="M30 23v11l7 4" stroke="#5b4672" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M13 12l-6 6M47 12l6 6" stroke="#ef8fa6" stroke-width="7" stroke-linecap="round"/>'],
      ["Phone", '<rect x="17" y="5" width="27" height="50" rx="6" fill="#5b4672"/><rect x="21" y="11" width="19" height="35" rx="2" fill="#a9d9ee"/><path d="M8 20q-4 10 0 20M53 20q4 10 0 20" stroke="#5b4672" stroke-width="4" stroke-linecap="round" fill="none"/>'],
      ["Sunbeam", '<path d="M30 2l6 13 13-6-5 13 14 5-13 6 6 13-14-4-3 15-8-13-12 9 1-14-14 0 9-11-11-9 14-2-1-14 12 8Z" fill="#ffc55c"/><circle cx="24" cy="29" r="2.5" fill="#8a5a3c"/><circle cx="37" cy="29" r="2.5" fill="#8a5a3c"/><path d="M25 38q5-4 11 0" stroke="#8a5a3c" stroke-width="3" fill="none" stroke-linecap="round"/>'],
    ];
    const panel = $("#nap-panel"), score = $("#nap-score"), sleeper = $(".sleeper", field);
    let things = [], on = false, last = 0, next = 0, start = 0, kept = 0;
    const clear = () => { for (const t of things) t.el.remove(); things = []; };
    const stop = () => {
      on = false; clear(); panel.hidden = false; score.hidden = true; field.classList.remove("on");
      let best = kept;
      try { best = Math.max(kept, +localStorage.getItem("nap-best") || 0); localStorage.setItem("nap-best", best); } catch {}
      $("#nap-text").textContent = `Awake. You stopped ${kept} ${kept === 1 ? "thing" : "things"}. Best nap: ${best}.`;
      $("#nap-go").textContent = "Back to sleep";
    };
    const spawn = () => {
      const [name, art] = kinds[Math.floor(Math.random() * kinds.length)];
      const el = make("button", { type: "button", className: "thing" });
      el.setAttribute("aria-label", name);
      el.innerHTML = `<svg viewBox="0 0 60 60" aria-hidden="true">${art}</svg>`;
      const w = field.clientWidth, h = field.clientHeight, side = Math.random();
      const t = { el, x: side < .5 ? Math.random() * w : side < .75 ? -30 : w + 30, y: side < .5 ? -30 : Math.random() * h * .5 };
      el.addEventListener("pointerdown", e => { e.preventDefault(); hit(t); });
      el.addEventListener("click", () => hit(t));          // keyboard
      field.append(el); things.push(t);
    };
    const hit = t => {
      if (!on || !things.includes(t)) return;
      things = things.filter(x => x !== t); kept++;
      score.textContent = `${kept} stopped`;
      if (calm.matches) t.el.remove();
      else { t.el.classList.add("pop"); setTimeout(() => t.el.remove(), 220); }
    };
    const tick = now => {
      if (!on) return;
      const dt = Math.min(now - last, 50) / 1000; last = now;
      const age = (now - start) / 1000, w = field.clientWidth, h = field.clientHeight, cx = w * .5, cy = h * .72;
      if (now > next) { spawn(); next = now + Math.max(420, 1500 - age * 28); }
      const speed = Math.min(w, 700) * (.16 + age * .0035);
      for (const t of things) {
        const dx = cx - t.x, dy = cy - t.y, d = Math.hypot(dx, dy);
        if (d < 62) { stop(); return; }
        t.x += dx / d * speed * dt; t.y += dy / d * speed * dt;
        t.el.style.transform = `translate(${t.x - 32}px, ${t.y - 32}px)`;
      }
      requestAnimationFrame(tick);
    };
    $("#nap-go").addEventListener("click", () => {
      clear(); on = true; kept = 0; panel.hidden = true; score.hidden = false; score.textContent = "0 stopped"; field.classList.add("on");
      start = last = performance.now(); next = start + 400; requestAnimationFrame(tick);
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden && on) stop(); });
  }

  /* ---------- Achievements: portfolio page ---------- */
  const wins = $("#wins");
  if (wins && SITE.achievements.length) {
    $("ul", wins).append(...SITE.achievements.map(t => make("li", { textContent: t })));
    wins.hidden = false;
  }
}
