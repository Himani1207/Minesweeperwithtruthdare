package com.example.demo.util;



import java.security.SecureRandom;

public class CodeGenerator {
    private static final String CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    private static final int LEN = 6;
    private static final SecureRandom rnd = new SecureRandom();

    public static String generateCode() {
        StringBuilder sb = new StringBuilder(LEN);
        for (int i = 0; i < LEN; i++) sb.append(CHARS.charAt(rnd.nextInt(CHARS.length())));
        return sb.toString();
    }
}

