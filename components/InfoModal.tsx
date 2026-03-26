import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Info, Sparkles } from "lucide-react";

type InfoModalProps = {
  open: boolean;
  onClose: () => void;
};

function InfoModal({ open, onClose }: InfoModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden">
        <div className="bg-blue-500 p-6 text-white">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Info className="w-5 h-5" />
            </div>
            <DialogTitle className="text-lg font-semibold">
              Sobre o Feed
            </DialogTitle>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
            Este feed demonstra uma implementação de scroll infinito com
            paginação baseada em cursor
          </DialogDescription>

          <div className="pt-4 border-t text-xs text-muted-foreground text-center">
            Projeto desenvolvido para avaliação técnica de Front-end
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default InfoModal;
