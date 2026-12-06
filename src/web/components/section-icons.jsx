const sectionIcons = {
  foundations: <>
    <path d="M12 16V10M12 12C7 13 4 10 4 5c5-1 8 2 8 7ZM12 12c5 1 8-2 8-8-5-1-8 2-8 8Z" />
    <path d="M2 21c0-2.4 2-4.2 4.5-4.2 1.4-1.5 3.3-2.3 5.5-2.3s4.1.8 5.5 2.3C20 16.8 22 18.6 22 21Z" />
  </>,
  toolkit: <path d="M16.2 2.4a5.5 5.5 0 0 0-6.1 7.1l-7 7a2.7 2.7 0 0 0 3.8 3.8l7-7a5.5 5.5 0 0 0 7.3-6.5l-3 3-3.2-.7-.7-3.2 3-3Z" />,
  practice: <>
    <path d="M20.5 15.2A9.5 9.5 0 1 0 15.2 21M16.4 12a4.4 4.4 0 1 0-4.4 4.4" />
    <circle cx="12" cy="12" r="1.5" />
    <path d="m12 12 5 5m0 0h3l2.5 2.5-3 .2-.2 3L17 20Z" />
  </>,
  concepts: <>
    <path d="M8.5 18h7m-6.5 2h6m-5 0a2 2 0 0 0 4 0m1.5-2c0-2 1.2-3 2.3-4.3a7 7 0 1 0-11.6 0C7.3 15 8.5 16 8.5 18" />
    <path d="M11 18v-5.4c0-2.1-2.5-2.3-2.5-.6s7 1.7 7 0-2.5-1.5-2.5.6V18" />
  </>,
  problems: <path d="M6 21V4h13l-4 4 4 4H6" />,
};

export function SectionIcon({ section }) {
  return <svg className="section-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    {sectionIcons[section] ?? <path d="M12 6c-3-2-6-2.5-9-2v15c3-.5 6 0 9 2 3-2 6-2.5 9-2V4c-3-.5-6 0-9 2Zm0 0v15" />}
  </svg>;
}
