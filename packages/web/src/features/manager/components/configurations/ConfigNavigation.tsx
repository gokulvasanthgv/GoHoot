import ConfigTabButton from "@razzia/web/features/manager/components/configurations/ConfigTabButton"
import clsx from "clsx"
import {
  Menu,
  X,
  Play,
  BookOpen,
  ChartColumn,
  Trash2,
  Users,
  Settings,
} from "lucide-react"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"

interface Props {
  tabs: Array<{ nameKey: string }>
  activeIndex: number
  onSelect: (index: number, fromMobileMenu: boolean) => void
}

const ConfigNavigation = ({ tabs, activeIndex, onSelect }: Props) => {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navigationRef = useRef<HTMLDivElement>(null)
  const { t, i18n } = useTranslation()
  const label = (nameKey: string) =>
    i18n.exists(nameKey) ? t(nameKey) : nameKey.split(".").pop()

  return (
    <div
      ref={navigationRef}
      className="dashboard-navigation border-line bg-panel-muted sticky top-2 z-20 mt-5 rounded-xl border p-1 lg:static lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:rounded-none lg:border-0 lg:p-3"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation()
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <button
        ref={toggleRef}
        type="button"
        aria-label={t("manager:navigationMenu")}
        aria-expanded={open}
        aria-controls="configuration-sections"
        onClick={() => {
          setOpen(!open)

          if (!open) {
            requestAnimationFrame(() => {
              const navigation = navigationRef.current

              if (
                navigation &&
                navigation.getBoundingClientRect().bottom > window.innerHeight
              ) {
                navigation.scrollIntoView({ block: "start" })
              }
            })
          }
        }}
        className="focus-visible:outline-primary bg-panel text-foreground flex min-h-11 w-full min-w-0 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden"
      >
        {open ? (
          <X className="size-5 shrink-0" aria-hidden="true" />
        ) : (
          <Menu className="size-5 shrink-0" aria-hidden="true" />
        )}
        <span className="min-w-0 flex-1 text-left [overflow-wrap:anywhere]">
          {tabs[activeIndex] && label(tabs[activeIndex].nameKey)}
        </span>
        <span className="text-muted text-xs font-medium">
          {t("manager:menu")}
        </span>
      </button>
      <nav
        id="configuration-sections"
        aria-label={t("manager:configurationsTitle")}
        className={clsx(
          "mt-1 max-h-[calc(100dvh-6rem)] min-w-0 gap-1 overflow-y-auto lg:mt-0 lg:max-h-none lg:grid-cols-1 lg:content-start lg:overflow-visible",
          open ? "grid" : "hidden lg:grid",
        )}
      >
        {tabs.map((tab, index) => {
          const Icon =
            {
              play: Play,
              quizz: BookOpen,
              results: ChartColumn,
              trash: Trash2,
              users: Users,
              settings: Settings,
            }[tab.nameKey.split(".").pop() ?? ""] ?? BookOpen

          return (
            <ConfigTabButton
              key={tab.nameKey}
              active={index === activeIndex}
              onClick={() => {
                onSelect(index, open)
                setOpen(false)

                if (open) {
                  toggleRef.current?.focus()
                }
              }}
            >
              <Icon className="size-5 shrink-0" aria-hidden="true" />
              {label(tab.nameKey)}
            </ConfigTabButton>
          )
        })}
      </nav>
    </div>
  )
}

export default ConfigNavigation
