import { EVENTS } from "@razzia/common/constants"
import { STATUS } from "@razzia/common/types/game/status"
import GameWrapper from "@razzia/web/features/game/components/GameWrapper"
import {
  socketClient,
  useEvent,
  useSocket,
} from "@razzia/web/features/game/contexts/socket-context"
import { useManagerStore } from "@razzia/web/features/game/stores/manager"
import { useQuestionStore } from "@razzia/web/features/game/stores/question"
import {
  GAME_STATE_COMPONENTS_MANAGER,
  MANAGER_SKIP_EVENTS,
  isKeyOf,
} from "@razzia/web/features/game/utils/constants"
import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { useState, useEffect } from "react"
import { AlertDialog } from "radix-ui"
import {
  Trophy,
  Zap,
  Shuffle,
  Timer,
  Check,
  Settings,
  EyeOff,
} from "lucide-react"

const ManagerGamePage = () => {
  const navigate = useNavigate()
  const { gameId: gameIdParam } = useParams({ from: "/party/manager/$gameId" })
  const { socket, isConnected } = useSocket()
  const {
    gameId,
    status,
    reset,
    restoreGame,
    applyGameStatus,
    applyGameSettings,
  } = useManagerStore()
  const { setQuestionStates } = useQuestionStore()
  const { t } = useTranslation()

  const [showPreGameMenu, setShowPreGameMenu] = useState(false)
  const [gameMode, setGameMode] = useState<"classic" | "accuracy">("classic")
  const [shuffleQuestions, setShuffleQuestions] = useState(false)
  const [doubleTime, setDoubleTime] = useState(false)
  const [shuffleAnswers, setShuffleAnswers] = useState(false)
  const [hideTextOnClient, setHideTextOnClient] = useState(false)
  useEvent(EVENTS.GAME.SETTINGS, (settings) => {
    if (settings.gameId === gameIdParam) {
      applyGameSettings(settings)
    }
  })

  const confirmStartGame = () => {
    socket.emit(EVENTS.MANAGER.START_GAME, {
      gameId: gameId ?? "",
      mode: gameMode,
      options: {
        shuffleQuestions,
        doubleTime,
        shuffleAnswers,
        hideTextOnClient,
      },
    })
    setShowPreGameMenu(false)
  }

  useEvent(EVENTS.GAME.STATUS, (update) => {
    if (
      update.gameId === gameIdParam &&
      update.name in GAME_STATE_COMPONENTS_MANAGER
    ) {
      applyGameStatus(update)
    }
  })

  useEvent(EVENTS.MANAGER.SUCCESS_RECONNECT, (game) => {
    if (game.gameId === gameIdParam) {
      restoreGame(game)
      setQuestionStates(game.currentQuestion)
    }
  })

  useEffect(() => {
    if (isConnected) {
      socket.emit(EVENTS.MANAGER.RECONNECT, { gameId: gameIdParam })
    }
  }, [isConnected, gameIdParam, socket])

  useEvent(EVENTS.GAME.RESET, (message) => {
    navigate({ to: "/manager/config" })
    reset()
    setQuestionStates(null)
    toast.error(t(message))
  })

  const handleSkip = () => {
    if (!status) {
      return
    }

    if (status.name === STATUS.FINISHED) {
      navigate({ to: "/manager/config" })
      reset()
      setQuestionStates(null)

      return
    }

    if (!gameId) {
      return
    }

    if (status.name === STATUS.SHOW_ROOM) {
      setShowPreGameMenu(true)

      return
    }

    if (isKeyOf(MANAGER_SKIP_EVENTS, status.name)) {
      socket.emit(MANAGER_SKIP_EVENTS[status.name], { gameId })
    }
  }

  const handleBack = () => {
    navigate({ to: "/manager/config" })
    reset()
    setQuestionStates(null)
  }

  const CurrentComponent =
    status && isKeyOf(GAME_STATE_COMPONENTS_MANAGER, status.name)
      ? GAME_STATE_COMPONENTS_MANAGER[status.name]
      : null

  if (!status || gameId !== gameIdParam) {
    return <GameWrapper statusName={undefined} manager />
  }

  return (
    <>
      <GameWrapper
        statusName={status.name}
        onNext={handleSkip}
        onBack={status.name === STATUS.SHOW_ROOM ? handleBack : undefined}
        manager
      >
        {CurrentComponent && <CurrentComponent data={status.data as never} />}
      </GameWrapper>

      <AlertDialog.Root
        open={showPreGameMenu}
        onOpenChange={setShowPreGameMenu}
      >
        <AlertDialog.Portal>
          <AlertDialog.Overlay className="fixed inset-0 z-50 bg-black/60 transition-opacity" />
          <AlertDialog.Content
            aria-describedby={undefined}
            className="border-line bg-panel fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl border shadow-2xl outline-none"
          >
            <div className="border-line flex shrink-0 items-center gap-2.5 border-b px-4 py-3 sm:px-6">
              <Settings className="text-accent-ink size-6" />
              <AlertDialog.Title className="text-foreground text-xl font-bold">
                Pre-Game Settings
              </AlertDialog.Title>
            </div>

            <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6">
              <div>
                <label className="text-foreground mb-3 block text-sm font-semibold">
                  Game Mode
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    aria-pressed={gameMode === "classic"}
                    onClick={() => setGameMode("classic")}
                    className={`relative flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                      gameMode === "classic"
                        ? "border-primary bg-mode-selected ring-primary/20 ring-2"
                        : "border-line hover:border-line hover:bg-canvas/50"
                    }`}
                  >
                    <div className="mb-1 flex w-full items-center justify-between">
                      <div className="text-foreground flex items-center gap-1.5 font-bold">
                        <Zap
                          className={`size-4 ${gameMode === "classic" ? "text-accent-ink" : "text-muted"}`}
                        />
                        Classic Mode
                      </div>
                      {gameMode === "classic" && (
                        <Check className="text-accent-ink size-4" />
                      )}
                    </div>
                    <span className="text-muted text-xs leading-normal">
                      Faster answers get higher scores. Speed and accuracy
                      matter!
                    </span>
                  </button>

                  <button
                    type="button"
                    aria-pressed={gameMode === "accuracy"}
                    onClick={() => setGameMode("accuracy")}
                    className={`relative flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                      gameMode === "accuracy"
                        ? "border-primary bg-mode-selected ring-primary/20 ring-2"
                        : "border-line hover:border-line hover:bg-canvas/50"
                    }`}
                  >
                    <div className="mb-1 flex w-full items-center justify-between">
                      <div className="text-foreground flex items-center gap-1.5 font-bold">
                        <Trophy
                          className={`size-4 ${gameMode === "accuracy" ? "text-accent-ink" : "text-muted"}`}
                        />
                        Accuracy Mode
                      </div>
                      {gameMode === "accuracy" && (
                        <Check className="text-accent-ink size-4" />
                      )}
                    </div>
                    <span className="text-muted text-xs leading-normal">
                      Flat score (1000 pts) per correct answer. Same rank for
                      matching scores.
                    </span>
                  </button>
                </div>
              </div>

              <div>
                <label className="text-foreground mb-3 block text-sm font-semibold">
                  Additional Options
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <label className="border-line hover:bg-panel-hover/50 flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 select-none sm:flex-col sm:items-stretch">
                    <div className="flex items-start gap-3">
                      <div className="bg-accent-soft shrink-0 rounded-lg p-2">
                        <Shuffle className="text-on-accent size-4" />
                      </div>
                      <div>
                        <div className="text-foreground text-sm leading-tight font-semibold">
                          Shuffle questions
                        </div>
                        <div className="text-muted mt-1 text-xs leading-snug">
                          Play questions in a randomized sequence
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <input
                        type="checkbox"
                        checked={shuffleQuestions}
                        onChange={(e) => setShuffleQuestions(e.target.checked)}
                        className="border-line text-accent-ink focus:ring-primary size-4.5 cursor-pointer rounded"
                      />
                    </div>
                  </label>

                  <label className="border-line hover:bg-panel-hover/50 flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 select-none sm:flex-col sm:items-stretch">
                    <div className="flex items-start gap-3">
                      <div className="bg-accent-soft shrink-0 rounded-lg p-2">
                        <Timer className="text-on-accent size-4" />
                      </div>
                      <div>
                        <div className="text-foreground text-sm leading-tight font-semibold">
                          Double time
                        </div>
                        <div className="text-muted mt-1 text-xs leading-snug">
                          Provide twice the normal duration for each question
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <input
                        type="checkbox"
                        checked={doubleTime}
                        onChange={(e) => setDoubleTime(e.target.checked)}
                        className="border-line text-accent-ink focus:ring-primary size-4.5 cursor-pointer rounded"
                      />
                    </div>
                  </label>

                  <label className="border-line hover:bg-panel-hover/50 flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 select-none sm:flex-col sm:items-stretch">
                    <div className="flex items-start gap-3">
                      <div className="bg-accent-soft shrink-0 rounded-lg p-2">
                        <Shuffle className="text-on-accent size-4" />
                      </div>
                      <div>
                        <div className="text-foreground text-sm leading-tight font-semibold">
                          Shuffle options
                        </div>
                        <div className="text-muted mt-1 text-xs leading-snug">
                          Randomize the order of answers/options for players
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <input
                        type="checkbox"
                        checked={shuffleAnswers}
                        onChange={(e) => setShuffleAnswers(e.target.checked)}
                        className="border-line text-accent-ink focus:ring-primary size-4.5 cursor-pointer rounded"
                      />
                    </div>
                  </label>

                  <label className="border-line hover:bg-panel-hover/50 flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 select-none sm:flex-col sm:items-stretch">
                    <div className="flex items-start gap-3">
                      <div className="bg-accent-soft shrink-0 rounded-lg p-2">
                        <EyeOff className="text-on-accent size-4" />
                      </div>
                      <div>
                        <div className="text-foreground text-sm leading-tight font-semibold">
                          Hide questions
                        </div>
                        <div className="text-muted mt-1 text-xs leading-snug">
                          Players see only color option buttons without question
                          text
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <input
                        type="checkbox"
                        checked={hideTextOnClient}
                        onChange={(e) => setHideTextOnClient(e.target.checked)}
                        className="border-line text-accent-ink focus:ring-primary size-4.5 cursor-pointer rounded"
                      />
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="border-line flex shrink-0 flex-wrap justify-end gap-2 border-t px-4 py-2 sm:px-6">
              <AlertDialog.Cancel asChild>
                <button
                  type="button"
                  className="bg-panel-muted text-foreground hover:bg-panel-hover min-h-11 rounded-lg px-4 py-2 text-sm font-semibold"
                >
                  Cancel
                </button>
              </AlertDialog.Cancel>
              <button
                type="button"
                onClick={confirmStartGame}
                className="bg-primary text-on-primary hover:bg-primary min-h-11 rounded-lg px-5 py-2 text-sm font-semibold shadow-md"
              >
                Start Game
              </button>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  )
}

export const Route = createFileRoute("/party/manager/$gameId")({
  component: ManagerGamePage,
  onLeave: ({ params: { gameId } }) => {
    socketClient.emit(EVENTS.MANAGER.LEAVE, { gameId })
  },
})
