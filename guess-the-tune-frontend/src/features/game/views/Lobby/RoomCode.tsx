import { useState } from "react";
import { Check, Copy } from "lucide-react";
import styles from "./LobbyView.module.css";

type RoomCodeProps = {
    code: string;
};

type CopyStatus = "idle" | "copied" | "error";

export function RoomCode({ code }: RoomCodeProps) {
    const [copyStatus, setCopyStatus] =
        useState<CopyStatus>("idle");

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(code);
            setCopyStatus("copied");
        } catch {
            setCopyStatus("error");
        }
    }

    return (
        <div className={styles.roomCode}>
            <span className={styles.roomCodeLabel}>
                Room code
            </span>

            <div className={styles.roomCodeContent}>
                <span className={styles.code}>
                    {code}
                </span>

                <button
                    type="button"
                    className={styles.copyButton}
                    title={
                        copyStatus === "copied"
                            ? "Copied"
                            : "Copy room code"
                    }
                    aria-label="Copy room code"
                    onClick={handleCopy}
                >
                    {copyStatus === "copied" ? (
                        <Check size={18} aria-hidden="true" />
                    ) : (
                        <Copy size={18} aria-hidden="true" />
                    )}
                </button>
            </div>

            <span
                className={styles.visuallyHidden}
                role="status"
            >
                {copyStatus === "copied" && "Room code copied."}
                {copyStatus === "error" && "Could not copy room code."}
            </span>

            {copyStatus === "error" && (
                <span className={styles.copyError}>
                    Copy failed. Select the code manually.
                </span>
            )}
        </div>
    );
}