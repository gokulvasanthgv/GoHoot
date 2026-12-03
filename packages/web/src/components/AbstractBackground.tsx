import artwork from "@razzia/web/assets/abstract.svg"

const AbstractBackground = () => (
  <div
    aria-hidden="true"
    data-abstract-background=""
    className="pointer-events-none absolute inset-0 overflow-hidden"
    style={{
      backgroundImage: `url("${artwork}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  />
)

export default AbstractBackground
