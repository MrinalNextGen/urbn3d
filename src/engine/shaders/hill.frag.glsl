// Dry hills: scrub in patches, trodden earth, and bare rock where it is steep

varying vec3 vWorld, vNormal;

void main() {
  float away = distance(vWorld, uCamera),
    nearby = 1.0 - smoothstep(250.0, 1100.0, away),
    middling = 1.0 - smoothstep(1800.0, 6000.0, away);
  vec2 p = vWorld.xz;
  float large = fractalNoise(p * 0.0045),
    medium = fractalNoise(p * 0.021 + 3.0),
    fine = fractalNoise(p * 0.11 + 9.0);
  // ribs and gullies that the model is too coarse for
  vec2 slope = vec2(fractalNoise(p * 0.021 + vec2(3.35, 3.0)) - medium, fractalNoise(p * 0.021 + vec2(3.0, 3.35)) - medium),
    little = vec2(fractalNoise(p * 0.11 + vec2(9.35, 9.0)) - fine, fractalNoise(p * 0.11 + vec2(9.0, 9.35)) - fine);
  vec3 n = normalize(
    normalize(vNormal) - vec3(slope.x, 0.0, slope.y) * 1.5 * middling - vec3(little.x, 0.0, little.y) * 1.1 * nearby
  );
  float steep = 1.0 - normalize(vNormal).y,
    rock = smoothstep(0.07, 0.24, steep + 0.24 * (medium - 0.5) + 0.12 * (fine - 0.5)),
    layers = 0.86 + 0.28 * noise(vec2(vWorld.y * 0.42 + medium * 5.0, large * 4.0));
  vec3 earth =
      mix(vec3(0.168, 0.143, 0.094), vec3(0.122, 0.114, 0.066), smoothstep(0.35, 0.7, large)) * mix(vec3(1.0), GROUND_TINT, 0.15),
    stone = mix(vec3(0.225, 0.183, 0.142), vec3(0.165, 0.142, 0.118), medium) * layers,
    colour = mix(earth, stone, rock * 0.85);
  // bushes and low trees, as many as the hill bears
  float cover = smoothstep(0.3, 0.72, medium * 0.55 + large * 0.6) * (1.0 - 0.45 * rock),
    dots = noise(p * 0.41) * 0.6 + noise(p * 0.93 + 5.0) * 0.4,
    bush = smoothstep(0.62 - 0.26 * cover, 0.9 - 0.26 * cover, dots);
  bush = mix(cover * 0.42, bush, nearby);
  vec3 leaves = mix(vec3(0.062, 0.074, 0.032), vec3(0.108, 0.108, 0.052), fine) * LEAVES_TINT;
  colour = mix(colour, leaves, bush * 0.8);
  colour *= 0.8 + 0.4 * fine;
  vec3 light = lit(colour, n, 0.95, sunOn(vWorld, n));
  vec3 ink = mix(vec3(0.76, 0.85, 0.68), vec3(0.62, 0.72, 0.55), clamp(0.5 - n.x * 0.9 + n.z * 0.9, 0.0, 1.0));
  gl_FragColor = vec4(onPaper(finish(light, vWorld), ink, vWorld), 1.0);
}
