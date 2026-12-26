/**
 * Canvas Video-Frame Sequence Controller (Ready for GSAP ScrollTrigger)
 *
 * Once you slice a video into WebP frames using ffmpeg, e.g.:
 *   ffmpeg -i hero.mp4 -vf "scale=1920:-1,fps=24" -c:v libwebp -q:v 80 assets/frames/hero/frame_%04d.webp
 *
 * Set `enabled: true` in `src/data/content.js` under `sequences.hero` or `sequences.storyMotion`.
 * This module preloads frames efficiently and draws them to the sticky <canvas> with
 * object-fit: cover math at native device pixel ratio.
 */

export function padFrame(index, padLength = 4) {
  return String(index).padStart(padLength, '0');
}

export function drawCover(ctx, image, canvasWidth, canvasHeight) {
  const imgRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;
  let drawWidth;
  let drawHeight;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawHeight) / 2;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawWidth) / 2;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
}

export function initFrameSequence({ canvas, config }) {
  if (!canvas || !config || !config.enabled) return null;

  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return null;

  const frames = new Array(config.frameCount);
  let currentFrame = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    render(currentFrame);
  };

  const render = (index) => {
    const safeIdx = Math.max(0, Math.min(config.frameCount - 1, Math.round(index)));
    currentFrame = safeIdx;
    const img = frames[safeIdx];
    if (img && img.complete && img.naturalWidth > 0) {
      drawCover(ctx, img, canvas.width, canvas.height);
    }
  };

  // Preload frames progressively (frame 0 first for instant paint)
  for (let i = 0; i < config.frameCount; i += 1) {
    const img = new Image();
    img.decoding = 'async';
    img.src = config.pathTemplate.replace('{index}', padFrame(i + 1, config.padLength));
    if (i === 0) {
      img.onload = () => {
        resize();
        canvas.classList.add('is-ready');
      };
    }
    frames[i] = img;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  return {
    /** Call from GSAP ScrollTrigger `onUpdate: (self) => seq.setProgress(self.progress)` */
    setProgress(progress) {
      const clamped = Math.max(0, Math.min(1, progress));
      render(clamped * (config.frameCount - 1));
    },
    destroy() {
      window.removeEventListener('resize', resize);
    },
  };
}
