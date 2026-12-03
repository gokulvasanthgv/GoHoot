import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type PropsWithChildren,
} from "react"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTranslation } from "react-i18next"

type Appearance = "system" | "light" | "dark"
const storageKey = "gohoot-theme"
const readAppearance = (): Appearance => {
  try {
    const saved = localStorage.getItem(storageKey)

    return saved === "light" || saved === "dark" ? saved : "system"
  } catch {
    return "system"
  }
}
const systemTheme = () =>
  matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
const apply = (appearance: Appearance) => {
  document.documentElement.dataset.theme =
    appearance === "system" ? systemTheme() : appearance
}
apply(readAppearance())

const ThemeContext = createContext<{
  appearance: Appearance
  setAppearance: (value: Appearance) => void
} | null>(null)

export const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [appearance, setAppearance] = useState<Appearance>(readAppearance)
  useLayoutEffect(() => {
    apply(appearance)

    try {
      localStorage.setItem(storageKey, appearance)
    } catch {
      // Storage may be unavailable in private browsing.
    }
  }, [appearance])
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)")
    const update = () => apply(appearance)
    const synchronize = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        setAppearance(readAppearance())
      }
    }
    media.addEventListener("change", update)
    window.addEventListener("storage", synchronize)

    return () => {
      media.removeEventListener("change", update)
      window.removeEventListener("storage", synchronize)
    }
  }, [appearance])

  return (
    <ThemeContext.Provider value={{ appearance, setAppearance }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const ThemeToggle = () => {
  const theme = useContext(ThemeContext)

  if (!theme) {
    throw new Error("ThemeToggle requires ThemeProvider")
  }

  const { appearance, setAppearance } = theme
  const { t } = useTranslation()
  const Icon =
    appearance === "system" ? Monitor : appearance === "dark" ? Moon : Sun

  return (
    <label className="border-line/70 bg-panel text-foreground hover:bg-panel-hover focus-within:outline-accent-ink relative grid size-11 shrink-0 place-items-center rounded-xl border focus-within:outline-3 focus-within:outline-offset-2">
      <Icon className="pointer-events-none size-5" aria-hidden="true" />
      <select
        aria-label={t("common:appearance")}
        title={t("common:appearance")}
        value={appearance}
        onChange={(event) => setAppearance(event.target.value as Appearance)}
        className="absolute inset-0 size-full cursor-pointer appearance-none rounded-xl opacity-0"
      >
        <option value="system">{t("common:theme.system")}</option>
        <option value="light">{t("common:theme.light")}</option>
        <option value="dark">{t("common:theme.dark")}</option>
      </select>
    </label>
  )
}
