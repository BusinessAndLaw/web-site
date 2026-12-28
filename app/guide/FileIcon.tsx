export default function FileIcon({ format }: { format: 'PDF' | 'ZIP' }) {
  return (
    <svg
      className="file-icon"
      data-format={format}
      width="44"
      height="48"
      viewBox="0 0 44 48"
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      <path
        d="M11 2h16l11 11v29a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4Z"
        fill="var(--paper)"
        stroke="currentColor"
        strokeLinejoin="round"
      />
      <path d="M27 2v8a3 3 0 0 0 3 3h8" stroke="currentColor" strokeLinejoin="round" />
      <path d="M14 13h6m-6 5h16" stroke="currentColor" strokeLinecap="round" opacity=".62" />
      <rect x="1" y="23" width="32" height="17" rx="3" fill="currentColor" />
      <text
        x="17"
        y="35"
        textAnchor="middle"
        fill="white"
        fontSize="11"
        fontWeight="800"
        fontFamily="var(--font-body)"
      >
        {format}
      </text>
    </svg>
  )
}
