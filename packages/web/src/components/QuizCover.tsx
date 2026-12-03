const QuizCover = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 400 120"
    className="bg-panel-muted text-muted h-28 w-full rounded-2xl"
  >
    <circle cx="340" cy="10" r="100" fill="currentColor" opacity=".08" />
    <circle
      cx="20"
      cy="130"
      r="78"
      fill="none"
      stroke="currentColor"
      strokeWidth="24"
      opacity=".1"
    />
    <g
      transform="translate(166 26)"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M34 12C22 3 10 4 0 8V62C13 57 23 59 34 66C45 59 55 57 68 62V8C58 4 46 3 34 12Z" />
      <path
        d="M34 12V66M10 22C16 20 22 22 26 24M42 24C48 22 54 20 58 22M10 34C16 32 22 34 26 36M42 36C48 34 54 32 58 34"
        opacity=".6"
      />
    </g>
  </svg>
)

export default QuizCover
