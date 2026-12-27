export const atmosphereVertexShader = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const atmosphereFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 cursorP = vec2(uMouse.x * aspect * 0.5, uMouse.y * 0.5);

    float t = uTime * 0.14;
    float scrollShift = uScroll * 0.35;

    // Deep midnight-indigo ground with premium purple & sapphire shades
    vec3 obsidian = vec3(0.028, 0.027, 0.055);
    vec3 ambientMist = vec3(0.095, 0.068, 0.215);
    vec3 royalPurple = vec3(0.49, 0.23, 0.93);
    vec3 cobaltCore = vec3(0.23, 0.51, 0.98);
    vec3 pearlBright = vec3(0.84, 0.88, 1.0);

    // Architectural dot matrix across background
    vec2 dotGrid = fract(uv * vec2(aspect * 38.0, 38.0) + vec2(0.0, uScroll * 3.0)) - 0.5;
    float dotDist = length(dotGrid);
    float gridDot = smoothstep(0.11, 0.04, dotDist);

    // Watery surface wave displacement under cursor without any color spotlight behind pointer
    float cursorDist = length(p - cursorP);
    float waterRipple = sin(cursorDist * 30.0 - uTime * 5.2) * exp(-cursorDist * 3.8);
    vec2 rippleDir = cursorDist > 0.001 ? normalize(p - cursorP) : vec2(0.0);
    vec2 waterP = p + rippleDir * (waterRipple * 0.020);
    float wideAmbient = exp(-length(waterP - vec2(0.25, 0.05)) * 1.35);

    vec3 col = mix(obsidian, ambientMist, wideAmbient * 0.36 + 0.10);
    col += mix(royalPurple, pearlBright, 0.45) * gridDot * 0.16;

    // Sculpted sweeping concentric architectural ribbon arcs reacted cleanly by watery cursor wake
    vec2 arcOrigin = vec2(-0.56 * max(aspect * 0.72, 0.95), -0.60 - scrollShift * 0.22);
    vec2 rel = (waterP - arcOrigin) * vec2(0.86, 1.04);
    float arcR = length(rel);
    float arcAng = atan(rel.y, rel.x);

    // Subtle living wave along the concentric bands
    arcR += sin(arcAng * 2.2 - t * 2.2) * 0.011;

    float bandSpace = arcR * 8.6;
    float bandId = floor(bandSpace);
    float local = fract(bandSpace);

    // Mask covering the active 7 sweeping ribbons
    float bandMask = smoothstep(4.2, 4.9, bandId) * (1.0 - smoothstep(10.8, 11.6, bandId));
    float ribbonBody = smoothstep(0.12, 0.20, local) * (1.0 - smoothstep(0.68, 0.78, local)) * bandMask;
    float upperRim = smoothstep(0.15, 0.20, local) * (1.0 - smoothstep(0.20, 0.26, local)) * bandMask;

    // 3D beveled shading + gradient from royal violet to electric blue across bands
    float dirShade = smoothstep(-0.35, 1.35, sin(arcAng * 1.3 + 0.6));
    float bevel = smoothstep(0.15, 0.65, local) * 0.62 + 0.38;
    float violetToBlue = clamp((bandId - 4.0) / 7.0, 0.0, 1.0);

    // Continuous traveling light glint gliding around the curved ribbons
    float arcWave = sin(arcAng * 1.65 - uTime * 0.85 + bandId * 1.15);
    float travelGlint = pow(max(0.0, arcWave), 18.0) * bandMask;

    // Keep text-zone contrast clean while arcs stay crisp peripherally
    float peripheryFade = smoothstep(0.12, 0.68, length(p * vec2(0.75, 0.95)));

    vec3 baseBand = mix(vec3(0.095, 0.068, 0.165), vec3(0.085, 0.135, 0.255), violetToBlue);
    vec3 ribbonMat = mix(baseBand * 0.78, baseBand * 1.35, dirShade * 0.62);
    col = mix(col, ribbonMat * bevel, ribbonBody * 0.90);

    // Metallic pearl-lavender rim + animated purple/blue traveling streak
    vec3 accentBand = mix(royalPurple, cobaltCore, violetToBlue);
    col += mix(accentBand, pearlBright, 0.45) * upperRim * (0.14 + dirShade * 0.16) * mix(0.55, 1.0, peripheryFade);
    col += mix(accentBand, pearlBright, 0.55) * (upperRim * travelGlint * 0.95 + ribbonBody * travelGlint * 0.22) * mix(0.45, 1.0, peripheryFade);

    // Restrained peripheral vignette preserving clean depth
    float vignette = smoothstep(1.42, 0.28, length(p * vec2(0.72, 0.95)));
    col *= mix(0.74, 1.0, vignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const sculptureVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uMorph;
  uniform float uFreq;
  uniform float uEmergence;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  vec3 hash33(vec3 p) {
    p = vec3(
      dot(p, vec3(127.1, 311.7, 74.7)),
      dot(p, vec3(269.5, 183.3, 246.1)),
      dot(p, vec3(113.5, 271.9, 124.6))
    );
    return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(dot(hash33(i + vec3(0,0,0)), f - vec3(0,0,0)),
            dot(hash33(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
        mix(dot(hash33(i + vec3(0,1,0)), f - vec3(0,1,0)),
            dot(hash33(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x),
        u.y
      ),
      mix(
        mix(dot(hash33(i + vec3(0,0,1)), f - vec3(0,0,1)),
            dot(hash33(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
        mix(dot(hash33(i + vec3(0,1,1)), f - vec3(0,1,1)),
            dot(hash33(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x),
        u.y
      ),
      u.z
    );
  }

  vec3 deform(vec3 p) {
    float t = uTime * 0.42;
    float n1 = noise3D(p * uFreq + vec3(t, -t * 0.7, t * 0.45) + vec3(uPointer * 0.35, uScroll * 0.6));
    float n2 = noise3D(p * (uFreq * 1.9) - vec3(t * 0.6, t * 0.4, 0.0));
    float wave = sin(p.y * 2.4 + t * 1.3 + uMorph * 1.5) * 0.08;
    float disp = (n1 * 0.34 + n2 * 0.12 + wave) * (1.0 + uScroll * 0.15) * mix(0.25, 1.0, uEmergence);
    return p + normalize(p) * disp;
  }

  void main() {
    vec3 displaced = deform(position);

    // Finite-difference normal recalculation for crisp liquid reflections
    float eps = 0.02;
    vec3 tangent = normalize(abs(normal.y) < 0.99 ? cross(normal, vec3(0.0, 1.0, 0.0)) : cross(normal, vec3(1.0, 0.0, 0.0)));
    vec3 bitangent = normalize(cross(normal, tangent));

    vec3 p1 = deform(position + tangent * eps);
    vec3 p2 = deform(position + bitangent * eps);
    vec3 computedNormal = normalize(cross(p1 - displaced, p2 - displaced));

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * computedNormal);
    vViewPos = -mvPos.xyz;
    vNoise = length(displaced) - length(position);

    gl_Position = projectionMatrix * mvPos;
  }
`;

export const sculptureFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uHueShift;
  uniform float uEmergence;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  // Thin-film iridescent interference palette
  vec3 iridescence(float t) {
    vec3 a = vec3(0.52, 0.54, 0.62);
    vec3 b = vec3(0.45, 0.45, 0.48);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.05 + uHueShift, 0.22 + uHueShift * 0.5, 0.52);
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);

    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.35);

    // Three studio softbox reflections (alabaster key, cobalt rim, cool indigo fill)
    vec3 L1 = normalize(vec3(0.65 + uPointer.x * 0.3, 0.85, 0.75));
    vec3 L2 = normalize(vec3(-0.85, -0.35 + uPointer.y * 0.2, 0.45));
    vec3 L3 = normalize(vec3(0.1, -0.9, -0.6));

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);

    float spec1 = pow(max(dot(N, H1), 0.0), 42.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 22.0);
    float softKey = smoothstep(-0.2, 0.9, dot(N, L1));
    float rimLight = smoothstep(0.1, 0.95, dot(N, L3)) * fresnel;

    // Deep liquid obsidian core
    vec3 coreObsidian = vec3(0.025, 0.028, 0.042);

    // Thin-film iridescent reflection driven by view angle + surface displacement
    vec3 film = iridescence(fresnel * 1.25 + vNoise * 1.35 + uTime * 0.04);

    vec3 col = mix(coreObsidian, film * 0.72, fresnel * 0.92 + softKey * 0.14);
    col += vec3(0.95, 0.94, 0.91) * spec1 * 0.95; // crisp studio alabaster highlight
    col += vec3(0.26, 0.54, 1.0) * spec2 * 0.55;  // cobalt specular fill
    col += vec3(0.35, 0.65, 1.0) * rimLight * 0.45;

    // Soft glass edge sheen
    col += film * pow(fresnel, 4.0) * 0.55;

    float alpha = smoothstep(0.0, 1.0, uEmergence);
    gl_FragColor = vec4(col * alpha, alpha);
  }
`;
