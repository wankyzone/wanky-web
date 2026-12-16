import { useId } from "react";
import { AFRICA_COUNTRIES } from "./africa-geography";
import styles from "./WankySpectrumNetwork.module.css";

const ANIMATION_DURATION = "24s";
const routeDefinitions = [
  {
    name: "north",
    path: "M408 79 C420 60 428 47 448 43 C483 35 508 48 540 36 C573 24 607 31 643 24",
    drawStart: 0.42,
    drawEnd: 0.55,
    travelStart: 0.57,
    travelEnd: 0.72,
  },
  {
    name: "west",
    path: "M171 156 C149 151 130 153 108 157 C76 164 57 149 29 128",
    drawStart: 0.45,
    drawEnd: 0.58,
    travelStart: 0.6,
    travelEnd: 0.75,
  },
  {
    name: "east",
    path: "M436 244 C454 226 470 213 494 217 C537 231 577 226 631 199",
    drawStart: 0.48,
    drawEnd: 0.61,
    travelStart: 0.63,
    travelEnd: 0.78,
  },
  {
    name: "south",
    path: "M346 411 C367 426 395 432 427 426 C474 417 511 410 550 398 C574 394 593 400 612 403",
    drawStart: 0.51,
    drawEnd: 0.64,
    travelStart: 0.66,
    travelEnd: 0.81,
  },
] as const;

type NetworkNodeProps = {
  cx: number;
  cy: number;
  revealStart: number;
};

function NetworkNode({ cx, cy, revealStart }: NetworkNodeProps) {
  const revealEnd = revealStart + 0.025;

  return (
    <g className={styles.node} transform={`translate(${cx} ${cy})`}>
      <animate
        attributeName="opacity"
        values="0;0;1;1;1;0;0"
        keyTimes={`0;${revealStart};${revealEnd};0.87;0.91;0.99;1`}
        keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
        calcMode="spline"
        dur={ANIMATION_DURATION}
        repeatCount="indefinite"
      />
      <circle className={styles.nodeHalo} r="12">
        <animate
          attributeName="opacity"
          values="0.16;0.16;0.5;0.24;0.44;0.2;0.16;0.16"
          keyTimes="0;0.2;0.4;0.52;0.64;0.76;0.91;1"
          keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
          calcMode="spline"
          dur={ANIMATION_DURATION}
          repeatCount="indefinite"
        />
      </circle>
      <circle className={styles.nodeCore} r="3.5" />
    </g>
  );
}

