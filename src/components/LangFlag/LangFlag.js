import { BOOK_LANGUAGES } from '@/service/lists/languages'

// Inline SVG rather than emoji flags, which Windows renders as plain letters.
const tricolour = (colours) =>
  colours.map((fill, i) => <rect key={fill} x={i} y="0" width="1" height="2" fill={fill} />)

// Simplified Union Jack (no counterchanged diagonals: they don't show at this size), in the same 3:2 box.
const unionJack = (
  <>
    <rect width="3" height="2" fill="#012169" />
    <path d="M0 0L3 2M3 0L0 2" stroke="#ffffff" strokeWidth="0.4" />
    <path d="M0 0L3 2M3 0L0 2" stroke="#c8102e" strokeWidth="0.14" />
    <path d="M1.5 0V2M0 1H3" stroke="#ffffff" strokeWidth="0.6" />
    <path d="M1.5 0V2M0 1H3" stroke="#c8102e" strokeWidth="0.36" />
  </>
)

const FLAGS = {
  it: tricolour(['#009246', '#ffffff', '#ce2b37']),
  fr: tricolour(['#0055a4', '#ffffff', '#ef4135']),
  en: unionJack
}

const LangFlag = ({ lang, className = '' }) => {
  const flag = FLAGS[lang]
  if (!flag) return null
  const label = `Read in ${BOOK_LANGUAGES[lang] ?? lang}`

  return (
    <svg
      viewBox="0 0 3 2"
      width="15"
      height="10"
      role="img"
      aria-label={label}
      className={`inline-block shrink-0 rounded-[2px] ring-1 ring-black/20 ${className}`}
    >
      <title>{label}</title>
      {flag}
    </svg>
  )
}

export default LangFlag
