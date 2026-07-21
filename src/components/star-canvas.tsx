import { createEffect, onCleanup, type VoidComponent } from 'solid-js';
import {
  baseVelocity,
  fadeInSpeed,
  normalAcceleration,
  rotateSpeed,
  starCount,
  teleportAcceleration,
  teleportRotateSpeed,
  travelMode,
} from '../App';

export type TravelMode = 'normal' | 'teleport';

type Props = {
  travelMode?: TravelMode;
};

export const StarCanvas: VoidComponent<Props> = (props) => {
  let canvas!: HTMLCanvasElement;
  let ctx: CanvasRenderingContext2D;

  let centerX: number;
  let centerY: number;
  let halfDiagonal: number;
  let diagonal: number;

  // Settings: travel mode
  let localTravelMode: TravelMode = 'normal';

  createEffect(function handleTravelModeChange() {
    localTravelMode = travelMode();
  });

  // Settings: normal acceleration
  let localNormalAcceleration = normalAcceleration();

  createEffect(function handleNormalAccelerationChange() {
    localNormalAcceleration = normalAcceleration();
  });

  // Settings: teleport acceleration
  let localTeleportAcceleration = teleportAcceleration();

  createEffect(function handleTeleportAccelerationChange() {
    localTeleportAcceleration = teleportAcceleration();
  });

  // Settings: rotate speed
  let localRotateSpeed = rotateSpeed();

  createEffect(function handleRotateSpeedChange() {
    localRotateSpeed = rotateSpeed();
  });

  // Settings: rotate speed
  let localTeleportRotateSpeed = teleportRotateSpeed();

  createEffect(function handleTeleportRotateSpeedChange() {
    localTeleportRotateSpeed = teleportRotateSpeed();
  });

  // Settings: base velocity
  let localBaseVelocity = baseVelocity();

  createEffect(function handleBaseVelocityChange() {
    localBaseVelocity = baseVelocity();
  });

  // Settings: how much star's opacity turns from 0 to 1
  let localFadeInSpeed = fadeInSpeed();

  createEffect(function handleFadeInSpeedChange() {
    localFadeInSpeed = fadeInSpeed();
  });

  // Stars
  type Star = {
    x: number;
    y: number;
    radius: number;
    alpha: number;
    cosAngle: number;
    sinAngle: number;
    velocity: number;
  };

  let stars: Star[] = [];

  const generateNewStar = (): Star => {
    const angle = Math.random() * Math.PI * 2;
    const cosAngle = Math.cos(angle);
    const sinAngle = Math.sin(angle);

    const distanceToCenter = Math.random() * halfDiagonal;
    const x = cosAngle * distanceToCenter;
    const y = sinAngle * distanceToCenter;

    let velocity = localBaseVelocity + Math.random() * 15;
    if (localTravelMode === 'teleport') {
      velocity *= 2;
    }

    return {
      x,
      y,
      radius: Math.random() * 2 + 1,
      alpha: 0,
      cosAngle,
      sinAngle,
      velocity,
    };
  };

  let localStarCount = starCount();

  const generateRandomStars = () => {
    for (let i = 0; i < localStarCount; i++) {
      stars.push(generateNewStar());
    }
  };

  // Handle star count change
  createEffect(() => {
    localStarCount = starCount();
  });

  // Recycle old star out of canvas into new star and add or remove stars if star count change
  createEffect(function recycleStars() {
    const intervalId = setInterval(() => {
      const starCountDifference = localStarCount - stars.length;

      // If user reduce star count settings, not recycle star anymore
      if (starCountDifference < 0) {
        stars = stars.filter(
          (star) =>
            !(
              star.x < -halfDiagonal ||
              star.x > halfDiagonal ||
              star.y < -halfDiagonal ||
              star.y > halfDiagonal
            ),
        );
      } else {
        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          if (
            star.x < -halfDiagonal ||
            star.x > halfDiagonal ||
            star.y < -halfDiagonal ||
            star.y > halfDiagonal
          ) {
            stars[i] = generateNewStar();
          }
        }
      }

      for (let j = stars.length; j < localStarCount; j++) {
        stars.push(generateNewStar());
      }
    }, 500);

    onCleanup(() => {
      clearInterval(intervalId);
    });
  });

  let paintOverOpacity = 1;

  // Handle travel mode
  createEffect(function handleTravelModeChange() {
    if (props.travelMode === 'teleport') {
      localTravelMode = 'teleport';
      paintOverOpacity = 0.05;
      for (const star of stars) {
        star.velocity *= 2;
        star.alpha *= 0.2;
      }
    } else {
      localTravelMode = 'normal';
      for (const star of stars) {
        star.alpha *= 1.5;
      }
    }
  });

  // Draw
  const endAngle = Math.PI * 2;

  let rotate = 0;

  let lastTimestamp = performance.now();

  const draw = () => {
    const now = performance.now();
    const deltaTime = (now - lastTimestamp) / 1000; // In second
    lastTimestamp = now;

    if (localTravelMode === 'normal') {
      if (paintOverOpacity < 1) {
        paintOverOpacity += 0.5 * deltaTime;
      }

      rotate += localRotateSpeed * deltaTime;

      for (const star of stars) {
        star.velocity *= 1 + localNormalAcceleration * deltaTime;
      }
    } else if (localTravelMode === 'teleport') {
      rotate += localTeleportRotateSpeed * deltaTime;

      for (const star of stars) {
        star.velocity *= 1 + localTeleportAcceleration * deltaTime;
      }
    }

    ctx.fillStyle = `hsl(0deg 0% 0% / ${paintOverOpacity})`;
    ctx.fillRect(-halfDiagonal, -halfDiagonal, diagonal, diagonal);

    ctx.save();
    ctx.rotate(rotate);
    for (const star of stars) {
      star.x += star.cosAngle * (star.velocity * deltaTime);
      star.y += star.sinAngle * (star.velocity * deltaTime);
      star.alpha += localFadeInSpeed * deltaTime;

      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${star.alpha})`;
      ctx.arc(star.x, star.y, star.radius, 0, endAngle);
      ctx.fill();
    }
    ctx.restore();

    requestAnimationFrame(draw);
  };

  // Setup canvas
  createEffect(function setupCanvas() {
    const dpr = window.devicePixelRatio;
    const { width, height } = canvas.getBoundingClientRect();
    canvas.width = width * dpr;
    canvas.height = height * dpr;

    const context = canvas.getContext('2d');
    if (!context) return;
    context.scale(dpr, dpr);

    ctx = context;
    centerX = width / 2;
    centerY = height / 2;
    halfDiagonal = Math.sqrt(centerX ** 2 + centerY ** 2);
    diagonal = halfDiagonal * 2;

    generateRandomStars();

    ctx.translate(centerX, centerY);
    draw();
  });

  return (
    <canvas ref={canvas} class="absolute z-0 w-screen h-screen bg-black" />
  );
};
