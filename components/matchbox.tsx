/** Project pictures drawn as vintage Indian matchbox labels. */
const ink = "#1b1745";
const cream = "#fff3d9";

type Look = { ground: string; rays: string; frame: string; title: string[]; art: React.ReactNode };

const looks: Record<string, Look> = {
  // A parrot, because it learns by talking
  "ai-english-coach": {
    ground: "#f4b51f", rays: "#f9ca4d", frame: "#c8301f", title: ["AI English", "Coach"],
    art: (
      <>
        <path d="M118 262q-14 44-6 66l22-52z" fill="#c8301f" /><path d="M130 262q-2 44 10 60l10-58z" fill="#1f5fa8" />
        <path d="M172 92c-46-6-78 34-76 92 2 50 22 88 50 92 34 4 66-34 66-92 0-52-10-88-40-92z" fill="#1f8f55" />
        <path d="M104 172c-10 44 6 86 38 102 8-40-6-82-38-102z" fill="#146b3f" /><path d="M118 190c22 20 32 48 26 80" stroke="#9fd46b" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M206 116c30-2 38 26 16 46-2-14-10-20-24-20z" fill="#c8301f" /><path d="M200 142c12 0 18 6 16 18-10 0-18-6-20-14z" fill="#8f1f1a" />
        <path d="M150 158q30 18 56-6" stroke={ink} strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M148 164q32 20 58-4" stroke="#ef6d8f" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="180" cy="124" r="13" fill={cream} /><circle cx="183" cy="124" r="6" fill={ink} />
        <path d="M84 280h134" stroke="#7a3f24" strokeWidth="11" strokeLinecap="round" /><path d="M138 276v14M158 276v14" stroke="#e98a1f" strokeWidth="6" strokeLinecap="round" />
        <path d="M236 110q14 22 0 46M252 98q22 34 0 70" stroke={ink} strokeWidth="6" fill="none" strokeLinecap="round" />
      </>
    ),
  },
  // The infinity sign used for neurodiversity
  "asd-prediction": {
    ground: "#1b8f8a", rays: "#2aa39b", frame: "#f4b51f", title: ["Autism Spectrum", "Disorder Prediction"],
    art: (
      <g fill="none" strokeWidth="27" strokeLinecap="round">
        <path d="M150 190C120 140 60 130 52 190s68 50 98 0" stroke={cream} strokeWidth="39" /><path d="M150 190c30-50 90-60 98 0s-68 50-98 0" stroke={cream} strokeWidth="39" />
        <path d="M150 190C120 140 60 130 52 190" stroke="#e2452f" /><path d="M52 190c8 60 68 50 98 0" stroke="#f4b51f" />
        <path d="M150 190c30-50 90-60 98 0" stroke="#7a3fa0" /><path d="M248 190c-8 60-68 50-98 0" stroke="#1f5fa8" />
        <g fill={cream} stroke="none"><circle cx="150" cy="108" r="8" /><circle cx="150" cy="272" r="8" /><circle cx="116" cy="112" r="5" /><circle cx="184" cy="112" r="5" /><circle cx="116" cy="268" r="5" /><circle cx="184" cy="268" r="5" /></g>
      </g>
    ),
  },
  "anime-recommender": {
    ground: "#ef5f86", rays: "#f57c9c", frame: "#1b1745", title: ["Anime", "Recommender"],
    art: (
      <>
        <path d="M40 196c40-78 180-90 222-8-50 74-174 78-222 8z" fill="#fff" /><circle cx="152" cy="186" r="57" fill="#1f5fa8" /><circle cx="152" cy="190" r="46" fill="#54b7e0" />
        <ellipse cx="152" cy="184" rx="22" ry="30" fill={ink} /><circle cx="130" cy="160" r="16" fill="#fff" /><circle cx="176" cy="212" r="8" fill="#fff" />
        <path d="M30 196C70 92 216 78 272 186c-54-60-172-72-222-4l-22 30z" fill={ink} /><path d="M72 128L52 98M112 100l-10-32M160 90l4-34M208 102l18-30M244 132l28-20" stroke={ink} strokeWidth="9" strokeLinecap="round" />
        <path d="M84 246q66 34 138-4" stroke={ink} strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M236 246l8 18 20 2-15 13 5 20-18-10-17 10 4-20-15-13 20-2z" fill="#f4b51f" />
      </>
    ),
  },
  "dog-vs-cat": {
    ground: "#1f5fa8", rays: "#3173bd", frame: "#f4b51f", title: ["Dog vs Cat", "Classifier"],
    art: (
      <>
        <path d="M150 104c-44-8-76 14-80 54-22 8-34 60-12 82 12 10 26 4 30-10 10 30 34 48 62 48z" fill="#c47a3c" /><path d="M72 154c-26 8-36 66-14 88 14 10 28 0 30-16 4-28-2-56-16-72z" fill="#7a4526" />
        <path d="M150 216c-20 0-34 14-34 32 0 20 16 30 34 30z" fill={cream} /><circle cx="116" cy="176" r="11" fill={ink} /><circle cx="119" cy="172" r="3.5" fill="#fff" />
        <path d="M150 104c30-2 44 6 52 14l34-40 6 66c14 30 6 72-22 104-20 22-44 30-70 30z" fill="#f29a2e" /><path d="M208 118l22-24 4 42z" fill="#ef6d8f" />
        <path d="M158 108v28M176 110l-4 22M236 178l-24 4M238 200l-24-4" stroke="#b9601a" strokeWidth="7" strokeLinecap="round" />
        <path d="M172 176q15-15 30 0-15 15-30 0z" fill="#d8f07a" /><ellipse cx="187" cy="176" rx="4" ry="9" fill={ink} />
        <path d="M150 210h-20q2 20 20 20z" fill={ink} /><path d="M150 210h15q-3 13-15 16z" fill="#ef6d8f" /><path d="M150 226v18q-14 16-28 4M150 244q14 14 26 2" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M200 222l52-8M200 232l52 6" stroke={cream} strokeWidth="3.5" strokeLinecap="round" /><path d="M150 96v190" stroke={cream} strokeWidth="4" strokeDasharray="2 11" strokeLinecap="round" />
      </>
    ),
  },
  "aerial-ship-detector": {
    ground: "#d8412f", rays: "#e55a42", frame: "#1b8f8a", title: ["Aerial Ship", "Detector"],
    art: (
      <>
        <path d="M22 232h256v72H22z" fill="#1f7fa8" /><path d="M56 206h192l-26 56H86z" fill={ink} /><path d="M62 220h180l-5 11H68z" fill="#f4b51f" />
        <path d="M96 172h108v34H96z" fill={cream} /><path d="M118 142h66v30h-66z" fill="#fff" /><path d="M134 104h28v38h-28z" fill="#f4b51f" /><path d="M134 114h28v10h-28z" fill={ink} />
        <g fill="#1f5fa8"><circle cx="114" cy="189" r="6" /><circle cx="138" cy="189" r="6" /><circle cx="162" cy="189" r="6" /><circle cx="186" cy="189" r="6" /></g>
        <path d="M22 262q16-13 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0v42H22z" fill="#54b7e0" /><path d="M22 282q16-13 32 0t32 0 32 0 32 0 32 0 32 0 32 0 32 0v22H22z" fill="#1f7fa8" />
        <path d="M44 122V88h34M256 122V88h-34" stroke={cream} strokeWidth="6" fill="none" /><path d="M44 250v24h34M256 250v24h-34" stroke={cream} strokeWidth="6" fill="none" />
      </>
    ),
  },
  // Modelled on the drishti faces hung on Tamil houses
  "face-emotion-detection": {
    ground: "#7a3fa0", rays: "#8c52b0", frame: "#f4b51f", title: ["Face Emotion", "Detection"],
    art: (
      <>
        <path d="M66 138c12-58 156-58 168 0l-8 20H74z" fill="#f4b51f" /><path d="M150 72l14 26h-28zM102 86l8 22H88zM198 86l14 22h-22z" fill="#1b8f8a" /><circle cx="150" cy="116" r="9" fill="#d8412f" />
        <path d="M74 146c0-22 152-22 152 0v64c0 48-34 78-76 78s-76-30-76-78z" fill="#d8412f" />
        <circle cx="66" cy="196" r="15" fill="#d8412f" /><circle cx="234" cy="196" r="15" fill="#d8412f" /><circle cx="66" cy="214" r="8" fill="#f4b51f" /><circle cx="234" cy="214" r="8" fill="#f4b51f" />
        <circle cx="116" cy="182" r="24" fill="#fff" /><circle cx="184" cy="182" r="24" fill="#fff" /><circle cx="119" cy="184" r="11" fill={ink} /><circle cx="181" cy="184" r="11" fill={ink} />
        <path d="M86 156q28-20 56 2M158 158q28-22 56-2" stroke={ink} strokeWidth="9" fill="none" strokeLinecap="round" /><path d="M144 144h12l-6 26z" fill={cream} />
        <path d="M138 208q12 10 24 0" stroke="#8f1f1a" strokeWidth="7" fill="none" strokeLinecap="round" />
        <path d="M150 220c-18-10-44-6-62 16 10-4 16-2 22 4 16 4 32-4 40-14 8 10 24 18 40 14 6-6 12-8 22-4-18-22-44-26-62-16z" fill={ink} />
        <path d="M112 246q38 34 76 0-38 8-76 0z" fill="#fff" />
      </>
    ),
  },
  "spam-classification": {
    ground: "#ef8a2b", rays: "#f59d47", frame: "#1f5fa8", title: ["Spam", "Classification"],
    art: (
      <>
        <path d="M46 126h208v136H46z" fill={cream} /><path d="M46 262l80-74h48l80 74z" fill="#f1dcb2" /><path d="M46 126l104 88 104-88z" fill="#fff" stroke={ink} strokeWidth="5" strokeLinejoin="round" /><path d="M46 126h208v136H46z" fill="none" stroke={ink} strokeWidth="6" strokeLinejoin="round" />
        <circle cx="196" cy="230" r="46" fill="#d8412f" /><circle cx="196" cy="230" r="36" fill="none" stroke={cream} strokeWidth="4" /><path d="M180 214l32 32M212 214l-32 32" stroke={cream} strokeWidth="10" strokeLinecap="round" />
        <path d="M66 92h40M130 92h60M212 92h22" stroke={ink} strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
  "house-price-prediction": {
    ground: "#3f9a56", rays: "#53ad68", frame: "#c8301f", title: ["House Price", "Prediction"],
    art: (
      <>
        <path d="M58 188h184v86H58z" fill={cream} /><path d="M34 192l38-66h156l38 66z" fill="#c8301f" /><path d="M72 126h156l8 14H64zM54 158h192l8 14H46z" fill="#9c2f27" />
        <path d="M114 126l36-40 36 40z" fill="#f4b51f" /><circle cx="150" cy="110" r="7" fill="#c8301f" />
        <path d="M74 192h11v82H74zM112 192h11v82h-11zM177 192h11v82h-11zM215 192h11v82h-11z" fill="#1b8f8a" /><path d="M130 214h40v60h-40z" fill="#7a3f24" /><path d="M150 214v60" stroke="#f4b51f" strokeWidth="4" />
        <path d="M48 274h204v13H48z" fill="#f4b51f" />
        <circle cx="230" cy="104" r="33" fill="#f4b51f" stroke={ink} strokeWidth="5" /><path d="M216 90h28M216 101h28M222 90c20 0 20 19 0 19h-5l19 17" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
};

function Rays({ y = 190 }: { y?: number }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const p = (t: number) => `${(150 + Math.cos(t) * 330).toFixed(1)},${(y + Math.sin(t) * 330).toFixed(1)}`;
        return <polygon key={i} points={`150,${y} ${p(a)} ${p(a + Math.PI / 16)}`} />;
      })}
    </g>
  );
}

