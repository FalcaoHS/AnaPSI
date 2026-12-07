const mediaBase = import.meta.env.BASE_URL.replace(/\/$/, "") + "/instante/";
const lines = [
  "Esteja aqui.",
  "Não existe pressa neste momento.",
  "Você pode simplesmente observar.",
  "Respeite o seu próprio ritmo.",
];

export function enterInstant(
  dialog: HTMLDialogElement,
  trigger: HTMLButtonElement,
) {
  const events = new AbortController();
  const listen = { signal: events.signal };
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const position = { x: scrollX, y: scrollY };
  const root = document.documentElement;
  const oldOverflow = root.style.overflow;
  const canvas = dialog.querySelector("canvas")!;
  const ctx = canvas.getContext("2d", { alpha: false });
  const texture = new Image();
  const sound = dialog.querySelector<HTMLButtonElement>("[data-sound]")!;
  const motion = dialog.querySelector<HTMLButtonElement>("[data-motion]")!;
  const phrase = dialog.querySelector<HTMLElement>("[data-phrase]")!;
  const status = dialog.querySelector<HTMLElement>("[role=status]")!;
  let audio: HTMLAudioElement | undefined, fade: Animation | undefined;
  let moving = !reduced.matches,
    closing = false,
    frame = 0,
    last = 0,
    elapsed = 0,
    phraseTime = 0,
    index = 0;
  root.style.overflow = "hidden";
  dialog.classList.remove("leaving");
  dialog.showModal();
  dialog.querySelector<HTMLElement>("h2")!.focus({ preventScroll: true });
  phrase.textContent = lines[0];
  sound.textContent = "Ativar som";
  status.textContent = "";
  texture.decoding = "async";
  function draw() {
    if (!ctx) return;
    const w = canvas.width,
      h = canvas.height;
    ctx.fillStyle = "#253321";
    ctx.fillRect(0, 0, w, h);
    if (!texture.complete || !texture.naturalWidth) return;
    const iw = texture.naturalWidth,
      ih = texture.naturalHeight;
    const scale = Math.max(w / iw, h / ih) * 1.1;
    const dw = iw * scale,
      dh = ih * scale,
      left = (w - dw) * 0.54,
      top = (h - dh) * 0.5;
    const t = elapsed / 1000;
    // Adjacent strips follow two independent currents. Shared edges keep the cloth continuous.
    const edge = (u: number) =>
      top +
      u * dh +
      Math.sin(u * 5.8 + t * 0.17) * dh * 0.021 +
      Math.sin(u * 9.7 - t * 0.11) * dh * 0.008;
    let y = edge(0);
    for (let i = 0; i < 76; i++) {
      const u = i / 76,
        next = edge((i + 1) / 76);
      const drift =
        dw *
        (0.012 * Math.sin(t * 0.21 + u * 5.4) +
          0.007 * Math.sin(u * 9 - t * 0.13));
      ctx.drawImage(
        texture,
        0,
        u * ih,
        iw,
        ih / 76,
        left + drift,
        y,
        dw,
        next - y + 1,
      );
      y = next;
    }
  }
  function resize() {
    canvas.width = Math.max(1, Math.min(1440, Math.round(dialog.clientWidth)));
    canvas.height = Math.max(
      1,
      Math.round((canvas.width * dialog.clientHeight) / dialog.clientWidth),
    );
    draw();
  }
  function nextLine() {
    index = (index + 1) % lines.length;
    phraseTime = 0;
    phrase.textContent = lines[index];
    fade?.cancel();
    if (moving && !reduced.matches)
      fade = phrase.animate(
        [
          { opacity: 0, transform: "translateY(4px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 1100, easing: "ease-out" },
      );
  }
  function tick(now: number) {
    frame = 0;
    if (!moving || closing || document.hidden) return;
    if (!last) last = now;
    if (now - last >= 48) {
      const dt = Math.min(now - last, 150);
      last = now;
      elapsed += dt;
      phraseTime += dt;
      draw();
      if (phraseTime >= 12500) nextLine();
    }
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    motion.textContent = moving ? "Pausar movimento" : "Retomar movimento";
    if (moving && !document.hidden && !closing)
      frame = requestAnimationFrame(tick);
    else fade?.cancel();
  }
  function silence() {
    if (audio) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio = undefined;
    }
    sound.textContent = "Ativar som";
  }
  async function toggleSound() {
    if (audio) {
      silence();
      return;
    }
    const track = new Audio(mediaBase + "folhagem.mp3");
    audio = track;
    track.loop = true;
    track.volume = 0.42;
    try {
      await track.play();
      if (audio === track) sound.textContent = "Silenciar som";
    } catch {
      if (audio === track) {
        silence();
        status.textContent = "Som indisponível neste navegador.";
      }
    }
  }
  function finish() {
    events.abort();
    observer.disconnect();
    texture.onload = null;
    texture.removeAttribute("src");
    canvas.width = canvas.height = 1;
    dialog.close();
    dialog.classList.remove("leaving");
    root.style.overflow = oldOverflow;
    trigger.focus({ preventScroll: true });
    window.scrollTo({ left: position.x, top: position.y, behavior: "instant" });
  }
  function leave() {
    if (closing) return;
    closing = true;
    silence();
    cancelAnimationFrame(frame);
    fade?.cancel();
    dialog.classList.add("leaving");
    if (reduced.matches) finish();
    else window.setTimeout(finish, 380);
  }
  const observer = new ResizeObserver(resize);
  observer.observe(dialog);
  resize();
  texture.onload = () => {
    if (!closing) draw();
  };
  texture.src =
    mediaBase + (innerWidth < 800 ? "luz-840.webp" : "luz-1500.webp");
  sound.addEventListener(
    "click",
    () => {
      if (!closing) void toggleSound();
    },
    listen,
  );
  motion.addEventListener(
    "click",
    () => {
      moving = !moving;
      refresh();
    },
    listen,
  );
  dialog
    .querySelector("[data-next]")!
    .addEventListener("click", nextLine, listen);
  for (const control of dialog.querySelectorAll("[data-back],[data-end]"))
    control.addEventListener("click", leave, listen);
  dialog.addEventListener(
    "cancel",
    (e) => {
      e.preventDefault();
      leave();
    },
    listen,
  );
  reduced.addEventListener(
    "change",
    () => {
      if (reduced.matches) {
        moving = false;
        refresh();
      }
    },
    listen,
  );
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.hidden) silence();
      refresh();
    },
    listen,
  );
  window.addEventListener(
    "pagehide",
    () => {
      if (!closing) {
        closing = true;
        silence();
        cancelAnimationFrame(frame);
        fade?.cancel();
        finish();
      }
    },
    listen,
  );
  refresh();
}
