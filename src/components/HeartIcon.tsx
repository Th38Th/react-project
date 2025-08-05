import * as React from "react";
import "./BaseIcon.css";

const HeartIcon = ({ width = 24, height = 24, ...props }) => (
  <svg
    className="base-icon"
    viewBox="0 0 18.381695 17.375599"
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    {...props}
  >
    <g transform="translate(-63.089777,-66.284391)">
      <path
        d="m 66.926687,66.786932 c -0.757377,-0.02699 -1.49039,0.203377 -2.116145,0.800099 -2.904353,2.769604 -0.707367,7.777779 7.467132,15.573017 -2.67e-4,0.0019 0.0056,-0.0019 0.0059,0 C 80.458073,75.36481 82.655058,70.356635 79.750705,67.587031 77.24769,65.200144 73.052337,68.66438 72.281618,71.095156 71.70358,69.272074 69.198849,66.867895 66.92672,66.786932 Z"
        style={{
          fillOpacity: 1,
          strokeWidth: 1,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          strokeDasharray: "none",
          strokeOpacity: 1,
          paintOrder: "normal",
        }}
      />
    </g>
  </svg>
);

export default HeartIcon;
