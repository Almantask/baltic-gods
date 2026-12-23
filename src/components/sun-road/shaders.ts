const COMMON = `precision highp float;
uniform vec2 R, sun;
uniform float T, cov, storm, night, flash, rays, pan, sea, off, bolt, cw;
uniform vec3 cTop, cMid, cHor, cSun, cLit, cDark, lFar, lNear;

float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y);
}
const mat2 turn = mat2(1.6, 1.2, -1.2, 1.6);
float fbm3(vec2 p) {
  float a = .5, s = 0.;
  for (int i = 0; i < 3; i++) { s += a * n(p); p = turn * p; a *= .5; }
  return s;
}
float fbm4(vec2 p) {
  float a = .5, s = 0.;
  for (int i = 0; i < 4; i++) { s += a * n(p); p = turn * p; a *= .5; }
  return s;
}
`;

/** Sky: gradient, stars and Milky Way, sun glow and rays, clouds, lightning. */
export const SKY_SHADER = `${COMMON}
void main() {
  vec2 uv = gl_FragCoord.xy / R;
  // Water always covers this strip.
  if (uv.y < .18) { gl_FragColor = vec4(cHor, 1.); return; }
  float A = R.x / R.y;
  vec2 q = vec2(uv.x * A, uv.y), s = vec2(sun.x * A, sun.y);
  float y = clamp((uv.y - .19) / .81, 0., 1.);
  vec3 c = mix(cHor, cMid, smoothstep(0., .42, y));
  c = mix(c, cTop, smoothstep(.22, 1., y));
  float d = distance(q, s);
  vec2 v = q - s;
  float an = atan(v.y, v.x);

  if (night > .02) {
    float st = 0.;
    for (int i = 0; i < 3; i++) {
      float k = 34. + float(i) * 31.;
      vec2 g = q * k + float(i) * 7., id = floor(g);
      float z = h(id);
      vec2 o = vec2(h(id + 3.1), h(id + 7.7)) * .6 + .2;
      st += step(.945, z) * smoothstep(.12, 0., distance(fract(g), o)) * 1.3
        * (.55 + .45 * sin(T * (1. + z * 2.) + z * 90.)) * (1.1 - float(i) * .25);
    }
    float b = dot(q - vec2(A * .55, .62), normalize(vec2(-.55, 1.)));
    float mw = exp(-b * b * 22.);
    if (mw > .01) { float mf = fbm4(q * 4. + 2.); c += night * mw * .32 * mf * mf * vec3(.75, .8, 1.2); }
    c += night * st;
  }

  c += cSun * (.50 * exp(-d * 3.) + .42 * exp(-d * 9.)) * (1. - storm * .85);
  float rr = n(vec2(an * 5., T * .05)) * n(vec2(an * 13. + 4., -T * .04));
  c += cSun * rays * rr * 1.25 * exp(-d * 1.7) * smoothstep(.05, .3, d);

  vec2 cp = vec2((uv.x - .5) * A, 1.35) / (y * .95 + .33) * 1.15;
  cp.x += T * .012 + pan * .5;
  float w = fbm3(cp * .9 + T * .01);
  vec2 cq = cp + w * .75;
  float f = fbm4(cq * 1.25);
  vec2 dir = normalize(v + 1e-4);
  float f2 = fbm4((cq - dir * .16) * 1.25);
  float dn = smoothstep(1. - cov, 1.32 - cov, f);
  float lit = clamp((f - f2) * 2.6 + .5, 0., 1.);
  vec3 cc = mix(cDark, cLit, lit * lit * (3. - 2. * lit));
  cc += cSun * .55 * exp(-d * 4.) * (1. - dn) * (1. - storm);
  cc += flash * vec3(.55, .6, .8) * (.35 + lit) * exp(-abs(q.x - bolt * A) * 1.5);
  c = mix(c, cc, dn * smoothstep(-.02, .16, y) * .93);

  if (flash > .01) {
    float path = bolt * A + (fbm4(vec2(uv.y * 5., cw)) - .5) * .34;
    float bd = abs(q.x - path - (n(vec2(uv.y * 42., cw)) - .5) * .022);
    c += flash * step(.19, uv.y) * (vec3(1.) * smoothstep(.0045, 0., bd) + vec3(.6, .7, 1.) * .022 / (bd + .022) * .7);
    float e = abs(q.x - path - (.62 - uv.y) * (.5 + .3 * n(vec2(uv.y * 20., cw + 3.))));
    c += flash * step(uv.y, .62) * step(.34, uv.y) * smoothstep(.003, 0., e) * .8;
  }

  float mx = max(c.r, max(c.g, c.b));
  if (mx > 1.) c = mix(c / mx, vec3(1., .97, .9), min(1., (mx - 1.) * .7));
  c += (h(gl_FragCoord.xy + fract(T)) - .5) / 110.;
  gl_FragColor = vec4(c, 1.);
}`;

