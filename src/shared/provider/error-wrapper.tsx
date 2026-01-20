import React from "react";
import { Button } from "~/components/ui/button";

type ErrorBoundaryState = {
  hasError: boolean;
  error?: Error;
};

export class ErrorWrapper extends React.Component<
  React.PropsWithChildren,
  ErrorBoundaryState
> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("Error caught by ErrorWrapper:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="bg-background p-4 rounded flex items-center flex-col gap-2 justify-center h-full">
          <h3 className="text-blue-600">Biror narsa noto‘g‘ri ketdi </h3>
          <p className="text-red-600">{this.state.error?.message}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Sahifani yangilash
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
