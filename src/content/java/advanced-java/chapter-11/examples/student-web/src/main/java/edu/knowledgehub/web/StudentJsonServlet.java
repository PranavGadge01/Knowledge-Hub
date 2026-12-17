package edu.knowledgehub.web;

import com.fasterxml.jackson.databind.ObjectMapper;
import edu.knowledgehub.jdbc.Student;
import edu.knowledgehub.jdbc.StudentService;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Map;

@WebServlet("/api/students")
public final class StudentJsonServlet extends HttpServlet {
    private final ObjectMapper mapper = new ObjectMapper(); // Configure before concurrent use.
    private StudentService service;
    public record StudentSummary(long id, String name, long departmentId) {}
    @Override public void init() throws ServletException {
        service = (StudentService) getServletContext().getAttribute(AppListener.SERVICE);
        if (service == null) throw new ServletException("Student service unavailable");
    }
    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("application/json;charset=UTF-8"); response.setHeader("Cache-Control", "no-store");
        try {
            var students = service.list().stream().map(StudentJsonServlet::summary).toList();
            mapper.writeValue(response.getWriter(), students);
        } catch (SQLException error) {
            getServletContext().log("Student JSON lookup failed", error); response.setStatus(503);
            mapper.writeValue(response.getWriter(), Map.of("error", "Service unavailable"));
        }
    }
    private static StudentSummary summary(Student s) { return new StudentSummary(s.id(), s.name(), s.departmentId()); }
}
