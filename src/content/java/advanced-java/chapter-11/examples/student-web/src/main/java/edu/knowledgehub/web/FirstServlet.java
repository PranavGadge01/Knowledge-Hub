package edu.knowledgehub.web;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
@WebServlet({"/dispatch/forward", "/dispatch/include"})
public final class FirstServlet extends HttpServlet {
    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException, ServletException {
        response.setContentType("text/plain;charset=UTF-8");
        System.out.println("In The First SERVLET");
        if (request.getServletPath().endsWith("forward")) {
            request.getRequestDispatcher("/dispatch/second").forward(request, response);
            System.out.println("In The First SERVLET after work done in Second servlet");
            return; // Java control returns, but the forwarded synchronous response is complete.
        }
        request.getRequestDispatcher("/dispatch/second").include(request, response);
        response.getWriter().println("End of Servlet1");
    }
}
