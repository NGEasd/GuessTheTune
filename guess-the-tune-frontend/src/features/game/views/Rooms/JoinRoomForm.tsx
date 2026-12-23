import styles from "./RoomForm.module.css";

interface JoinRoomFormProps {
    className?: string;
}

export function JoinRoomForm({
    className = ""
}: JoinRoomFormProps) {
    return (
        <form
            className={`${styles.form} ${className}`}
            onSubmit={(event) => event.preventDefault()}
        >
            <div className={styles.heading}>
                <h2>Join Matchroom</h2>

                <p>
                    Join an existing match using a room code.
                </p>
            </div>

            <div className={styles.field}>
                <label htmlFor="room-code">
                    Room code
                </label>

                <input
                    id="room-code"
                    name="roomCode"
                    type="text"
                    placeholder="X7K9P2"
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    className={styles.codeInput}
                    required
                />
            </div>

            <button
                type="submit"
                className={styles.primaryButton}
            >
                Join Matchroom
            </button>
        </form>
    );
}