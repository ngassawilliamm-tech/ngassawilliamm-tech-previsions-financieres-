// Père Noël qui tombe du ciel, atterrit sur les boutons du menu, puis se balade sur la page
// en sautant d'un élément à l'autre, avec ses cadeaux dans les mains.
// Site sur ordinateur uniquement, pendant les fêtes. Les éléments où il peut se poser portent
// l'attribut data-perch (dataSet={{ perch: "…" }}) ; les boutons du menu passent en premier.
// Calcul direct sur la page (requestAnimationFrame) : position fixe dans la fenêtre, il suit
// l'élément sur lequel il est posé quand on fait défiler.
import { useEffect, useRef, useState } from "react";
import { Platform, Pressable, Text, View } from "react-native";

const W = 64; // largeur du Père Noël
const H = 70;

const rand = (a, b) => a + Math.random() * (b - a);
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

function visiblePerches() {
  const vh = window.innerHeight, vw = window.innerWidth;
  return [...document.querySelectorAll("[data-perch]")].filter((el) => {
    const r = el.getBoundingClientRect();
    const nav = el.getAttribute("data-perch") === "nav";
    return r.width > 40 && r.left >= 0 && r.right <= vw && (nav ? r.top >= 0 : r.top > 150 && r.top < vh - 60);
  });
}

// Point d'atterrissage : sur le bord haut de l'élément, un peu décalé du centre
function seat(el, offset) {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width * offset - W / 2, y: r.top - H + 10 };
}

