import { useId } from "react";
import styles from "./WankySpectrumNetwork.module.css";

const africaOutline =
  "M310 65 C286 63 266 71 249 80 C231 88 218 101 209 117 C197 131 192 147 198 160 C203 174 214 178 224 181 C219 192 222 203 233 209 C241 214 249 214 256 216 C256 229 263 237 270 247 C268 266 274 284 281 301 C287 319 297 337 307 353 C317 371 325 388 338 399 C346 388 349 374 352 359 C357 343 368 332 368 316 C367 299 360 288 366 272 C376 257 382 243 386 227 C400 220 411 211 422 201 C434 192 442 180 437 170 C428 161 416 163 407 155 C401 144 392 140 383 136 C378 124 370 115 360 108 C359 95 353 84 343 75 C333 68 323 64 310 65 Z";

type NetworkNodeProps = {
  className: string;
  cx: number;
  cy: number;
};

function NetworkNode({ className, cx, cy }: NetworkNodeProps) {
  return (
    <g
      className={`${styles.node} ${className}`}
      transform={`translate(${cx} ${cy})`}
    >
      <circle className={styles.nodeHalo} r="12" />
      <circle className={styles.nodeCore} r="3.5" />
    </g>
  );
}

export default function WankySpectrumNetwork() {
  const instanceId = useId().replaceAll(":", "");
  const spectrumId = `${instanceId}-spectrum`;
  const dotPatternId = `${instanceId}-dots`;
  const africaMaskId = `${instanceId}-africa`;
  const routeIds = [
    `${instanceId}-route-north`,
    `${instanceId}-route-west`,
    `${instanceId}-route-east`,
    `${instanceId}-route-south`,
  ];

  return (
    <figure className={styles.figure}>
      <svg
        className={styles.network}
        viewBox="0 0 680 460"
        role="img"
        aria-labelledby={`${instanceId}-title`}
        aria-describedby={`${instanceId}-description`}
      >
        <title id={`${instanceId}-title`}>Wanky Spectrum Network</title>
        <desc id={`${instanceId}-description`}>
          An animated dotted illustration of Africa connecting to a wider
          network. This is a brand visual, not a map of live services.
        </desc>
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
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="2.5"
              cy="2.5"
              r="1.8"
              fill={`url(#${spectrumId})`}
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
            <path d={africaOutline} fill="white" />
            <path
              d="M483 329 C490 339 494 350 492 363 C489 378 484 390 480 398 C476 388 476 377 478 364 C478 350 478 338 483 329 Z"
              fill="white"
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

        <rect
          className={styles.continentDots}
          x="180"
          y="45"
          width="300"
          height="370"
          fill={`url(#${dotPatternId})`}
          mask={`url(#${africaMaskId})`}
        />

        <g className={styles.routes} aria-hidden="true">
          <path
            id={routeIds[0]}
            className={`${styles.route} ${styles.routeNorth}`}
            d="M320 95 C359 53 398 42 438 52 C477 62 498 47 535 35 C570 24 604 40 643 24"
            pathLength="1"
            stroke={`url(#${spectrumId})`}
          />
          <path
            id={routeIds[1]}
            className={`${styles.route} ${styles.routeWest}`}
            d="M221 187 C173 178 147 149 108 157 C76 164 57 149 29 128"
            pathLength="1"
            stroke={`url(#${spectrumId})`}
          />
          <path
            id={routeIds[2]}
            className={`${styles.route} ${styles.routeEast}`}
            d="M388 218 C432 193 462 207 494 217 C537 231 577 226 631 199"
            pathLength="1"
            stroke={`url(#${spectrumId})`}
          />
          <path
            id={routeIds[3]}
            className={`${styles.route} ${styles.routeSouth}`}
            d="M337 348 C380 371 417 390 463 381 C513 371 550 344 612 363"
            pathLength="1"
            stroke={`url(#${spectrumId})`}
          />
        </g>

        <g aria-hidden="true">
          <NetworkNode className={styles.nodeOne} cx={310} cy={70} />
          <NetworkNode className={styles.nodeTwo} cx={224} cy={181} />
          <NetworkNode className={styles.nodeThree} cx={355} cy={112} />
          <NetworkNode className={styles.nodeFour} cx={386} cy={227} />
          <NetworkNode className={styles.nodeFive} cx={338} cy={354} />
          <NetworkNode className={styles.nodeSix} cx={535} cy={35} />
          <NetworkNode className={styles.nodeSeven} cx={631} cy={199} />
          <NetworkNode className={styles.nodeEight} cx={612} cy={363} />
          <NetworkNode className={styles.nodeNine} cx={29} cy={128} />
        </g>

        <g className={styles.particles} aria-hidden="true">
          <circle className={styles.particle} r="3.5">
            <animateMotion
              dur="18s"
              repeatCount="indefinite"
              keyPoints="0;0;1;1"
              keyTimes="0;0.42;0.72;1"
              calcMode="linear"
            >
              <mpath href={`#${routeIds[0]}`} />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.4;0.42;0.7;0.74;1"
              dur="18s"
              repeatCount="indefinite"
            />
          </circle>
          <circle className={styles.particle} r="3">
            <animateMotion
              dur="18s"
              repeatCount="indefinite"
              keyPoints="0;0;1;1"
              keyTimes="0;0.47;0.74;1"
              calcMode="linear"
            >
              <mpath href={`#${routeIds[2]}`} />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.45;0.47;0.72;0.76;1"
              dur="18s"
              repeatCount="indefinite"
            />
          </circle>
          <circle className={styles.particle} r="3">
            <animateMotion
              dur="18s"
              repeatCount="indefinite"
              keyPoints="0;0;1;1"
              keyTimes="0;0.52;0.79;1"
              calcMode="linear"
            >
              <mpath href={`#${routeIds[3]}`} />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;0;1;1;0;0"
              keyTimes="0;0.5;0.52;0.77;0.81;1"
              dur="18s"
              repeatCount="indefinite"
            />
          </circle>
        </g>

        <g className={styles.symbols} aria-hidden="true">
          <path
            className={styles.symbolOne}
            d="M504 132 L516 151 L528 140 L540 151 L552 132"
          />
          <path
            className={styles.symbolTwo}
            d="M76 287 L88 306 L100 295 L112 306 L124 287"
          />
          <path
            className={styles.symbolThree}
            d="M526 285 L538 304 L550 293 L562 304 L574 285"
          />
        </g>
      </svg>
      <figcaption className={styles.caption}>
        <span>Wanky Spectrum Network</span>
        <span>Illustrative · not live data</span>
      </figcaption>
    </figure>
  );
}
