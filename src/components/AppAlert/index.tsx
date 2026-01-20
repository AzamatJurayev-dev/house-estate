import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {CircleAlert, CircleCheck, TriangleAlert, Info} from "lucide-react"
import {createRoot} from "react-dom/client"

type AlertType = "confirm" | "success" | "error" | "warning"

const icons = {
    confirm: <Info className="text-blue-500" size={28}/>,
    success: <CircleCheck className="text-green-500" size={28}/>,
    error: <CircleAlert className="text-red-500" size={28}/>,
    warning: <TriangleAlert className="text-yellow-500" size={28}/>,
}

const titles = {
    confirm: "Tasdiqlaysizmi?",
    success: "Muvaffaqiyatli!",
    error: "Xatolik!",
    warning: "Ogohlantirish!",
}

interface ShowAlertOptions {
    type?: AlertType
    title?: string
    description?: string
    confirmText?: string
    cancelText?: string
    onConfirm?: () => void
    onCancel?: () => void
}

export function showAlert({
                              type = "confirm",
                              title,
                              description,
                              confirmText = "Ha, davom et",
                              cancelText = "Bekor qilish",
                              onConfirm,
                              onCancel,
                          }: ShowAlertOptions) {
    const container = document.createElement("div")
    document.body.appendChild(container)
    const root = createRoot(container)

    const handleClose = () => {
        root.unmount()
        container.remove()
    }

    root.render(
        <AlertDialog open={true} onOpenChange={handleClose}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <div className="flex items-center gap-3">
                        {icons[type]}
                        <AlertDialogTitle>{title || titles[type]}</AlertDialogTitle>
                    </div>
                    {description && (
                        <AlertDialogDescription>{description}</AlertDialogDescription>
                    )}
                </AlertDialogHeader>
                <AlertDialogFooter>
                    {(type === "confirm" || type === "warning") && (
                        <AlertDialogCancel
                            onClick={() => {
                                onCancel?.()
                                handleClose()
                            }}
                        >
                            {cancelText}
                        </AlertDialogCancel>
                    )}

                    <AlertDialogAction
                        onClick={() => {
                            onConfirm?.()
                            handleClose()
                        }}
                        className={
                            type === "error"
                                ? "bg-red-600 hover:bg-red-700"
                                : type === "success"
                                    ? "bg-green-600 hover:bg-green-700"
                                    : type === "warning"
                                        ? "bg-yellow-600 text-black hover:bg-yellow-700"
                                        : "bg-primary"
                        }
                    >
                        {confirmText}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
