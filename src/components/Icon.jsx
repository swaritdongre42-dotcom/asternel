const PATHS = {
  'arrow-right': ['M5 12h14', 'M13 6l6 6-6 6'],
  external: ['M14 4h6v6', 'M20 4l-9 9', 'M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  sun: ['M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M12 3v2', 'M12 19v2', 'M3 12h2', 'M19 12h2', 'M5.6 5.6L7 7', 'M17 17l1.4 1.4', 'M18.4 5.6L17 7', 'M7 17l-1.4 1.4'],
  moon: ['M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z'],
  apps: ['M4 4h7v7H4z', 'M13 4h7v7h-7z', 'M4 13h7v7H4z', 'M13 13h7v7h-7z'],
  games: ['M6 8h12a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3z', 'M8 11v4', 'M6 13h4', 'M15.5 12.5h.01', 'M18 14.5h.01'],
  tools: ['M8 8l-4 4 4 4', 'M16 8l4 4-4 4', 'M13.5 5l-3 14'],
  os: ['M4 5h16v11H4z', 'M9 20h6', 'M12 16v4'],
  updates: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 'M12 7v5l3 2'],
  support: ['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0', 'M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7', 'M12 17h.01'],
  community: ['M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1', 'M13 8a3 3 0 1 1-6 0 3 3 0 0 1 6 0', 'M20 19v-1a4 4 0 0 0-3-3.9', 'M15 5.2a3 3 0 0 1 0 5.6'],
  developers: ['M6 4h9l3 3v13H6z', 'M9 11h6', 'M9 15h6'],
  security: ['M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z'],
  account: ['M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0', 'M4 20a8 8 0 0 1 16 0'],
  list: ['M8 6h12', 'M8 12h12', 'M8 18h12', 'M4 6h.01', 'M4 12h.01', 'M4 18h.01']
};

// One icon language: 24px grid, 1.75 stroke, round caps, currentColor. Decorative by default;
// pass `label` only when the icon is the sole content of a control.
export default function Icon({ name, label, className = '' }) {
  const paths = PATHS[name];
  if (!paths) return null;
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };
  return (
    <svg className={`icon ${className}`.trim()} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...a11y}>
      {paths.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
