package edu.knowledgehub.web;

import edu.knowledgehub.jdbc.Database;
import edu.knowledgehub.jdbc.JdbcStudentDao;
import edu.knowledgehub.jdbc.StudentService;
import jakarta.servlet.ServletContextEvent;
import jakarta.servlet.ServletContextListener;
import jakarta.servlet.annotation.WebListener;

@WebListener
public final class AppListener implements ServletContextListener {
    public static final String SERVICE = StudentService.class.getName();
    private Database database;

    @Override public void contextInitialized(ServletContextEvent event) {
        // Failure here intentionally stops deployment rather than running with a half-configured store.
        database = new Database();
        event.getServletContext().setAttribute(SERVICE, new StudentService(new JdbcStudentDao(database.dataSource())));
    }
    @Override public void contextDestroyed(ServletContextEvent event) {
        if (database != null) database.close();
    }
}
