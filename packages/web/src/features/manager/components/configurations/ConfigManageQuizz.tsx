import { EVENTS } from "@razzia/common/constants"
import AlertDialog from "@razzia/web/components/AlertDialog"
import QuizCover from "@razzia/web/components/QuizCover"
import Input from "@razzia/web/components/Input"
import Button from "@razzia/web/components/Button"
import {
  useEvent,
  useSocket,
} from "@razzia/web/features/game/contexts/socket-context"
import { useConfig } from "@razzia/web/features/manager/contexts/config-context"
import { useNavigate } from "@tanstack/react-router"
import { SquarePen, Trash2, Upload } from "lucide-react"
import { type ChangeEvent, useRef, useState } from "react"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"

interface Props {
  quizzFilter?: { creatorId: string; username: string } | null
  onClearFilter?: () => void
}

const ConfigManageQuizz = ({ quizzFilter, onClearFilter }: Props) => {
  const { quizz } = useConfig()
  const { socket } = useSocket()
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t } = useTranslation()

  const [search, setSearch] = useState("")
  const sourceQuizzes = quizzFilter
    ? quizz.filter((q) => q.creatorId === quizzFilter.creatorId)
    : quizz

  const filteredQuizz = sourceQuizzes.filter((q) =>
    q.subject.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
  )

  useEvent(EVENTS.QUIZZ.ERROR, (message) => {
    toast.error(t(message))
  })

  const handleDelete = (id: string) => () => {
    socket.emit(EVENTS.QUIZZ.DELETE, id)
    toast.success(t("manager:quizz.deleted"))
  }

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) {
      return
    }

    const reader = new FileReader()

    reader.onload = (event) => {
      try {
        const data: unknown = JSON.parse(event.target?.result as string)
        socket.emit(EVENTS.QUIZZ.SAVE, data)
      } catch {
        toast.error("Invalid JSON file")
      }
    }

    reader.readAsText(file)
    e.target.value = ""
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {quizzFilter && (
        <div className="bg-accent-soft text-on-accent mb-3 flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-semibold">
          <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
            Showing quizzes by {quizzFilter.username}
          </span>
          <button
            onClick={onClearFilter}
            className="hover:text-accent-ink min-h-11 shrink-0 px-2 underline transition"
          >
            Show All
          </button>
        </div>
      )}
      <div className="mb-4 flex shrink-0 gap-2">
        <Button
          className="min-h-11 min-w-0 flex-1"
          onClick={() => navigate({ to: "/manager/quizz" })}
        >
          {t("manager:quizz.create")}
        </Button>
        <Button
          className="bg-panel-hover text-muted min-h-11 min-w-11 shrink-0 px-3"
          onClick={() => fileInputRef.current?.click()}
          title={t("manager:quizz.import")}
        >
          <Upload className="size-4" />
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImport}
        />
      </div>
      <Input
        className="mb-4 min-h-11 w-full shrink-0"
        aria-label={t("manager:quizz.search")}
        placeholder={t("manager:quizz.search")}
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      <div className="grid min-h-0 flex-1 grid-cols-1 content-start gap-4 overflow-auto p-0.5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredQuizz.map((q) => (
          <div
            key={q.id}
            className="border-line bg-panel flex min-h-16 w-full min-w-0 flex-col items-stretch gap-3 rounded-2xl border p-3"
          >
            <QuizCover />
            <p className="min-w-0 flex-1 text-lg font-bold [overflow-wrap:anywhere]">
              {q.subject}
            </p>
            <div className="flex shrink-0 justify-end gap-1">
              <button
                aria-label={`Edit quiz ${q.subject}`}
                className="text-muted hover:bg-solid/10 flex size-11 items-center justify-center rounded-lg"
                onClick={() =>
                  navigate({
                    to: "/manager/quizz/$quizzId",
                    params: { quizzId: q.id },
                  })
                }
              >
                <SquarePen className="size-4" />
              </button>

              <AlertDialog
                trigger={
                  <button
                    aria-label={`Delete quiz ${q.subject}`}
                    className="flex size-11 items-center justify-center rounded-lg hover:bg-red-600/10"
                  >
                    <Trash2 className="size-4 stroke-red-500" />
                  </button>
                }
                title={t("manager:quizz.delete")}
                description={t("manager:quizz.deleteConfirm", {
                  name: q.subject,
                })}
                confirmLabel={t("common:delete")}
                onConfirm={handleDelete(q.id)}
              />
            </div>
          </div>
        ))}
        {filteredQuizz.length === 0 && (
          <p className="text-muted my-8 text-center">
            {search
              ? t("manager:quizz.noMatches")
              : quizzFilter
                ? "No quizzes found for this user"
                : t("manager:quizz.none")}
          </p>
        )}
      </div>
    </div>
  )
}

export default ConfigManageQuizz
