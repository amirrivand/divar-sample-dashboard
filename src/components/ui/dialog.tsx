import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type PropsWithChildren,
} from "react";
import { createPortal } from "react-dom";
import styles from "./dialog.module.css";

interface DialogProps {
  open: boolean;
  onClose: () => void;
}

const DialogContext = createContext<DialogProps>({
  open: false,
  onClose: () => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useDialog = () => {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error(`useDialog must be wrapped with Dialog`);
  }
  return ctx;
};

export default function Dialog({
  children,
  open,
  onClose,
}: PropsWithChildren<DialogProps>) {
  const paperRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const timeoutRef = useRef<NodeJS.Timeout>(null);

  const handleClose = useCallback(() => {
    dialogRef.current?.close();
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      onClose();
    }, 600);
  }, [onClose]);

  useEffect(() => {
    if (!paperRef.current || !dialogRef.current) return;

    function handleClick(event: MouseEvent) {
      if (
        dialogRef.current &&
        dialogRef.current.contains(event.target as Node) &&
        !paperRef.current?.contains(event.target as Node)
      ) {
        handleClose();
      }
    }

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [onClose, handleClose]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const contextValue = useMemo(
    () => ({ open, onClose: handleClose }),
    [open, handleClose]
  );

  if (!open) return null;

  const portal = createPortal(
    <DialogContext value={contextValue}>
      <dialog open={open} className={styles.root} ref={dialogRef}>
        <div className={styles.paper} ref={paperRef}>
          {children}
        </div>
      </dialog>
    </DialogContext>,
    document.body
  );

  return portal;
}
