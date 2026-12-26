"use client";

import { useEffect, useId, useState } from "react";
import { AFRICA_COUNTRIES } from "./africa-geography";
import { WORLD_CONTINENTS } from "./world-geography";
import styles from "./WankySpectrumNetwork.module.css";

const ANIMATION_DURATION = "24s";

const routes = [
  { name: "africa-east", path: "M338 205 C365 210 392 221 420 232", reveal: 0.14 },
  { name: "africa-south", path: "M338 205 C348 256 356 310 354 366", reveal: 0.18 },
  { name: "europe", path: "M338 205 C348 151 374 105 398 86", reveal: 0.28 },
  { name: "asia", path: "M338 205 C420 168 516 132 598 124", reveal: 0.38 },
  { name: "north-america", path: "M338 205 C272 144 194 116 116 116", reveal: 0.48 },
  { name: "south-america", path: "M338 205 C303 258 260 342 226 398", reveal: 0.58 },
  { name: "oceania", path: "M338 205 C430 250 548 322 614 358", reveal: 0.68 },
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
  const dotPatternId = `${instanceId}-dots`;
  const africaMaskId = `${instanceId}-africa`;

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
          <pattern id={dotPatternId} width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill={`url(#${spectrumId})`} />
          </pattern>
          {AFRICA_COUNTRIES.map((country, index) => (
            <path key={country.name} id={`${instanceId}-country-${index}`} d={country.path} />
          ))}
          <mask id={africaMaskId} maskUnits="userSpaceOnUse" x="150" y="35" width="380" height="390">
            <rect x="150" y="35" width="380" height="390" fill="black" />
            {AFRICA_COUNTRIES.map((country, index) => (
              <use key={country.name} href={`#${instanceId}-country-${index}`} fill="white" />
            ))}
          </mask>
        </defs>

        <g aria-hidden="true">
          <ellipse className={styles.orbit} cx="340" cy="230" rx="320" ry="205" />
          <ellipse className={styles.orbitInner} cx="340" cy="230" rx="280" ry="174" />
        </g>

        <g className={styles.worldMap}>
          {networkAnimate(reduceMotion, "0;0;1;1;1;0.86;1", "0;0.18;0.38;0.87;0.91;0.99;1")}
          {WORLD_CONTINENTS.filter((continent) => continent.name !== "Africa").map((continent) => (
            <g key={continent.name}>
              <path
                className={styles.worldContinent}
                d={continent.path}
                fill={`url(#${instanceId}-surface)`}
              />
              {continent.name !== "Japan" && continent.name !== "Greenland" && (
                <path
                  className={styles.worldContour}
                  d={continent.path
                    .replaceAll(" C", " L")
                    .replaceAll(" M", " M")}
                />
              )}
            </g>
          ))}
        </g>

        <g className={styles.africaMap}>
          {networkAnimate(reduceMotion, "1;1;1;1;1;0.86;1", "0;0.12;0.38;0.87;0.91;0.99;1")}
          <g className={styles.countryFill}>
            {AFRICA_COUNTRIES.map((country, index) => (
              <use key={country.name} href={`#${instanceId}-country-${index}`} fill={`url(#${instanceId}-surface)`} />
            ))}
          </g>
          <g className={styles.countryBorders}>
            {AFRICA_COUNTRIES.map((country, index) => (
              <use key={country.name} href={`#${instanceId}-country-${index}`} />
            ))}
          </g>
          <rect
            x="150"
            y="35"
            width="380"
            height="390"
            fill={`url(#${dotPatternId})`}
            mask={`url(#${africaMaskId})`}
          />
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
            { cx: 420, cy: 232, reveal: 0.14 },
            { cx: 354, cy: 366, reveal: 0.18 },
            { cx: 398, cy: 86, reveal: 0.28 },
            { cx: 598, cy: 124, reveal: 0.38 },
            { cx: 116, cy: 116, reveal: 0.48 },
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
