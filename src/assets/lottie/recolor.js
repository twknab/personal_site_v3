// *********************************************************************
// LOTTIE RECOLORING
// *********************************************************************
// A Lottie export arrives in whatever palette its author drew it in, and the
// colors are buried: every fill ("fl") and stroke ("st") shape carries its own
// `c.k` triplet of 0..1 floats, nested somewhere inside layers, precomps and
// shape groups.
//
// We could hand-edit the exported JSON, but then the file can never be diffed
// against a fresh download, and the next person has no way to tell which
// numbers are the artwork and which are ours. So the export stays exactly as
// it came off lottiefiles.com, and the swap happens here, from a map written
// in the same hex values as `twkTheme.scss`.

const clamp = (n) => Math.min(255, Math.max(0, n));

/** [0.2, 0.55, 1] -> "#338cff" style key, normalized to 8-bit hex. */
function channelsToHex(channels) {
  return (
    "#" +
    channels
      .slice(0, 3)
      .map((v) =>
        clamp(Math.round(v * 255))
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

/** "#00e6ff" -> [0, 0.902, 1]. Alpha is left to the shape's own opacity. */
function hexToChannels(hex) {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
}

/**
 * Return a copy of a Lottie animation with its solid fill and stroke colors
 * remapped. Colors not named in the map are left alone, so a partial map is
 * fine and an animation that changes upstream fails loudly (wrong colors on
 * screen) rather than quietly half-applying.
 *
 * The input is never mutated: bundlers hand every importer the same object, so
 * recoloring in place would leak into any other component using the animation.
 * Animated (keyframed) color properties are skipped — this animation has none,
 * and guessing at a keyframe ramp would be worse than leaving it visible.
 *
 * @param {object} data Imported Lottie JSON.
 * @param {Record<string, string>} map Source hex -> replacement hex, lowercase.
 * @returns {object} A recolored deep copy.
 */
export function recolorLottie(data, map) {
  const lookup = Object.fromEntries(
    Object.entries(map).map(([from, to]) => [
      from.toLowerCase(),
      hexToChannels(to),
    ]),
  );

  const walk = (node) => {
    if (Array.isArray(node)) return node.map(walk);
    if (!node || typeof node !== "object") return node;

    const copy = {};
    for (const [key, value] of Object.entries(node)) copy[key] = walk(value);

    const isPaint = copy.ty === "fl" || copy.ty === "st";
    const solid = isPaint && copy.c && Array.isArray(copy.c.k);
    if (solid && typeof copy.c.k[0] === "number") {
      const replacement = lookup[channelsToHex(copy.c.k)];
      if (replacement) {
        copy.c = { ...copy.c, k: [...replacement, copy.c.k[3] ?? 1] };
      }
    }
    return copy;
  };

  return walk(data);
}

export default recolorLottie;
