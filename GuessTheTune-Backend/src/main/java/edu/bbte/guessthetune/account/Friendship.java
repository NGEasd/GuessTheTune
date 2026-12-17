package edu.bbte.guessthetune.account;

import java.time.Instant;
import java.util.UUID;

public class Friendship {
    private UUID uuid;
    private User requester;
    private User addressee;
    private FriendshipStatus status;
    private Instant createdAt;
    private Instant respondedAt;

    protected Friendship() {

    }

    public Friendship(User requester, User addressee) {
        this.uuid = UUID.randomUUID();
        this.requester = requester;
        this.addressee = addressee;
        this.status = FriendshipStatus.PENDING;
        this.createdAt = Instant.now();
    }
}
