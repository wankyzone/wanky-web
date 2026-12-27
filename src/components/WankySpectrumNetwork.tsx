"use client";

import { useEffect, useId, useState } from "react";
import { WORLD_COUNTRIES } from "./world-countries";
import styles from "./WankySpectrumNetwork.module.css";

const ANIMATION_DURATION = "24s";
const nigeriaOrigin = { cx: 354, cy: 245 };

const routes = [
  { name: "africa-west", path: "M354 245 C330 228 302 216 278 205", reveal: 0.1 },
  { name: "africa-east", path: "M354 245 C374 232 402 224 420 232", reveal: 0.14 },
  { name: "africa-south", path: "M354 245 C356 280 360 330 354 366", reveal: 0.18 },
  { name: "africa-north", path: "M354 245 C360 198 382 154 398 126", reveal: 0.22 },
  { name: "europe", path: "M354 245 C360 188 376 126 398 86", reveal: 0.3 },
  { name: "asia", path: "M354 245 C430 202 516 158 598 124", reveal: 0.4 },
  { name: "north-america", path: "M354 245 C282 174 194 137 116 116", reveal: 0.5 },
  { name: "south-america", path: "M354 245 C314 292 260 342 226 398", reveal: 0.58 },
  { name: "oceania", path: "M354 245 C438 278 548 322 614 358", reveal: 0.68 },
] as const;

function networkAnimate(
  reduceMotion: boolean,
  values: string,
  keyTimes: string,
  attributeName = "opacity",
) {
  if (reduceMotion) return null;
  return (
    <animate
      attributeName={attributeName}
      values={values}
      keyTimes={keyTimes}
      dur={ANIMATION_DURATION}
      repeatCount="indefinite"
      calcMode="linear"
    />
  );
}

export default function WankySpectrumNetwork() {
  const [reduceMotion, setReduceMotion] = useState(false);
  const instanceId = useId().replaceAll(":", "");
  const spectrumId = `${instanceId}-spectrum`;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.network}
        viewBox="0 0 680 460"
        role="img"
        aria-labelledby={`${instanceId}-title ${instanceId}-description`}
      >
        <title id={`${instanceId}-title`}>Wanky Spectrum global technology network</title>
        <desc id={`${instanceId}-description`}>
          A connected global network spanning Africa, Europe, Asia, North America,
          South America and Oceania.
        </desc>
        <defs>
          <linearGradient id={spectrumId} x1="25" y1="230" x2="650" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#91E3C0" />
            <stop offset="0.24" stopColor="#A8BFFF" />
            <stop offset="0.5" stopColor="#C5A9F5" />
            <stop offset="0.74" stopColor="#F5A6C8" />
            <stop offset="1" stopColor="#F5B8AE" />
          </linearGradient>
          <radialGradient id={`${instanceId}-surface`} cx="45%" cy="38%" r="70%">
            <stop offset="0" stopColor="#f8ffff" stopOpacity="0.95" />
            <stop offset="0.5" stopColor="#d9eaf2" stopOpacity="0.76" />
            <stop offset="1" stopColor="#a9b0cf" stopOpacity="0.52" />
          </radialGradient>
        </defs>

        <g aria-hidden="true">
          <ellipse className={styles.orbit} cx="340" cy="230" rx="320" ry="205" />
          <ellipse className={styles.orbitInner} cx="340" cy="230" rx="280" ry="174" />
        </g>

        <g className={styles.worldMap}>
          {networkAnimate(reduceMotion, "0;0;1;1;1;0.86;1", "0;0.18;0.38;0.87;0.91;0.99;1")}
          <g className={styles.countryFill}>
            {WORLD_COUNTRIES.map((country, index) => (
              <path
                key={index}
                d={country}
                fill={`url(#${instanceId}-surface)`}
              />
            ))}
          </g>
          <g className={styles.countryBorders}>
            {WORLD_COUNTRIES.map((country, index) => (
              <path
                key={index}
                d={country}
              />
            ))}
          </g>
        </g>

        <g className={styles.routes} aria-hidden="true">
          {routes.map((route) => {
            const routeId = `${instanceId}-route-${route.name}`;
            const revealEnd = route.reveal + 0.08;
            return (
              <path
                key={route.name}
                id={routeId}
                className={styles.route}
                d={route.path}
                pathLength="1"
                stroke={`url(#${spectrumId})`}
              >
                {networkAnimate(reduceMotion, "1;1;0;0;0;1;1", `0;${route.reveal};${revealEnd};0.87;0.91;0.99;1`, "stroke-dashoffset")}
                {networkAnimate(reduceMotion, "0;0;0.72;0.72;0.72;0;0", `0;${route.reveal};${revealEnd};0.87;0.91;0.99;1`, "opacity")}
              </path>
            );
          })}
        </g>

        <g aria-hidden="true">
          {[
            { cx: 278, cy: 205, reveal: 0.1 },
            { cx: 420, cy: 232, reveal: 0.14 },
            { cx: 354, cy: 366, reveal: 0.18 },
            { cx: 398, cy: 126, reveal: 0.22 },
            { cx: 398, cy: 86, reveal: 0.3 },
            { cx: 598, cy: 124, reveal: 0.4 },
            { cx: 116, cy: 116, reveal: 0.5 },
            { cx: 226, cy: 398, reveal: 0.58 },
            { cx: 614, cy: 358, reveal: 0.68 },
          ].map((node) => (
            <g key={`${node.cx}-${node.cy}`} className={styles.node} transform={`translate(${node.cx} ${node.cy})`}>
              {networkAnimate(reduceMotion, "0;0;1;1;1;0;0", `0;${node.reveal};${node.reveal + 0.025};0.87;0.91;0.99;1`)}
              <circle className={styles.nodeHalo} r="11" />
              <circle className={styles.nodeCore} r="3.5" />
            </g>
          ))}
        </g>

        <g className={styles.origin} transform={`translate(${nigeriaOrigin.cx} ${nigeriaOrigin.cy})`} aria-label="Network origin">
          {networkAnimate(reduceMotion, "0;1;1;1;1;1;1", "0;0.035;0.08;0.87;0.91;0.99;1")}
          <circle className={styles.originHalo} r="15" />
          <circle className={styles.originCore} r="4" />
        </g>

        {!reduceMotion && (
          <g className={styles.particles} aria-hidden="true">
            {routes.map((route) => {
              const routeId = `${instanceId}-route-${route.name}`;
              const start = Math.max(route.reveal - 0.015, 0);
              const end = route.reveal + 0.08;
              return (
                <circle key={route.name} className={styles.particle} r="2.5">
                  <animateMotion dur={ANIMATION_DURATION} repeatCount="indefinite" keyTimes={`0;${start};${route.reveal};${end};0.87;1`} keyPoints="0;0;0;1;1;1" calcMode="linear">
                    <mpath href={`#${routeId}`} />
                  </animateMotion>
                  <animate
                    attributeName="opacity"
                    values="0;0;1;1;0;0"
                    keyTimes={`0;${start};${route.reveal};${end};0.87;1`}
                    dur={ANIMATION_DURATION}
                    repeatCount="indefinite"
                  />
                </circle>
              );
            })}
          </g>
        )}
      </svg>
    </figure>
  );
}
