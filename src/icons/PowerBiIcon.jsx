import * as React from "react";
const PowerBiIcon = (props) => (
  <svg
    width="630px"
    height="630px"
    viewBox="0 0 630 630"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    {...props}
  >
    <title>{"PBI Logo"}</title>
    <desc>{"Created with Sketch."}</desc>
    <defs>
      <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-1">
        <stop stopColor="#EBBB14" offset="0%" />
        <stop stopColor="#B25400" offset="100%" />
      </linearGradient>
      <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-2">
        <stop stopColor="#F9E583" offset="0%" />
        <stop stopColor="#DE9800" offset="100%" />
      </linearGradient>
      <path
        d="M346,604 L346,630 L320,630 L153,630 C138.640597,630 127,618.359403 127,604 L127,183 C127,168.640597 138.640597,157 153,157 L320,157 C334.359403,157 346,168.640597 346,183 L346,604 Z"
        id="path-3"
      />
      <filter
        x="-9.1%"
        y="-6.3%"
        width="136.5%"
        height="116.9%"
        filterUnits="objectBoundingBox"
        id="filter-4"
      >
        <feOffset
          dx={20}
          dy={10}
          in="SourceAlpha"
          result="shadowOffsetOuter1"
        />
        <feGaussianBlur
          stdDeviation={10}
          in="shadowOffsetOuter1"
          result="shadowBlurOuter1"
        />
        <feColorMatrix
          values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.0530211976 0"
          type="matrix"
          in="shadowBlurOuter1"
        />
      </filter>
      <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="linearGradient-5">
        <stop stopColor="#F9E68B" offset="0%" />
        <stop stopColor="#F3CD32" offset="100%" />
      </linearGradient>
    </defs>
    <g
      id="PBI-Logo"
      stroke="none"
      strokeWidth={1}
      fill="none"
      fillRule="evenodd"
    >
      <g id="Group" transform="translate(77.500000, 0.000000)">
        <rect
          id="Rectangle"
          fill="url(#linearGradient-1)"
          x={256}
          y={0}
          width={219}
          height={630}
          rx={26}
        />
        <g id="Combined-Shape">
          <use
            fill="black"
            fillOpacity={1}
            filter="url(#filter-4)"
            xlinkHref="#path-3"
          />
          <use
            fill="url(#linearGradient-2)"
            fillRule="evenodd"
            xlinkHref="#path-3"
          />
        </g>
        <path
          d="M219,604 L219,630 L193,630 L26,630 C11.6405965,630 1.75851975e-15,618.359403 0,604 L0,341 C-1.75851975e-15,326.640597 11.6405965,315 26,315 L193,315 C207.359403,315 219,326.640597 219,341 L219,604 Z"
          id="Combined-Shape"
          fill="url(#linearGradient-5)"
        />
      </g>
    </g>
  </svg>
);
export default PowerBiIcon;