export default function WankySpectrumNetwork() {
  const instanceId = useId().replaceAll(":", "");
  const spectrumId = `${instanceId}-spectrum`;
  const dotPatternId = `${instanceId}-dots`;
  const africaMaskId = `${instanceId}-africa`;

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.network}
        viewBox="0 0 680 460"
        role="img"
        aria-labelledby={`${instanceId}-title`}
      >
        <title id={`${instanceId}-title`}>Wanky Spectrum Network</title>
        <defs>
          <linearGradient
            id={spectrumId}
            x1="170"
            y1="250"
            x2="510"
            y2="250"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#91E3C0" />
            <stop offset="0.25" stopColor="#A8BFFF" />
            <stop offset="0.5" stopColor="#C5A9F5" />
            <stop offset="0.75" stopColor="#F5A6C8" />
            <stop offset="1" stopColor="#F5B8AE" />
          </linearGradient>
          <pattern
            id={dotPatternId}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="2.5"
              cy="2.5"
              r="2"
              fill={`url(#${spectrumId})`}
              stroke="white"
              strokeOpacity="0.35"
              strokeWidth="0.45"
            />
          </pattern>
          {AFRICA_COUNTRIES.map((country, index) => (
            <path
              key={country.name}
              id={`${instanceId}-country-${index}`}
              d={country.path}
            />
          ))}
          <mask
            id={africaMaskId}
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="680"
            height="460"
          >
            <rect width="680" height="460" fill="black" />
            {AFRICA_COUNTRIES.map((country, index) => (
              <use
                key={country.name}
                href={`#${instanceId}-country-${index}`}
                fill="white"
              />
            ))}
          </mask>
        </defs>

        <g aria-hidden="true">
          <circle className={styles.orbit} cx="324" cy="228" r="205" />
          <circle className={styles.orbitInner} cx="324" cy="228" r="174" />
          <path
            className={styles.backgroundArc}
            d="M74 206 C131 57 310 15 446 66"
          />
          <path
            className={styles.backgroundArc}
            d="M131 391 C258 462 452 423 540 328"
          />
        </g>

        <g className={styles.continentDots}>
          <animate
            attributeName="opacity"
            values="0;0;1;1;1;0;0"
            keyTimes="0;0.07;0.26;0.87;0.91;0.99;1"
            keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
            calcMode="spline"
            dur={ANIMATION_DURATION}
            repeatCount="indefinite"
          />
          <g className={styles.countryFill}>
            {AFRICA_COUNTRIES.map((country, index) => (
              <use
                key={country.name}
                href={`#${instanceId}-country-${index}`}
                fill={`url(#${spectrumId})`}
              />
            ))}
          </g>
          <g className={styles.countryBorders}>
            {AFRICA_COUNTRIES.map((country, index) => (
              <use
                key={country.name}
                href={`#${instanceId}-country-${index}`}
              />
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
          <g className={styles.coastline}>
            {AFRICA_COUNTRIES.map((country, index) => (
              <use
                key={country.name}
                href={`#${instanceId}-country-${index}`}
              />
            ))}
          </g>
        </g>

        <g className={styles.routes} aria-hidden="true">
          {routeDefinitions.map((route) => {
            const routeId = `${instanceId}-route-${route.name}`;

            return (
              <path
                key={route.name}
                id={routeId}
                className={styles.route}
                d={route.path}
                pathLength="1"
                stroke={`url(#${spectrumId})`}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="1;1;0;0;0;1;1"
                  keyTimes={`0;${route.drawStart};${route.drawEnd};0.87;0.91;0.99;1`}
                  keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
                  calcMode="spline"
                  dur={ANIMATION_DURATION}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;0;0.68;0.68;0.68;0;0"
                  keyTimes={`0;${route.drawStart};${route.drawEnd};0.87;0.91;0.99;1`}
                  keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
                  calcMode="spline"
                  dur={ANIMATION_DURATION}
                  repeatCount="indefinite"
                />
              </path>
            );
          })}
        </g>

        <g aria-hidden="true">
          <NetworkNode cx={408} cy={79} revealStart={0.25} />
          <NetworkNode cx={171} cy={156} revealStart={0.29} />
          <NetworkNode cx={272} cy={201} revealStart={0.33} />
          <NetworkNode cx={331} cy={260} revealStart={0.37} />
          <NetworkNode cx={436} cy={244} revealStart={0.41} />
          <NetworkNode cx={346} cy={411} revealStart={0.45} />
          <NetworkNode cx={487} cy={338} revealStart={0.49} />
          <NetworkNode cx={643} cy={24} revealStart={0.53} />
          <NetworkNode cx={29} cy={128} revealStart={0.57} />
          <NetworkNode cx={631} cy={199} revealStart={0.61} />
          <NetworkNode cx={612} cy={403} revealStart={0.65} />
        </g>

        <g className={styles.particles} aria-hidden="true">
          {routeDefinitions.map((route) => {
            const routeId = `${instanceId}-route-${route.name}`;
            const travelFadeStart = route.travelStart - 0.015;
            const travelFadeEnd = route.travelEnd + 0.025;

            return (
              <circle
                key={route.name}
                className={styles.particle}
                r="3"
                opacity="0"
              >
                <animateMotion
                  dur={ANIMATION_DURATION}
                  repeatCount="indefinite"
                  keyPoints="0;0;0;1;1;1"
                  keyTimes={`0;${travelFadeStart};${route.travelStart};${route.travelEnd};${travelFadeEnd};1`}
                  calcMode="linear"
                >
                  <mpath href={`#${routeId}`} />
                </animateMotion>
                <animate
                  attributeName="opacity"
                  values="0;0;1;1;0;0;0"
                  keyTimes={`0;${travelFadeStart};${route.travelStart};${route.travelEnd};${travelFadeEnd};0.99;1`}
                  keySplines="0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1;0.42 0 0.58 1"
                  calcMode="spline"
                  dur={ANIMATION_DURATION}
                  repeatCount="indefinite"
                />
              </circle>
            );
          })}
        </g>

        <g className={styles.symbols} aria-hidden="true">
          <path
            className={styles.symbolOne}
            d="M504 132 L516 151 L528 140 L540 151 L552 132"
          >
            <animate
              attributeName="opacity"
              values="0;0;0.68;0.68;0;0"
              keyTimes="0;0.43;0.52;0.88;0.99;1"
              dur={ANIMATION_DURATION}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;0 0;0 -3;0 0;0 2;0 0"
              keyTimes="0;0.43;0.55;0.74;0.84;1"
              dur={ANIMATION_DURATION}
              repeatCount="indefinite"
            />
          </path>
          <path
            className={styles.symbolTwo}
            d="M76 287 L88 306 L100 295 L112 306 L124 287"
          >
            <animate
              attributeName="opacity"
              values="0;0;0.58;0.58;0;0"
              keyTimes="0;0.46;0.55;0.88;0.99;1"
              dur={ANIMATION_DURATION}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;0 0;0 2;0 0;0 -3;0 0"
              keyTimes="0;0.46;0.58;0.77;0.86;1"
              dur={ANIMATION_DURATION}
              repeatCount="indefinite"
            />
          </path>
          <path
            className={styles.symbolThree}
            d="M526 285 L538 304 L550 293 L562 304 L574 285"
          >
            <animate
              attributeName="opacity"
              values="0;0;0.58;0.58;0;0"
              keyTimes="0;0.49;0.58;0.88;0.99;1"
              dur={ANIMATION_DURATION}
              repeatCount="indefinite"
            />
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0 0;0 0;0 -2;0 0;0 3;0 0"
              keyTimes="0;0.49;0.61;0.8;0.88;1"
              dur={ANIMATION_DURATION}
              repeatCount="indefinite"
            />
          </path>
        </g>
      </svg>
    </figure>
  );
}
