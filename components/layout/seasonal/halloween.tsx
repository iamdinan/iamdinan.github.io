import type { SeasonDesign } from "./design";

/** Drifting autumn leaves and a smiling pumpkin. */
export const halloween: SeasonDesign = {
  items: {
    motion: "fall",
    shape: (
      <>
        <path
          fill="currentColor"
          d="M12 1C18 5.5 20 10.5 18 15c-1.1 2.4-3.1 3.8-5.2 4.2V23h-1.6v-3.8C9.1 18.8 7.1 17.4 6 15 4 10.5 6 5.5 12 1Z"
        />
        {/* Veins */}
        <path
          fill="none"
          stroke="black"
          strokeOpacity="0.35"
          d="M12 5V19M12 11L15.5 8.5M12 11L8.5 8.5M12 15.5L16 13M12 15.5L8 13"
        />
      </>
    ),
    colors: ["var(--color-orange)", "#f5c04a", "#c9521f"],
    count: 30,
    size: [12, 20],
    opacity: [0.3, 0.6],
    tilt: 90,
  },
  corner: (
    <>
      {/* Cord it hangs from */}
      <path d="M60 0 V48" stroke="#8a6a45" strokeWidth="3" />
      {/* Stem and leaf */}
      <path d="M54 56 Q55 46 60 44 Q66 46 66 56 Z" fill="#4c7a34" />
      <path d="M64 51 Q74 40 87 46 Q79 57 64 51 Z" fill="#6a9e48" />
      {/* Ribs, from the outside in */}
      <ellipse cx="33" cy="88" rx="20" ry="29" fill="#d9652b" />
      <ellipse cx="87" cy="88" rx="20" ry="29" fill="#d9652b" />
      <ellipse cx="45" cy="88" rx="20" ry="33" fill="#ea7a37" />
      <ellipse cx="75" cy="88" rx="20" ry="33" fill="#ea7a37" />
      <ellipse cx="60" cy="88" rx="17" ry="35" fill="#f58f49" />
      {/* Eyes, with a glint in each */}
      <g fill="#3a1d10">
        <ellipse cx="45" cy="84" rx="4.5" ry="6" />
        <ellipse cx="75" cy="84" rx="4.5" ry="6" />
      </g>
      <g fill="white">
        <circle cx="46.5" cy="81.5" r="1.7" />
        <circle cx="76.5" cy="81.5" r="1.7" />
      </g>
      {/* Cheeks */}
      <g fill="#ffb59a" fillOpacity="0.75">
        <ellipse cx="35" cy="95" rx="5.5" ry="3.5" />
        <ellipse cx="85" cy="95" rx="5.5" ry="3.5" />
      </g>
      {/* Smile */}
      <path
        d="M49 96 Q60 109 71 96"
        fill="none"
        stroke="#3a1d10"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
};
