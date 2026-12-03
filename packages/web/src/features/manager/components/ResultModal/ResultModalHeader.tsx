import { useResultModal } from "@razzia/web/features/manager/contexts/result-modal-context"
import { ChevronLeft, ChevronRight, X, Download } from "lucide-react"
import { useTranslation } from "react-i18next"
import { exportResultsToXlsx } from "@razzia/web/features/manager/utils/exportResults"
import { useUserStore } from "@razzia/web/features/game/stores/user"

const ResultModalHeader = () => {
  const { result, questionIndex, total, goNext, goPrev, onClose } =
    useResultModal()
  const { t } = useTranslation()
  const { user } = useUserStore()

  return (
    <div className="border-line flex shrink-0 items-center gap-3 border-b px-5 py-3">
      <h2 className="text-foreground flex flex-1 items-center gap-2 truncate text-base font-bold">
        <span>{result.subject}</span>
        {result.mode && (
          <span
            className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${
              result.mode === "accuracy"
                ? "bg-accent-soft border-amber-200 text-amber-700"
                : "border-primary bg-accent-soft text-on-accent"
            }`}
          >
            {result.mode === "accuracy" ? "Accuracy Mode" : "Classic Mode"}
          </span>
        )}
      </h2>
      <div className="flex shrink-0 items-center gap-1">
        {user?.role !== "quizzer" && (
          <button
            onClick={() => exportResultsToXlsx(result)}
            className="mr-2 flex items-center gap-1 rounded bg-green-600 px-2.5 py-1 text-xs font-semibold text-white transition-colors hover:bg-green-700"
          >
            <Download className="size-3.5" />
            {t("manager:result.export")}
          </button>
        )}
        <span className="text-muted text-sm">
          {questionIndex + 1}
          {t("manager:result.paginationOf")}
          {total}
        </span>
        <button
          disabled={questionIndex === 0}
          onClick={goPrev}
          className="text-muted hover:bg-panel-muted rounded p-1 disabled:opacity-30"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          disabled={questionIndex === total - 1}
          onClick={goNext}
          className="text-muted hover:bg-panel-muted rounded p-1 disabled:opacity-30"
        >
          <ChevronRight className="size-5" />
        </button>
        <button
          onClick={onClose}
          className="text-muted hover:bg-panel-muted hover:text-muted ml-1 rounded p-1"
        >
          <X className="size-5" />
        </button>
      </div>
    </div>
  )
}

export default ResultModalHeader