export function SantaHopper() {
  const box = useRef(null);
  const body = useRef(null);
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "web" || typeof window === "undefined") return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, stopped = false;
    let pos = { x: window.innerWidth * 0.5, y: -H - 20 };
    let dir = 1;
    let state = { kind: "fall", t0: performance.now(), from: { ...pos }, target: null, offset: 0.5, dur: 1100 };
    let current = null;
    let tour = 0; // d'abord le tour des boutons du menu

    const apply = (x, y, sx, sy, rot) => {
      if (!box.current) return;
      box.current.style.transform = `translate(${x}px, ${y}px)`;
      if (body.current) body.current.style.transform = `scaleX(${dir}) scale(${sx}, ${sy}) rotate(${rot}deg)`;
    };

    const pickNext = () => {
      const all = visiblePerches();
      if (!all.length) return null;
      const nav = all.filter((el) => el.getAttribute("data-perch") === "nav");
      if (tour < nav.length) return nav[tour++];
      // Ensuite il se balade surtout sur la page (cartes visibles), et remonte parfois au menu
      const cards = all.filter((el) => el !== current && el.getAttribute("data-perch") !== "nav");
      const navs = nav.filter((el) => el !== current);
      const pool0 = cards.length && Math.random() < 0.85 ? cards : navs.length ? navs : cards;
      if (!pool0.length) return null;
      const here = current ? current.getBoundingClientRect() : { left: pos.x, top: pos.y };
      const sorted = pool0
        .map((el) => { const r = el.getBoundingClientRect(); return { el, d: Math.hypot(r.left - here.left, r.top - here.top) }; })
        .sort((a, b) => a.d - b.d);
      const pool = Math.random() < 0.6 ? sorted.slice(0, 4) : sorted;
      return pool[Math.floor(Math.random() * pool.length)].el;
    };

    const startJump = (now) => {
      const el = pickNext();
      if (!el) { state = { kind: "sit", t0: now, until: now + 1500 }; return; }
      const offset = rand(0.25, 0.75);
      const to = seat(el, offset);
      const dist = Math.hypot(to.x - pos.x, to.y - pos.y);
      dir = to.x >= pos.x ? 1 : -1;
      state = { kind: "jump", t0: now, from: { ...pos }, target: el, offset, dur: Math.min(1300, 520 + dist * 0.9), arc: Math.min(150, 50 + dist * 0.25) };
    };

    const frame = (now) => {
      if (stopped) return;
      if (state.kind === "fall" || state.kind === "jump") {
        if (!state.target) {
          state.target = pickNext();
          if (!state.target) { raf = requestAnimationFrame(frame); return; }
        }
        const to = seat(state.target, state.offset);
        const p = Math.min(1, (now - state.t0) / state.dur);
        let x, y;
        if (state.kind === "fall") {
          x = state.from.x + (to.x - state.from.x) * ease(p);
          y = state.from.y + (to.y - state.from.y) * (p * p); // chute qui accélère
        } else {
          x = state.from.x + (to.x - state.from.x) * ease(p);
          y = state.from.y + (to.y - state.from.y) * ease(p) - Math.sin(Math.PI * p) * state.arc;
        }
        pos = { x, y };
        const stretch = 1 + Math.sin(Math.PI * p) * 0.08;
        apply(x, y, 1 / stretch, stretch, state.kind === "jump" ? (p - 0.5) * 16 * dir : 0);
        if (p >= 1) {
          current = state.target;
          state = { kind: "land", t0: now, until: now + 220, offset: state.offset };
        }
      } else if (state.kind === "land" || state.kind === "sit") {
        if (current && document.body.contains(current)) {
          const to = seat(current, state.offset ?? 0.5);
          // il reste posé sur l'élément même si la page défile
          pos = { x: pos.x + (to.x - pos.x) * 0.5, y: to.y };
          const r = current.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) { current = null; }
        }
        if (state.kind === "land") {
          const p = Math.min(1, (now - state.t0) / 220);
          const squash = 1 - Math.sin(Math.PI * p) * 0.18; // il s'écrase en atterrissant
          apply(pos.x, pos.y + (1 - squash) * H * 0.5, 2 - squash, squash, 0);
          if (p >= 1) state = { kind: "sit", t0: now, until: now + (reduce ? 1e9 : tour <= 5 ? rand(500, 900) : rand(1100, 2400)), offset: state.offset };
        } else {
          const bob = Math.sin((now - state.t0) / 260) * 1.5; // petit balancement sur place
          apply(pos.x, pos.y + Math.abs(bob), 1, 1, bob);
          if (now >= state.until) startJump(now);
        }
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame((now) => {
      state.t0 = now;
      frame(now);
    });
    return () => { stopped = true; cancelAnimationFrame(raf); };
  }, []);

  if (Platform.OS !== "web") return null;
  return (
    <View
      ref={box}
      pointerEvents="box-none"
      style={{ position: "fixed", left: 0, top: 0, width: W, height: H, zIndex: 50, transform: [{ translateY: -200 }] }}
    >
      {bubble ? (
        <View pointerEvents="none" style={{ position: "absolute", bottom: H + 4, left: -18, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, backgroundColor: "#FFFFFF", borderWidth: 1.5, borderColor: "#C8102E", shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 6 }}>
          <Text style={{ color: "#C8102E", fontWeight: "900", fontSize: 13, whiteSpace: "nowrap" }}>Ho ho ho ! Joyeuses fêtes 🎄</Text>
        </View>
      ) : null}
      <Pressable
        accessibilityLabel="Père Noël"
        onPress={() => { setBubble(true); setTimeout(() => setBubble(false), 2200); }}
        style={{ width: W, height: H, cursor: "pointer" }}
      >
        <View ref={body} style={{ width: W, height: H, transformOrigin: "50% 100%" }}>
          <Text style={{ position: "absolute", left: 2, top: 0, fontSize: 52, lineHeight: 62 }}>🎅</Text>
          <Text style={{ position: "absolute", right: -4, bottom: 0, fontSize: 26, lineHeight: 30 }}>🎁</Text>
          <Text style={{ position: "absolute", left: -8, bottom: 2, fontSize: 19, lineHeight: 23 }}>🎁</Text>
        </View>
      </Pressable>
    </View>
  );
}
