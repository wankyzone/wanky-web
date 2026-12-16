import { useId } from "react";
import styles from "./WankySpectrumNetwork.module.css";

const africaOutline =
  "M310 65 C286 63 266 71 249 80 C231 88 218 101 209 117 C197 131 192 147 198 160 C203 174 214 178 224 181 C219 192 222 203 233 209 C241 214 249 214 256 216 C256 229 263 237 270 247 C268 266 274 284 281 301 C287 319 297 337 307 353 C317 371 325 388 338 399 C346 388 349 374 352 359 C357 343 368 332 368 316 C367 299 360 288 366 272 C376 257 382 243 386 227 C400 220 411 211 422 201 C434 192 442 180 437 170 C428 161 416 163 407 155 C401 144 392 140 383 136 C378 124 370 115 360 108 C359 95 353 84 343 75 C333 68 323 64 310 65 Z";
const madagascarOutline =
  "M483 329 C490 339 494 350 492 363 C489 378 484 390 480 398 C476 388 476 377 478 364 C478 350 478 338 483 329 Z";

const ANIMATION_DURATION = "24s";
const routeDefinitions = [
  {
    name: "north",
    path: "M309 50 C359 53 398 42 438 52 C477 62 498 47 535 35 C570 24 604 40 643 24",
    drawStart: 0.42,
    drawEnd: 0.55,
    travelStart: 0.57,
    travelEnd: 0.72,
  },
  {
    name: "west",
    path: "M213 175 C173 178 147 149 108 157 C76 164 57 149 29 128",
    drawStart: 0.45,
    drawEnd: 0.58,
    travelStart: 0.6,
    travelEnd: 0.75,
  },
  {
    name: "east",
    path: "M394 226 C432 193 462 207 494 217 C537 231 577 226 631 199",
    drawStart: 0.48,
    drawEnd: 0.61,
    travelStart: 0.63,
    travelEnd: 0.78,
  },
  {
    name: "south",
    path: "M341 368 C380 371 417 390 463 381 C513 371 550 344 612 363",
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
            x1="185"
            y1="360"
            x2="580"
            y2="80"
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
            <path
              d={africaOutline}
              fill="white"
              transform="translate(-38 -28) scale(1.12)"
            />
            <path
              d={madagascarOutline}
              fill="white"
              transform="translate(-38 -28) scale(1.12)"
            />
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
          <rect
            x="160"
            y="25"
            width="370"
            height="420"
            fill={`url(#${dotPatternId})`}
            mask={`url(#${africaMaskId})`}
          />
          <path
            d={africaOutline}
            fill="none"
            stroke={`url(#${spectrumId})`}
            strokeWidth="1.25"
            strokeOpacity="0.48"
            transform="translate(-38 -28) scale(1.12)"
          />
          <path
            d={madagascarOutline}
            fill="none"
            stroke={`url(#${spectrumId})`}
            strokeWidth="1.1"
            strokeOpacity="0.4"
            transform="translate(-38 -28) scale(1.12)"
          />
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
          <NetworkNode cx={309} cy={50} revealStart={0.25} />
          <NetworkNode cx={213} cy={175} revealStart={0.29} />
          <NetworkNode cx={360} cy={97} revealStart={0.33} />
          <NetworkNode cx={394} cy={226} revealStart={0.37} />
          <NetworkNode cx={341} cy={368} revealStart={0.41} />
          <NetworkNode cx={535} cy={35} revealStart={0.47} />
          <NetworkNode cx={631} cy={199} revealStart={0.52} />
          <NetworkNode cx={612} cy={363} revealStart={0.57} />
          <NetworkNode cx={29} cy={128} revealStart={0.62} />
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
