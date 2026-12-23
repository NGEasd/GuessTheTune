import { useEffect, useId, useRef } from "react";
import { AlertTriangle } from "lucide-react";

import styles from "./ConfirmDialog.module.css";

type ConfirmDialogProps = {
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
    onCancel: () => void;
};

export function ConfirmDialog({
    title,
    message,
    confirmLabel,
    onConfirm,
    onCancel
}: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    const titleId = useId();
    const messageId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) {
            return;
        }

        dialog.showModal();

        return () => {
            dialog.close();
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className={styles.dialog}
            aria-labelledby={titleId}
            aria-describedby={messageId}
            onCancel={(event) => {
                event.preventDefault();
                onCancel();
            }}
        >
            <div className={styles.content}>
                <div className={styles.icon}>
                    <AlertTriangle
                        size={24}
                        aria-hidden="true"
                    />
                </div>

                <h2 id={titleId} className={styles.title}>
                    {title}
                </h2>

                <p id={messageId} className={styles.description}>
                    {message}
                </p>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={styles.cancelButton}
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        className={styles.confirmButton}
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </dialog>
    );
}