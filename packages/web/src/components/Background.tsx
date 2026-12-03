import AbstractBackground from "@razzia/web/components/AbstractBackground"
import GithubIcon from "@razzia/web/components/GithubIcon"
import { ThemeToggle } from "@razzia/web/components/Theme"
import type { PropsWithChildren } from "react"

type Props = PropsWithChildren<{ variant?: "default" | "dashboard" }>

const Background = ({ children, variant = "default" }: Props) => (
  <section
    className={
      variant === "dashboard"
        ? "bg-canvas text-foreground relative isolate flex min-h-dvh min-w-0 flex-col items-center gap-4 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6"
        : "bg-canvas text-foreground relative isolate flex min-h-dvh flex-col items-center justify-center gap-6 px-4 pt-20 pb-16"
    }
  >
    <AbstractBackground />
    <div
      className={
        variant === "dashboard"
          ? "relative z-10 flex w-full max-w-7xl shrink-0 items-center justify-between gap-4"
          : "absolute inset-x-5 top-5 z-10 flex items-center justify-between gap-4 sm:inset-x-8"
      }
    >
      <span className="brand-wordmark !text-3xl">GoHoot</span>
      <ThemeToggle />
    </div>
    {children}
    <a
      href="https://github.com/gokulvasanthgv/GoHoot"
      target="_blank"
      rel="noopener noreferrer"
      className={
        variant === "dashboard"
          ? "text-muted hover:text-foreground relative z-10 mt-auto flex shrink-0 items-center gap-1.5 text-sm font-semibold"
          : "text-muted hover:text-foreground absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 text-sm font-semibold whitespace-nowrap"
      }
    >
      <GithubIcon size={14} /> GoHoot - v{__APP_VERSION__}
    </a>
  </section>
)

export default Background
