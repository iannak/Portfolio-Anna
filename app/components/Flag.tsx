import type { Lang } from "../content";

/** Bandeiras em SVG: o Windows não exibe os emojis de bandeira. */
export default function Flag({ lang }: { lang: Lang }) {
  return (
    <svg aria-hidden viewBox="0 0 28 20" className="h-5 w-7 rounded-[3px] ring-1 ring-ink/15">
      {lang === "pt" ? (
        <>
          <path fill="#009c3b" d="M0 0h28v20H0z" />
          <path fill="#ffdf00" d="M14 2.400 25.200 10 14 17.600 2.800 10z" />
          <circle cx="14" cy="10" r="4.400" fill="#002776" />
          <path fill="none" stroke="#fff" strokeWidth=".9" d="M9.900 9.100c3-.7 6-.1 8.200 2.100" />
        </>
      ) : (
        <>
          <path fill="#fff" d="M0 0h28v20H0z" />
          <path stroke="#b22234" strokeWidth="1.540" d="M0 .77h28M0 3.850h28M0 6.920h28M0 10h28M0 13.080h28M0 16.150h28M0 19.230h28" />
          <path fill="#3c3b6e" d="M0 0h12.500v10.770H0z" />
          <path stroke="#fff" strokeWidth="1.100" strokeLinecap="round" strokeDasharray="0 2.500" d="M1.900 1.900h9M3.100 4.200h7M1.900 6.500h9M3.100 8.800h7" />
        </>
      )}
    </svg>
  );
}
