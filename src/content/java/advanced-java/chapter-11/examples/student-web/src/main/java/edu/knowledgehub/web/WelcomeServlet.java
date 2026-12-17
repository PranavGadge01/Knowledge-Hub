package edu.knowledgehub.web;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;
import java.io.IOException;
import java.time.Instant;
@WebServlet("/welcome")
public final class WelcomeServlet extends HttpServlet {
    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        HttpSession session = request.getSession(false);
        Object value = session == null ? null : session.getAttribute("username");
        String name = value instanceof String text && !text.isBlank() ? text : "Guest";
        Html.start(request, response, 200, "Welcome");
        response.getWriter().print("<p>Hello, " + Html.escape(name) + "</p><p>Server time: " + Instant.now() + "</p>"); Html.end(response);
    }
}
