import React, { useEffect, useRef } from 'react';

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform vec2 uLens;
uniform float uStrength;
uniform float uLensR;
uniform float uMag;
uniform float uPitch;
uniform vec2 uOrigin;
uniform float uIntro;
uniform vec2 uIntroFrom;
uniform vec3 uPaper;
uniform vec3 uLine;
uniform vec3 uLineLit;

void main() {
    vec2 size = uRes / uDpr;
    vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;

    vec2 d = p - uLens;
    float r2 = dot(d, d);
    float R2 = uLensR * uLensR;
    float f = exp(-r2 / R2);
    vec2 q = uLens + d * (1.0 - uMag * uStrength * f);

    vec2 g = (q - uOrigin) / uPitch;
    vec2 a = abs(g - floor(g + 0.5)) / max(fwidth(g), vec2(1e-5));
    float s = f * uStrength;
    float half_ = 0.5 * mix(1.0, 1.25, s) * uDpr;
    float line = 1.0 - smoothstep(half_ - 0.5, half_ + 0.5, min(a.x, a.y));

    float wave = clamp((uIntro * 900.0 - length(q - uIntroFrom)) / 500.0, 0.0, 1.0);
    float y = p.y / size.y;
    float fade = smoothstep(0.02, 0.2, y) * (1.0 - smoothstep(0.82, 1.0, y)) * wave * wave * (3.0 - 2.0 * wave);

    float glow = exp(-r2 / (R2 * 1.6)) * uStrength;
    vec3 col = mix(uPaper, vec3(1.0), 0.32 * glow * fade);
    col = mix(col, mix(uLine, uLineLit, 0.6 * s), line * fade);
    gl_FragColor = vec4(col, 1.0);
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const val = parseInt(clean, 16);
  return [((val >> 16) & 255) / 255, ((val >> 8) & 255) / 255, (val & 255) / 255];
}

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export const PanelGrid: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
    container.appendChild(canvas);

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      depth: false,
      powerPreference: 'low-power',
    });

    if (!gl || !gl.getExtension('OES_standard_derivatives')) {
      canvas.remove();
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      canvas.remove();
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      canvas.remove();
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.remove();
      return;
    }
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      res: loc('uRes'),
      dpr: loc('uDpr'),
      lens: loc('uLens'),
      strength: loc('uStrength'),
      lensR: loc('uLensR'),
      mag: loc('uMag'),
      pitch: loc('uPitch'),
      origin: loc('uOrigin'),
      intro: loc('uIntro'),
      introFrom: loc('uIntroFrom'),
    };

    gl.uniform3fv(loc('uPaper'), hexToRgb('#f1f0eb'));
    gl.uniform3fv(loc('uLine'), hexToRgb('#e0ded7'));
    gl.uniform3fv(loc('uLineLit'), hexToRgb('#bdb9af'));
    gl.uniform1f(u.mag, 0.22);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let pitch = 56;
    let bounds = container.getBoundingClientRect();

    const resize = () => {
      bounds = container.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);

      pitch = width > 1100 ? 56 : width > 700 ? 48 : 40;
      gl.uniform2f(
        u.origin,
        (width - Math.ceil(width / pitch) * pitch) / 2,
        (height - Math.ceil(height / pitch) * pitch) / 2
      );
      gl.uniform1f(u.pitch, pitch);
      gl.uniform1f(u.lensR, Math.max(140, Math.min(240, Math.min(width, height) * 0.24)));
      gl.uniform2f(u.res, canvas.width, canvas.height);
      gl.uniform1f(u.dpr, dpr);
      gl.uniform2f(u.introFrom, width * 0.5, height * 0.5);
    };

    resize();

    const pointer = { x: 0, y: 0, active: false };
    const spring = { x: width * 0.5, y: height * 0.5, vx: 0, vy: 0 };
    let strength = 0;
    const startTime = performance.now();
    const introDuration = reducedMotion ? 0 : 1.6;
    let lastTime = startTime;
    let rafId = 0;
    let visible = true;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (pointer.active) {
        const targetX = pointer.x - bounds.left;
        const targetY = pointer.y - bounds.top;
        if (strength < 0.02) {
          spring.x = targetX;
          spring.y = targetY;
          spring.vx = 0;
          spring.vy = 0;
        }
        const damping = 2 * Math.sqrt(170);
        const steps = Math.ceil(dt * 120);
        const subDt = dt / Math.max(1, steps);
        for (let i = 0; i < steps; i++) {
          spring.vx += ((targetX - spring.x) * 170 - spring.vx * damping) * subDt;
          spring.vy += ((targetY - spring.y) * 170 - spring.vy * damping) * subDt;
          spring.x += spring.vx * subDt;
          spring.y += spring.vy * subDt;
        }
      }

      strength += ((pointer.active ? 1 : 0) - strength) * Math.min(1, dt * 5);
      gl.uniform2f(u.lens, spring.x, spring.y);
      gl.uniform1f(u.strength, strength);
      gl.uniform1f(u.intro, reducedMotion ? 99 : (now - startTime) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const shouldAnimate = (now: number) =>
      (now - startTime) / 1000 < introDuration || pointer.active || strength > 0.002;

    const tick = (now: number) => {
      rafId = 0;
      if (!visible) return;
      renderFrame(now);
      if (shouldAnimate(now)) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId && visible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active =
        e.clientX >= bounds.left &&
        e.clientX <= bounds.right &&
        e.clientY >= bounds.top &&
        e.clientY <= bounds.bottom;
      wake();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      wake();
    };

    const onScroll = () => {
      bounds = container.getBoundingClientRect();
      if (pointer.active) {
        pointer.active = pointer.y >= bounds.top && pointer.y <= bounds.bottom;
        wake();
      }
    };

    const onVisibility = () => {
      visible = !document.hidden;
      wake();
    };

    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    document.addEventListener('visibilitychange', onVisibility);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      wake();
    });
    io.observe(container);

    const ro = new ResizeObserver(() => {
      resize();
      renderFrame(performance.now());
    });
    ro.observe(container);

    wake();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      io.disconnect();
      ro.disconnect();
      canvas.remove();
    };
  }, []);

  return <div ref={containerRef} className="hero-grid" aria-hidden="true" />;
};
