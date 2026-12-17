package edu.knowledgehub.web;

import edu.knowledgehub.jdbc.Student;
import edu.knowledgehub.jdbc.StudentInput;
import edu.knowledgehub.jdbc.StudentService;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.sql.SQLException;
import java.util.Optional;
import java.util.UUID;

@WebServlet("/students/*")
public final class StudentServlet extends HttpServlet {
    private StudentService service; // Immutable collaborator after init; never current-user data.
    @Override public void init() throws ServletException {
        service = (StudentService) getServletContext().getAttribute(AppListener.SERVICE);
        if (service == null) throw new ServletException("Student service unavailable");
    }
    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        try {
            String path = path(request);
            if (path.isEmpty()) {
                String q = request.getParameter("q");
                if (q != null && q.length() > 120) throw new IllegalArgumentException("Search must be at most 120 characters");
                Html.list(request, response, q == null || q.isBlank() ? service.list() : service.search(q));
            } else if (path.equals("new")) Html.form(request, response, null);
            else {
                String[] parts = path.split("/");
                if (parts.length > 2 || parts.length == 2 && !parts[1].equals("edit")) { missing(request, response); return; }
                Optional<Student> student = service.find(id(parts[0]));
                if (student.isEmpty()) { missing(request, response); return; }
                if (parts.length == 2) Html.form(request, response, student.get()); else Html.details(request, response, student.get());
            }
        } catch (IllegalArgumentException e) { Html.message(request, response, 400, "Invalid input", e.getMessage()); }
        catch (SQLException e) { databaseError(request, response, e); }
    }
    @Override protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setHeader("Cache-Control", "no-store");
        if (request.getContentType() == null || !request.getContentType().split(";", 2)[0].trim().equalsIgnoreCase("application/x-www-form-urlencoded")) {
            Html.message(request, response, 415, "Unsupported content type", "Submit the URL-encoded HTML form."); return;
        }
        if (!Csrf.valid(request)) { Html.message(request, response, 403, "Request rejected", "Reload the form and try again."); return; }
        try {
            String path = path(request); long resultId;
            if (path.isEmpty()) resultId = service.add(input(request)).id();
            else {
                String[] parts = path.split("/");
                if (parts.length != 2 || !(parts[1].equals("edit") || parts[1].equals("delete"))) { missing(request, response); return; }
                resultId = id(parts[0]);
                boolean changed = parts[1].equals("delete") ? service.delete(resultId) : service.update(resultId, input(request));
                if (!changed) { missing(request, response); return; }
                if (parts[1].equals("delete")) { redirect(response, Html.base(request)); return; }
            }
            redirect(response, Html.base(request) + "/" + resultId);
        } catch (IllegalArgumentException e) { Html.message(request, response, 400, "Invalid input", e.getMessage()); }
        catch (SQLException e) { databaseError(request, response, e); }
    }
    private static String path(HttpServletRequest request) { String p = request.getPathInfo(); return p == null || p.equals("/") ? "" : p.substring(1); }
    static long id(String value) {
        try { long id = Long.parseLong(value); if (id <= 0) throw new NumberFormatException(); return id; }
        catch (NumberFormatException e) { throw new IllegalArgumentException("ID must be a positive whole number"); }
    }
    private static StudentInput input(HttpServletRequest request) { return new StudentInput(request.getParameter("name"), request.getParameter("email"), id(request.getParameter("departmentId"))); }
    private static void redirect(HttpServletResponse response, String target) { response.setStatus(303); response.setHeader("Location", target); }
    private static void missing(HttpServletRequest request, HttpServletResponse response) throws IOException { Html.message(request, response, 404, "Student not found", "No matching student or action exists."); }
    private void databaseError(HttpServletRequest request, HttpServletResponse response, SQLException error) throws IOException {
        String reference = UUID.randomUUID().toString();
        getServletContext().log("Student operation failed; reference=" + reference, error);
        String state = error.getSQLState();
        boolean conflict = state != null && state.startsWith("23");
        Html.message(request, response, conflict ? 409 : 503, conflict ? "Data conflict" : "Service unavailable", conflict ? "A unique value, department or related record prevents this change." : "The operation could not finish. Reference: " + reference);
    }
}
