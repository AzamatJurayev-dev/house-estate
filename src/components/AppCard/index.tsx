import {Button} from "@/components/ui/button"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import type {ReactNode} from "react";


export type AppCardProps = {
    title?: string
    description?: string
    actionText?: string,
    maxWidthClassName?: string
    children: ReactNode,
    footer?: ReactNode,
    onActionClick?: () => void
}


export function AppCard({
                            title,
                            description,
                            actionText,
                            children,
                            onActionClick,
                            footer,
                        }: AppCardProps) {
    return (
        <Card className={`w-full`}>
            <CardHeader>
                {title && (
                    <CardTitle>{title}</CardTitle>
                )}

                {description && (
                    <CardDescription>{description}</CardDescription>
                )}

                {actionText && (
                    <CardAction>
                        <Button variant="link" onClick={onActionClick}>
                            {actionText}
                        </Button>
                    </CardAction>
                )}
            </CardHeader>

            <CardContent>
                {children}
            </CardContent>
            {footer && (
                <CardFooter className="flex-col gap-2">
                    {footer}
                </CardFooter>
            )}
        </Card>
    )
}
