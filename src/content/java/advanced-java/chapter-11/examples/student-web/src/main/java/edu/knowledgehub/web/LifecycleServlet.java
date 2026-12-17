package edu.knowledgehub.web;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.annotation.WebInitParam;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.concurrent.atomic.AtomicLong;
@WebServlet(value="/lifecycle", loadOnStartup=1, initParams=@WebInitParam(name="greeting", value="Lifecycle demonstration"))
public final class LifecycleServlet extends HttpServlet {
    private final AtomicLong requests = new AtomicLong();
    private String greeting;
    @Override public void init() { greeting = getInitParameter("greeting"); getServletContext().log("LifecycleServlet init: " + greeting); }
    @Override protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("text/plain;charset=UTF-8");
        response.getWriter().println(greeting + "\nRequest count: " + requests.incrementAndGet() + "\nThread: " + Thread.currentThread().getName());
    }
    @Override public void destroy() { getServletContext().log("LifecycleServlet destroy; diagnostic count=" + requests.get()); }
}