function Label({ id, look, foot }: { id: string; look: Omit<Look, "title"> & { title: string[] }; foot: string }) {
  return (
    <svg viewBox="0 0 300 400" className="matchbox" role="img" aria-label={`${look.title.join(" ")} label`}>
      <clipPath id={`c-${id}`}><rect x="22" y="22" width="256" height="282" /></clipPath>
      <rect width="300" height="400" rx="5" fill={look.frame} />
      <rect x="8" y="8" width="284" height="384" fill="none" stroke={cream} strokeWidth="3" />
      <rect x="22" y="22" width="256" height="282" fill={look.ground} />
      <g clipPath={`url(#c-${id})`}><g fill={look.rays}><Rays /></g>{look.art}</g>
      <rect x="22" y="22" width="256" height="282" fill="none" stroke={cream} strokeWidth="4" />
      {[[22, 22], [278, 22], [22, 304], [278, 304]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill={cream} />)}
      <g textAnchor="middle" fill={look.frame === "#f4b51f" ? ink : cream} className="sign">
        <text x="150" y="338" fontSize={look.title.some((t) => t.length > 14) ? 26 : 33}>{look.title[0]}</text>
        <text x="150" y={look.title[0].length > 14 ? 366 : 369} fontSize={look.title.some((t) => t.length > 14) ? 26 : 33}>{look.title[1]}</text>
        <text x="30" y="384" fontSize="13" textAnchor="start" className="foot">{foot}</text>
      </g>
    </svg>
  );
}

export function Matchbox({ slug, year }: { slug: string; year: string }) {
  const look = looks[slug];
  return look ? <Label id={slug} look={look} foot={year} /> : null;
}

/** The same label with a portrait on it. */
export function PortraitLabel() {
  return (
    <Label
      id="portrait"
      foot=""
      look={{
        ground: "#f4b51f", rays: "#ef8a2b", frame: "#c8301f", title: ["AI Engineer,", "Chennai"],
        art: <image href="/portrait.webp" x="8" y="56" width="284" height="274" />,
      }}
    />
  );
}
