"use client";

import { useEffect, useId, useState } from "react";
import { AFRICA_COUNTRIES } from "./africa-geography";
import { WORLD_CONTINENTS } from "./world-geography";
import styles from "./WankySpectrumNetwork.module.css";

const ANIMATION_DURATION = "24s";
const origin = { cx: 318, cy: 194 };

const routeDefinitions = [
  { name: "africa-west", path: "M318 194 C300 188 278 182 258 176", reveal: 0.12 },
  { name: "africa-east", path: "M318 194 C340 206 365 218 390 220", reveal: 0.16 },
  { name: "africa-south", path: "M318 194 C330 248 340 300 346 342", reveal: 0.2 },
  { name: "europe", path: "M318 194 C326 150 362 102 386 88", reveal: 0.32 },
  { name: "asia", path: "M318 194 C392 158 497 125 592 112", reveal: 0.42 },
  { name: "north-america", path: "M318 194 C260 138 178 112 108 112", reveal: 0.52 },
  { name: "south-america", path: "M318 194 C286 242 246 316 219 366", reveal: 0.62 },
  { name: "oceania", path: "M318 194 C407 222 523 302 592 346", reveal: 0.72 },
] as const;

const nodes = [
  { cx: 258, cy: 176, name: "West Africa", reveal: 0.12 },
  { cx: 390, cy: 220, name: "East Africa", reveal: 0.16 },
  { cx: 346, cy: 342, name: "Southern Africa", reveal: 0.2 },
  { cx: 386, cy: 88, name: "Europe", reveal: 0.32 },
  { cx: 592, cy: 112, name: "Asia", reveal: 0.42 },
  { cx: 108, cy: 112, name: "North America", reveal: 0.52 },
  { cx: 219, cy: 366, name: "South America", reveal: 0.62 },
  { cx: 592, cy: 346, name: "Oceania", reveal: 0.72 },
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
        <title id={`${instanceId}-title`}>Wanky Spectrum global network</title>
        <desc id={`${instanceId}-description`}>
          The network begins across Africa at Uyo, Nigeria, then expands across Europe,
          Asia, North America, South America and Oceania.
        </desc>
        <defs>
          <linearGradient id={spectrumId} x1="25" y1="230" x2="650" y2="230" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#91E3C0" />
            <stop offset="0.25" stopColor="#A8BFFF" />
            <stop offset="0.5" stopColor="#C5A9F5" />
            <stop offset="0.75" stopColor="#F5A6C8" />
            <stop offset="1" stopColor="#F5B8AE" />
          </linearGradient>
          <pattern id={dotPatternId} width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2.5" cy="2.5" r="1.7" fill={`url(#${spectrumId})`} />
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
          <circle className={styles.orbit} cx="324" cy="228" r="205" />
          <circle className={styles.orbitInner} cx="324" cy="228" r="174" />
        </g>

        <g className={styles.worldMap}>
          {networkAnimate(reduceMotion, "0;0;1;1;1;0;0", "0;0.24;0.42;0.87;0.91;0.99;1")}
          {WORLD_CONTINENTS.filter((continent) => continent.name !== "Africa").map((continent) => (
            <path
              key={continent.name}
              className={styles.worldContinent}
              d={continent.path}
            />
          ))}
        </g>

        <g className={styles.africaMap}>
          {networkAnimate(reduceMotion, "1;1;1;1;1;0.86;1", "0;0.18;0.42;0.87;0.91;0.99;1")}
          <g className={styles.countryFill}>
            {AFRICA_COUNTRIES.map((country, index) => (
              <use key={country.name} href={`#${instanceId}-country-${index}`} fill={`url(#${spectrumId})`} />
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
          {routeDefinitions.map((route) => {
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
                {networkAnimate(
                  reduceMotion,
                  `1;1;0;0;0;1;1`,
                  `0;${route.reveal};${revealEnd};0.87;0.91;0.99;1`,
                  "stroke-dashoffset",
                )}
                {networkAnimate(
                  reduceMotion,
                  `0;0;0.72;0.72;0.72;0;0`,
                  `0;${route.reveal};${revealEnd};0.87;0.91;0.99;1`,
                  "opacity",
                )}
              </path>
            );
          })}
        </g>

        <g aria-hidden="true">
          {nodes.map((node) => (
            <g key={node.name} className={styles.node} transform={`translate(${node.cx} ${node.cy})`}>
              {networkAnimate(reduceMotion, `0;0;1;1;1;0;0`, `0;${node.reveal};${node.reveal + 0.025};0.87;0.91;0.99;1`)}
              <circle className={styles.nodeHalo} r="12" />
              <circle className={styles.nodeCore} r="3.5" />
            </g>
          ))}
          <g className={styles.origin} transform={`translate(${origin.cx} ${origin.cy})`}>
            {networkAnimate(reduceMotion, "0;1;1;1;1;1;1", "0;0.06;0.12;0.87;0.91;0.99;1")}
            <circle className={styles.originHalo} r="18" />
            <circle className={styles.originCore} r="5" />
          </g>
        </g>

        <g className={styles.originLabel} aria-label="Uyo, Nigeria">
          {networkAnimate(reduceMotion, "0;0;1;1;1;0.9;1", "0;0.06;0.12;0.87;0.91;0.99;1")}
          <text x="332" y="190">Uyo</text>
          <text className={styles.originSubtext} x="332" y="204">Nigeria</text>
        </g>

        {!reduceMotion && (
          <g className={styles.particles} aria-hidden="true">
            {routeDefinitions.map((route) => {
              const routeId = `${instanceId}-route-${route.name}`;
              const start = Math.max(route.reveal - 0.015, 0);
              const end = route.reveal + 0.08;
              return (
                <circle key={route.name} className={styles.particle} r="3">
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
