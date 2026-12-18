package com.knowledgehub.garage;

import org.springframework.context.ApplicationContext;

public final class LibraryProbe {
    public static void main(String[] args) {
        System.out.println("Available type: " + ApplicationContext.class.getSimpleName());
    }
}
