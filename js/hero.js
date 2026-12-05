/* Piano: scrolling plays a melody (Beethoven's Ode to Joy, public domain).
   Each note presses its key and appears on the staff. */
(() => {
  const keysEl = document.querySelector("[data-keys]");
  const notesEl = document.querySelector("[data-staff] .staff__notes");
  if (!keysEl || !notesEl) return;
  const names = ["C", "D", "E", "F", "G", "A", "B"];
  const blackAfter = [true, true, false, true, true, true, false];
  const count = innerWidth < 760 ? 10 : 15;
  const keys = [];
  for (let i = 0; i < count; i++) {
    const k = document.createElement("div");
    k.className = "key";
    k.innerHTML = `<b>${names[i % 7]}</b>` + (blackAfter[i % 7] && i < count - 1 ? "<i></i>" : "");
    keysEl.appendChild(k); keys.push(k);
  }
  const melody = [2, 2, 3, 4, 4, 3, 2, 1, 0, 0, 1, 2, 2, 1, 1];
  const NS = "http://www.w3.org/2000/svg";
  const notes = melody.map((m, i) => {
    const g = document.createElementNS(NS, "g");
    const x = 70 + i * 60, y = 130 - m * 10;
    g.setAttribute("class", "note is-off");
    g.innerHTML = `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" transform="rotate(-20 ${x} ${y})"/><line x1="${x + 10}" y1="${y - 2}" x2="${x + 10}" y2="${y - 52}"/>` +
      (m === 0 ? `<line x1="${x - 18}" y1="130" x2="${x + 18}" y2="130"/>` : "");
    notesEl.appendChild(g);
    return g;
  });
  let last = -2;
  const show = (n) => {
    if (n === last) return;
    last = n;
    notes.forEach((g, i) => { g.classList.toggle("is-off", i > n); g.classList.toggle("is-now", i === n); });
    keys.forEach((k) => k.classList.remove("is-down"));
    if (n >= 0 && n < melody.length) keys[melody[n]].classList.add("is-down");
  };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { show(melody.length); return; }
  window.HERO = {
    update(p) {
      const x = (p - 0.04) / 0.86;
      show(x <= 0 ? -1 : Math.min(melody.length, Math.floor(x * melody.length)));
    },
  };
})();
