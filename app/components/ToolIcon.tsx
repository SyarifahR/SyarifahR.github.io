const marks: Record<string, React.ReactNode> = {
  WordPress: (
    <>
      <circle cx="12" cy="12" r="10.300" fill="none" stroke="currentColor" strokeWidth="1.400" />
      <path d="M4.300 8h5M11 8h5M5.800 8l4 10.800L12.600 11M12.600 8l3.900 10.800 2.700-7.600c.500-1.700-.800-2.500-.800-4" fill="none" stroke="currentColor" strokeWidth="1.700" />
    </>
  ),
  "Next.js": (
    <>
      <circle cx="12" cy="12" r="11" />
      <path d="M8.200 16.500v-9l8.600 11.300M15.800 7.500v6.200" fill="none" stroke="#1a1113" strokeWidth="1.700" />
    </>
  ),
  "React Native": (
    <>
      <circle cx="12" cy="12" r="2" />
      <g fill="none" stroke="currentColor" strokeWidth="1.300">
        <ellipse cx="12" cy="12" rx="11" ry="4.200" />
        <ellipse cx="12" cy="12" rx="11" ry="4.200" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="11" ry="4.200" transform="rotate(120 12 12)" />
      </g>
    </>
  ),
  Flutter: <path d="M14.300 1 3.300 12l3.400 3.400L21 1zM14.300 11.200 8.500 17l5.800 6H21l-6-6 6-5.800z" />,
  Firebase: (
    <>
      <path d="M4.300 19.200 7.600 2.700c.100-.600.900-.700 1.200-.200l2.800 5.300 2.300-4.300c.300-.500 1-.400 1.100.100l4.700 15.600-6.800 3.900a2 2 0 0 1-2 0z" opacity="0.550" />
      <path d="M4.300 19.200 7.600 2.700c.100-.600.900-.700 1.200-.200l2.800 5.300z" />
    </>
  ),
  Figma: (
    <g fill="none" stroke="currentColor" strokeWidth="1.500">
      <path d="M12 1.500H8.500a3.500 3.500 0 0 0 0 7H12zM12 1.500h3.500a3.500 3.500 0 0 1 0 7H12zM12 8.500H8.500a3.500 3.500 0 0 0 0 7H12zM12 15.500H8.500A3.500 3.500 0 1 0 12 19z" />
      <circle cx="15.500" cy="12" r="3.500" />
    </g>
  ),
  "Google Ads": (
    <>
      <path d="M9.700 4.300a3.400 3.400 0 0 1 5.900 0l7 12.200a3.400 3.400 0 0 1-5.900 3.400l-7-12.200a3.400 3.400 0 0 1 0-3.400Z" />
      <path d="m8.600 9.300 3.400 5.900-2.700 4.700a3.400 3.400 0 0 1-5.900-3.400z" opacity="0.550" />
      <circle cx="5" cy="18.200" r="3.400" />
    </>
  ),
  Analytics: (
    <>
      <rect x="16" y="1.500" width="6" height="21" rx="3" />
      <rect x="9" y="8.500" width="6" height="14" rx="3" opacity="0.700" />
      <circle cx="5" cy="19.500" r="3" opacity="0.550" />
    </>
  ),
};

export default function ToolIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {marks[name]}
    </svg>
  );
}
