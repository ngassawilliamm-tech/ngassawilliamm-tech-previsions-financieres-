// Décor de Noël : actif automatiquement du 1er décembre au 6 janvier, puis disparaît tout seul.
// Calculé après l'affichage (pas pendant la construction du site), pour que la page
// construite en décembre ne garde pas le décor en février.
import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Platform, View } from "react-native";

const USE_NATIVE = Platform.OS !== "web";
export const XMAS = { red: "#C8102E", redDark: "#8E0B20", green: "#1B6B3A", gold: "#E8B53A", snow: "#FFFFFF" };

export function isChristmasSeason(d = new Date()) {
  const m = d.getMonth(), day = d.getDate();
  return m === 11 || (m === 0 && day <= 6);
}

export function useChristmas() {
  const [on, setOn] = useState(false);
  useEffect(() => { setOn(isChristmasSeason()); }, []);
  return on;
}

function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled?.().then((v) => setReduce(!!v)).catch(() => {});
  }, []);
  return reduce;
}

// Bonnet de Père Noël dessiné (pas d'image) : cône rouge, bord blanc, pompon
export function SantaHat({ size = 22, style, tilt = -18 }) {
  const s = size;
  const cone = (extra, color) => ({
    position: "absolute", left: s * 0.1 - extra, bottom: s * 0.18 - extra * 0.4, width: 0, height: 0,
    borderLeftWidth: s * 0.4 + extra, borderRightWidth: s * 0.4 + extra, borderBottomWidth: s * 0.74 + extra * 1.6,
    borderLeftColor: "transparent", borderRightColor: "transparent", borderBottomColor: color,
    transform: [{ skewX: "-14deg" }]
  });
  return (
    <View pointerEvents="none" style={[{ width: s, height: s, transform: [{ rotate: `${tilt}deg` }] }, style]}>
      <View style={cone(1.5, XMAS.redDark)} />
      <View style={cone(0, XMAS.red)} />
      <View style={{ position: "absolute", left: -s * 0.04, right: -s * 0.04, bottom: 0, height: s * 0.32, borderRadius: s * 0.16, backgroundColor: XMAS.snow, borderWidth: 1, borderColor: "#D8CCC6" }} />
      <View style={{ position: "absolute", left: s * 0.3, top: -s * 0.14, width: s * 0.34, height: s * 0.34, borderRadius: s * 0.17, backgroundColor: XMAS.snow, borderWidth: 1, borderColor: "#D8CCC6" }} />
    </View>
  );
}

// Guirlande lumineuse qui scintille
const BULBS = [XMAS.red, XMAS.gold, XMAS.green, "#3D7BD9", XMAS.gold];
export function Garland({ count = 48 }) {
  const reduce = useReduceMotion();
  const k = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduce) return;
    const loop = Animated.loop(Animated.timing(k, { toValue: 1, duration: 1800, useNativeDriver: USE_NATIVE }));
    loop.start();
    return () => loop.stop();
  }, [reduce]);
  const a = k.interpolate({ inputRange: [0, 0.5, 1], outputRange: [1, 0.35, 1] });
  const b = k.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.35, 1, 0.35] });
  return (
    <View pointerEvents="none" style={{ height: 14, flexDirection: "row", justifyContent: "space-between", paddingHorizontal: 6, overflow: "hidden" }}>
      <View style={{ position: "absolute", left: 0, right: 0, top: 3, height: 1.5, backgroundColor: "#2E4D36", opacity: 0.55 }} />
      {Array.from({ length: count }).map((_, i) => (
        <Animated.View key={i} style={{
          marginTop: i % 2 ? 4 : 2, width: 7, height: 9, borderRadius: 4,
          backgroundColor: BULBS[i % BULBS.length], opacity: i % 2 ? a : b,
          shadowColor: BULBS[i % BULBS.length], shadowOpacity: 0.9, shadowRadius: 5, shadowOffset: { width: 0, height: 0 }
        }} />
      ))}
    </View>
  );
}

// Flocons qui tombent doucement (dans la zone qui les contient)
export function Snow({ count = 18, height = 80 }) {
  const reduce = useReduceMotion();
  const flakes = useRef(Array.from({ length: count }, (_, i) => ({
    v: new Animated.Value(0), left: (i * 97) % 100, size: 4 + ((i * 7) % 5), dur: 5000 + ((i * 1300) % 5000), delay: (i * 700) % 5000
  }))).current;
  useEffect(() => {
    if (reduce) return;
    const loops = flakes.map((f) => {
      const l = Animated.loop(Animated.sequence([
        Animated.delay(f.delay),
        Animated.timing(f.v, { toValue: 1, duration: f.dur, useNativeDriver: USE_NATIVE })
      ]));
      l.start();
      return l;
    });
    return () => loops.forEach((l) => l.stop());
  }, [reduce]);
  if (reduce) return null;
  return (
    <View pointerEvents="none" style={{ position: "absolute", left: 0, right: 0, top: 0, height, overflow: "hidden" }}>
      {flakes.map((f, i) => (
        <Animated.View key={i} style={{
          position: "absolute", left: `${f.left}%`, top: -10, width: f.size, height: f.size, borderRadius: f.size,
          backgroundColor: "#FFFFFF", borderWidth: 0.5, borderColor: "#D9E4F0",
          opacity: f.v.interpolate({ inputRange: [0, 0.1, 0.85, 1], outputRange: [0, 0.95, 0.95, 0] }),
          transform: [
            { translateY: f.v.interpolate({ inputRange: [0, 1], outputRange: [0, height + 10] }) },
            { translateX: f.v.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0, i % 2 ? 10 : -10, 0] }) }
          ]
        }} />
      ))}
    </View>
  );
}
