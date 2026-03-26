import { Post } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

type ModalProps = {
  post: Post | null;
  open: boolean;
  onClose: () => void;
};

function Modal({ post, open, onClose }: ModalProps) {
  if (!post) return null;
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <p className="text-xs text-muted-foreground">
            User {post.userId} · Post #{post.id}
          </p>
          <DialogTitle className="text-xl">{post.title}</DialogTitle>
        </DialogHeader>
        <DialogDescription className="text-sm leading-relaxed text-foreground/80">
          {post.body}
        </DialogDescription>
      </DialogContent>
    </Dialog>
  );
}

export default Modal;
