import { Select } from "radix-ui"
import { Globe } from "lucide-react"
import { useTranslation } from "react-i18next"

const LANGUAGES = [
  { code: "de", label: "common:language.de" },
  { code: "en", label: "common:language.en" },
  { code: "es", label: "common:language.es" },
  { code: "fr", label: "common:language.fr" },
  { code: "it", label: "common:language.it" },
]

const LanguageSwitcher = () => {
  const { t, i18n } = useTranslation()
  const normalizedLanguage = i18n.language.slice(0, 2)

  return (
    <Select.Root
      value={normalizedLanguage}
      onValueChange={(lang) => i18n.changeLanguage(lang)}
    >
      <Select.Trigger
        aria-label="Language"
        className="focus-visible:outline-primary border-line bg-panel text-muted hover:border-line flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Globe className="text-muted size-4" />
        <Select.Value>{normalizedLanguage.toUpperCase()}</Select.Value>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          className="border-line bg-panel z-50 min-w-32 overflow-hidden rounded-lg border shadow-md"
        >
          <Select.Viewport className="p-1">
            {LANGUAGES.map((l) => (
              <Select.Item
                key={l.code}
                value={l.code}
                className="text-foreground hover:bg-panel-muted focus:bg-panel-muted flex cursor-pointer items-center rounded-sm px-3 py-1.5 text-sm outline-none data-[state=checked]:font-semibold"
              >
                <Select.ItemText>{t(l.label)}</Select.ItemText>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}

export default LanguageSwitcher
