// Effets qui suivent la souris, sur le site web avec un ordinateur (souris ou pavé tactile).
// Sur téléphone, tablette tactile et app iPhone / Android : aucun effet, rien ne change.
// Les effets sont aussi coupés si « réduire les animations » est activé.
import { useEffect, useRef } from "react";
import { Animated, Platform } from "react-native";

// Le site est-il utilisé avec une vraie souris (pas un écran tactile) ?
export function hasMouse() {
  if (Platform.OS !== "web" || typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

// Position de la souris dans la fenêtre, de -1 (gauche / haut) à 1 (droite / bas),
// avec un léger amorti pour un mouvement doux. Une seule écoute pour toute la page.
const pointer = new Animated.ValueXY({ x: 0, y: 0 });
let listening = 0;
let onMove = null;

export function useMousePosition(enabled = true) {
  useEffect(() => {
    if (!enabled || !hasMouse()) return;
    if (listening++ === 0) {
      onMove = (e) => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = (e.clientY / window.innerHeight) * 2 - 1;
        Animated.spring(pointer, { toValue: { x, y }, speed: 6, bounciness: 0, useNativeDriver: false }).start();
      };
      window.addEventListener("mousemove", onMove, { passive: true });
    }
    return () => {
      if (--listening === 0 && onMove) {
        window.removeEventListener("mousemove", onMove);
        onMove = null;
      }
    };
  }, [enabled]);
  return pointer;
}

// Carte qui s'incline en 3D vers la souris quand on la survole, avec un reflet lumineux.
// Renvoie la référence à poser sur la carte, sa transformation et l'opacité du reflet.
export function useTilt({ max = 8, enabled = true } = {}) {
  const ref = useRef(null);
  const rx = useRef(new Animated.Value(0)).current;
  const ry = useRef(new Animated.Value(0)).current;
  const glare = useRef(new Animated.Value(0)).current;
  const gx = useRef(new Animated.Value(50)).current;
  const gy = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    const node = ref.current;
    if (!enabled || !hasMouse() || !node || !node.addEventListener) return;
    const spring = (v, to) => Animated.spring(v, { toValue: to, speed: 14, bounciness: 4, useNativeDriver: false }).start();
    const move = (e) => {
      const r = node.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      spring(ry, (px - 0.5) * 2 * max);
      spring(rx, -(py - 0.5) * 2 * max);
      gx.setValue(px * 100);
      gy.setValue(py * 100);
    };
    const enter = () => spring(glare, 1);
    const leave = () => { spring(rx, 0); spring(ry, 0); spring(glare, 0); };
    node.addEventListener("mousemove", move);
    node.addEventListener("mouseenter", enter);
    node.addEventListener("mouseleave", leave);
    return () => {
      node.removeEventListener("mousemove", move);
      node.removeEventListener("mouseenter", enter);
      node.removeEventListener("mouseleave", leave);
    };
  }, [enabled, max]);

  const transform = [
    { perspective: 900 },
    { rotateX: rx.interpolate({ inputRange: [-90, 90], outputRange: ["-90deg", "90deg"] }) },
    { rotateY: ry.interpolate({ inputRange: [-90, 90], outputRange: ["-90deg", "90deg"] }) }
  ];
  return { ref, transform, glare, gx, gy };
}
