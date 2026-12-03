import Button from "@razzia/web/components/Button"
import Card from "@razzia/web/components/Card"
import Input from "@razzia/web/components/Input"
import {
  useEvent,
  useSocket,
} from "@razzia/web/features/game/contexts/socket-context"
import { type KeyboardEvent, useState } from "react"
import toast from "react-hot-toast"
import { useTranslation } from "react-i18next"
import { motion } from "motion/react"
import { EVENTS } from "@razzia/common/constants"

interface Props {
  onSignIn: (_credentials: { username: string; password: string }) => void
  onSignUp: (_credentials: { username: string; password: string }) => void
}

const ManagerAuthForm = ({ onSignIn, onSignUp }: Props) => {
  const [isSignUpMode, setIsSignUpMode] = useState(false)
  const [isForgotPasswordMode, setIsForgotPasswordMode] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const { t } = useTranslation(["manager", "common"])
  const { socket } = useSocket()

  const handleSubmit = () => {
    if (
      !username.trim() ||
      !password ||
      (isSignUpMode && password.length < 8)
    ) {
      toast.error(
        isSignUpMode && password.length < 8
          ? t("errors:auth.passwordTooShort")
          : t("errors:auth.invalidInput"),
      )

      return
    }

    if (isSignUpMode) {
      onSignUp({ username, password })
    } else {
      onSignIn({ username, password })
    }
  }

  const handleForgotPasswordSubmit = () => {
    if (!username.trim()) {
      toast.error("Username is required")

      return
    }

    socket.emit("manager:forgotPassword", { username })
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      if (isForgotPasswordMode) {
        handleForgotPasswordSubmit()
      } else {
        handleSubmit()
      }
    }
  }

  useEvent(EVENTS.MANAGER.ERROR_MESSAGE, (message) => {
    toast.error(t(message))
  })

  useEvent("manager:forgotPasswordSuccess", (res) => {
    if (res.success) {
      toast.success("Password reset requested. Admin has been notified.")
      setIsForgotPasswordMode(false)
      setUsername("")
    } else {
      toast.error(t(res.error ?? "errors:api.serverError"))
    }
  })

  if (isForgotPasswordMode) {
    return (
      <Card className="bg-panel/95 w-full max-w-sm overflow-hidden p-6 shadow-2xl">
        <h3 className="text-foreground mb-2 text-center text-lg font-bold">
          Forgot Password
        </h3>
        <p className="text-muted mb-6 text-center text-sm">
          Enter your username to request a password reset from the
          administrator.
        </p>

        <motion.div
          layout
          className="flex flex-col gap-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col gap-1">
            <label className="text-muted text-xs font-semibold tracking-wider uppercase">
              {t("manager:username", "Username")}
            </label>
            <Input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t("manager:username", "Username")}
              className="w-full"
            />
          </div>

          <Button
            className="mt-4 w-full shadow-lg"
            onClick={handleForgotPasswordSubmit}
          >
            Request Reset
          </Button>

          <button
            type="button"
            onClick={() => setIsForgotPasswordMode(false)}
            className="text-muted hover:text-foreground mt-2 text-center text-xs font-semibold"
          >
            Back to Sign In
          </button>
        </motion.div>
      </Card>
    )
  }

  return (
    <Card className="bg-panel/95 w-full max-w-sm overflow-hidden p-6 shadow-2xl">
      <div className="border-line bg-canvas mb-6 flex rounded-lg border-b p-1">
        <button
          type="button"
          onClick={() => setIsSignUpMode(false)}
          className={`flex-1 rounded-md py-2 text-center text-sm font-semibold transition-all duration-200 ${
            !isSignUpMode
              ? "bg-panel text-foreground shadow-sm"
              : "text-muted hover:text-muted"
          }`}
        >
          {t("manager:signIn", "Sign In")}
        </button>
        <button
          type="button"
          onClick={() => setIsSignUpMode(true)}
          className={`flex-1 rounded-md py-2 text-center text-sm font-semibold transition-all duration-200 ${
            isSignUpMode
              ? "bg-panel text-foreground shadow-sm"
              : "text-muted hover:text-muted"
          }`}
        >
          {t("manager:signUp", "Sign Up")}
        </button>
      </div>

      <motion.div
        layout
        className="flex flex-col gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col gap-1">
          <label className="text-muted text-xs font-semibold tracking-wider uppercase">
            {t("manager:username", "Username")}
          </label>
          <Input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("manager:username", "Username")}
            className="w-full"
          />
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between">
            <label className="text-muted text-xs font-semibold tracking-wider uppercase">
              {t("manager:password") || "Password"}
            </label>
            {!isSignUpMode && (
              <button
                type="button"
                onClick={() => setIsForgotPasswordMode(true)}
                className="text-accent-ink text-xs font-medium hover:underline"
              >
                Forgot Password?
              </button>
            )}
          </div>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("manager:passwordPlaceholder") || "••••••••"}
            className="w-full"
          />
        </div>

        <Button className="mt-4 w-full shadow-lg" onClick={handleSubmit}>
          {isSignUpMode
            ? t("manager:signUp", "Sign Up")
            : t("manager:signIn", "Sign In")}
        </Button>
      </motion.div>
    </Card>
  )
}

export default ManagerAuthForm
