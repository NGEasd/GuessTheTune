package edu.bbte.guessthetune.account;

import java.util.UUID;

public class User {
    private UUID uuid;
    private String username;
    private String passwordHash;

    protected User(){}

    public User(UUID uuid, String username, String passwordHash){

    }
}
