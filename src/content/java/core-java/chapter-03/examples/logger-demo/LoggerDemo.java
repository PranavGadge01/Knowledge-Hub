interface Logger {

    default void info(String message) {

        print("INFO", message);
    }

    default void error(String message) {

        print("ERROR", message);
    }

    private void print(String level, String message) {

        System.out.println(
            "[" + level + "] " + message
        );
    }
}

class ApplicationLogger implements Logger {

}

public class LoggerDemo {

    public static void main(String[] args) {

        Logger logger = new ApplicationLogger();

        logger.info("Application started");
        logger.error("Invalid request");
    }
}
