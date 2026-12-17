package edu.knowledgehub.web;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.Base64;

final class Csrf {
    private static final String KEY = Csrf.class.getName();
    private static final SecureRandom RANDOM = new SecureRandom();
    private Csrf() {}
    static String token(HttpServletRequest request) {
        HttpSession session = request.getSession();
        synchronized (session) {
            String token = (String) session.getAttribute(KEY);
            if (token == null) {
                byte[] bytes = new byte[32]; RANDOM.nextBytes(bytes);
                token = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
                session.setAttribute(KEY, token);
            }
            return token;
        }
    }
    static boolean valid(HttpServletRequest request) {
        HttpSession session = request.getSession(false);
        if (session == null) return false;
        String expected = (String) session.getAttribute(KEY);
        String supplied = request.getParameter("csrf");
        return expected != null && supplied != null && MessageDigest.isEqual(expected.getBytes(StandardCharsets.UTF_8), supplied.getBytes(StandardCharsets.UTF_8));
    }
}
