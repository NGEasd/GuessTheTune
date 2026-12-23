import { CreateRoomForm } from "./CreateRoomForm";
import { JoinRoomForm } from "./JoinRoomForm";

import styles from "./RoomSelectionView.module.css";
import cardStyles from "../../../../styles/FracturedCard.module.css";

export function RoomSelectionView() {
    return (
        <section
            className={styles.section}
            aria-labelledby="room-selection-title"
        >
            <div className={styles.heading}>
                <h1 id="room-selection-title">
                    Start a <span>match.</span>
                </h1>

                <p>
                    Host your own match or join your friends.
                </p>
            </div>

            <hr className={styles.divider} />

            <div className={styles.roomGrid}>
                <CreateRoomForm
                    className={cardStyles.fracturedCard}
                />

                <JoinRoomForm
                    className={cardStyles.fracturedCard}
                />
            </div>
        </section>
    );
}