/** Land: water with its reflections, three ridges with mist, the near ground. */
export const LAND_SHADER = `${COMMON}
uniform sampler2D ridges, foreground;

vec3 mid(vec2 p) { return texture2D(ridges, vec2(p.x / 4., p.y / .5)).rgb * step(p.y, .499); }
void lay(inout vec4 o, float a, vec3 col) { o = mix(o, vec4(col, 1.), a); }
void mist(inout vec4 o, vec2 q, float yy, float k, float am) {
  if (abs(q.y - yy) > .19) return;
  float f = fbm3(vec2(q.x * 2.2 + T * .018 * k, q.y * 7. + k)) * fbm3(vec2(q.x * 1.1 - T * .01, k * 3.));
  float a = clamp(f * 2.7 * exp(-pow((q.y - yy) * 13., 2.)) * am, 0., .85);
  o = mix(o, vec4(mix(cHor, cMid, .25), 1.), a);
}

void main() {
  vec2 uv = gl_FragCoord.xy / R;
  float A = R.x / R.y;
  vec2 q = vec2(uv.x * A, uv.y), s = vec2(sun.x * A, sun.y);
  float hz = .2;
  vec4 o = vec4(0.);
  float glow = exp(-distance(q, s) * 2.6) * (1. - storm * .9);
  float dry = 1. - sea;

  if (q.y < hz) {
    float dp = (hz - q.y) / hz;
    float w = n(vec2(q.x * 9. / (dp + .25), 4.2 / (dp + .07) - T * .5)) * .6
      + n(vec2(q.x * 26. / (dp + .25) + T * .3, 13. / (dp + .09) - T * .9)) * .4;
    vec3 wc = mix(cHor, cTop, .18 + .75 * sqrt(dp));
    wc *= .62 + .5 * w;
    float up = smoothstep(.12, .30, sun.y);
    float g = smoothstep(.50, .72, w) * exp(-abs(q.x - s.x) * mix(9., 3.2, dp));
    wc += cSun * g * 1.25 * up * (1. - storm) + cSun * .12 * exp(-abs(q.x - s.x) * 3.);
    float rf = mid(vec2(q.x + pan * .3 + (w - .5) * .02, 2. * hz - q.y)).r * dry;
    wc = mix(wc, mix(lFar, cHor, .2) * .8, rf * .65);
    o = vec4(wc, 1.);
  }

  vec2 p3 = vec2(q.x + off + pan, q.y);
  // Only the oak and the pines rise higher than the ridges.
  if (q.y < .5) {
    vec2 p0 = vec2(q.x + pan * .3, q.y), p1 = vec2(q.x + pan * .5, q.y), p2 = vec2(q.x + off * .6 + pan * .75, q.y);
    float a0 = mid(p0).r * dry, a1 = mid(p1).g * dry, a2 = mid(p2).b;
    float e = .004;
    lay(o, a0 * smoothstep(.19, .225, q.y + .02 * n(q * 6. + T * .02)), mix(lFar, cHor, .34) + cSun * glow * .30);
    mist(o, q, .215, 1., 1.15 * (1. - storm * .4));
    lay(o, a1, mix(lFar, lNear, .35) + cSun * glow * (.10 + .9 * (a1 - mid(p1 + vec2(0., e)).g * dry)));
    mist(o, q, .15, 2., .75);
    lay(o, a2, mix(lFar, lNear, .72) + cSun * glow * (.04 + .8 * (a2 - mid(p2 + vec2(0., e)).b)));
    mist(o, q, .08, 3., .6);
  }

  float a3 = texture2D(foreground, vec2(p3.x / 4., p3.y)).r * step(p3.y, .998);
  vec2 td = normalize(s - q + 1e-4) * .0035;
  float edge = clamp(a3 - texture2D(foreground, vec2((p3.x + td.x) / 4., p3.y + td.y)).r, 0., 1.);
  lay(o, smoothstep(.25, .7, a3), lNear * .8 + cSun * edge * (.75 * glow + .10) * (1. - storm * .7) + flash * vec3(.08, .09, .12));
  gl_FragColor = vec4(o.rgb * o.a, o.a);
}`;

export interface ShaderLayer {
  canvas: HTMLCanvasElement;
  gl: WebGLRenderingContext;
  resize: (width: number, height: number) => void;
  set: (name: string, value: number | readonly number[]) => void;
  texture: (name: string, unit: number, source: HTMLCanvasElement, format: number) => void;
  draw: () => void;
  destroy: () => void;
}

/** One full-screen fragment shader on its own canvas, or null without WebGL. */
export function createShaderLayer(fragment: string, alpha: boolean): ShaderLayer | null {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha, antialias: false, powerPreference: "high-performance" });
  if (!gl) return null;

  const program = gl.createProgram();
  const stages: [number, string][] = [
    [gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"],
    [gl.FRAGMENT_SHADER, fragment],
  ];
  for (const [type, source] of stages) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const locate = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
    return locations.get(name) ?? null;
  };

  return {
    canvas,
    gl,
    resize(width, height) {
      canvas.width = Math.max(1, Math.round(width));
      canvas.height = Math.max(1, Math.round(height));
      gl.viewport(0, 0, canvas.width, canvas.height);
    },
    set(name, value) {
      if (typeof value === "number") gl.uniform1f(locate(name), value);
      else if (value.length === 2) gl.uniform2f(locate(name), value[0], value[1]);
      else gl.uniform3f(locate(name), value[0], value[1], value[2]);
    },
    texture(name, unit, source, format) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, format, format, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(locate(name), unit);
    },
    draw() {
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
