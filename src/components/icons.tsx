type IconProps = { size?: number };

function Svg({ size = 17, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export const CalendarIcon = (p: IconProps) => <Svg {...p}><path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2Z" /></Svg>;
export const PinIcon = (p: IconProps) => <Svg {...p}><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></Svg>;
export const BriefcaseIcon = (p: IconProps) => <Svg {...p}><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" /></Svg>;
export const LayersIcon = (p: IconProps) => <Svg {...p}><path d="m12 2 10 5-10 5L2 7l10-5ZM2 17l10 5 10-5M2 12l10 5 10-5" /></Svg>;
export const ArrowUpRightIcon = (p: IconProps) => <Svg {...p}><path d="M7 17 17 7M7 7h10v10" /></Svg>;
