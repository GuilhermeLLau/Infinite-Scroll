import { Button } from "./ui/button";
import { AlertCircle } from "lucide-react";

type FeedErrorProps = {
  message: string;
  onRetry: () => void;
};

export function FeedError({ message, onRetry }: FeedErrorProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 max-w-md w-full flex flex-col items-center text-center gap-4 shadow-sm">
        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
          <AlertCircle className="text-blue-500 w-6 h-6" />
        </div>

        <h2 className="text-lg font-semibold text-blue-600">
          Ops... Algo deu errado
        </h2>

        <p className="text-sm text-muted-foreground">{message}</p>

        <Button
          onClick={onRetry}
          className="mt-2 w-1/2 h-12 bg-blue-500 hover:bg-blue-600 text-white transition-all duration-200"
        >
          Tentar novamente
        </Button>
      </div>
    </div>
  );
}
