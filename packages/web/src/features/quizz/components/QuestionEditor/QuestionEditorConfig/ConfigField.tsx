import type { PropsWithChildren, ReactNode } from "react"

interface LabelProps {
  icon: ReactNode
  label: string
  unit?: string
}

const Label = ({ icon, label, unit = "sec" }: LabelProps) => (
  <div className="text-foreground flex items-center gap-2 text-sm font-semibold">
    {icon}
    {label}
    {unit && <span className="text-muted text-xs font-normal">({unit})</span>}
  </div>
)

const Description = ({ children }: { children: string }) => (
  <p className="text-muted text-sm">{children}</p>
)

const ConfigField = ({ children }: PropsWithChildren) => (
  <div className="flex flex-col gap-1.5">{children}</div>
)

ConfigField.Label = Label
ConfigField.Description = Description

export default ConfigField
