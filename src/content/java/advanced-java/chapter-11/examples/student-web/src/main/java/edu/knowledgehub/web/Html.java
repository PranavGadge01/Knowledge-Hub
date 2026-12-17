package edu.knowledgehub.web;

import edu.knowledgehub.jdbc.Student;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.List;

final class Html {
    private Html() {}
    static String escape(String value) {
        if (value == null) return "";
        return value.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }
    static String base(HttpServletRequest request) { return request.getContextPath() + "/students"; }
    static void start(HttpServletRequest request, HttpServletResponse response, int status, String title) throws IOException {
        response.setStatus(status); response.setContentType("text/html;charset=UTF-8"); response.setHeader("Cache-Control", "no-store");
        PrintWriter out = response.getWriter();
        out.print("<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>" + escape(title) + "</title>");
        out.print("<style>body{font:1rem system-ui;max-width:60rem;margin:2rem auto;padding:0 1rem;line-height:1.5}label{display:block;margin:.8rem 0}input,button{font:inherit;padding:.4rem}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:.5rem;text-align:left}a{color:#0645ad}form{margin:1rem 0}</style><body><nav><a href=\"" + escape(base(request)) + "\">Students</a></nav><h1>" + escape(title) + "</h1>");
    }
    static void end(HttpServletResponse response) throws IOException { response.getWriter().print("</body></html>"); }
    static void message(HttpServletRequest request, HttpServletResponse response, int status, String title, String message) throws IOException {
        start(request, response, status, title); response.getWriter().print("<p>" + escape(message) + "</p>"); end(response);
    }
    static void list(HttpServletRequest request, HttpServletResponse response, List<Student> students) throws IOException {
        start(request, response, 200, "Student Management"); PrintWriter out = response.getWriter(); String base = escape(base(request));
        out.print("<p>This learning application has no authentication. Use only an isolated local database.</p><a href=\"" + base + "/new\">Register a student</a>");
        out.print("<form method=\"get\" action=\"" + base + "\"><label>Search name <input name=\"q\" maxlength=\"120\" value=\"" + escape(request.getParameter("q")) + "\"></label><button>Search</button></form>");
        out.print("<table><thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Department</th></tr></thead><tbody>");
        for (Student s : students) out.print("<tr><td><a href=\"" + base + "/" + s.id() + "\">" + s.id() + "</a></td><td>" + escape(s.name()) + "</td><td>" + escape(s.email()) + "</td><td>" + s.departmentId() + "</td></tr>");
        out.print("</tbody></table><p>" + students.size() + " result(s)</p>"); end(response);
    }
    static void details(HttpServletRequest request, HttpServletResponse response, Student s) throws IOException {
        start(request, response, 200, "Student " + s.id()); PrintWriter out = response.getWriter(); String base = escape(base(request));
        out.print("<dl><dt>Name</dt><dd>" + escape(s.name()) + "</dd><dt>Email</dt><dd>" + escape(s.email()) + "</dd><dt>Department ID</dt><dd>" + s.departmentId() + "</dd></dl><a href=\"" + base + "/" + s.id() + "/edit\">Edit</a>");
        out.print("<form method=\"post\" action=\"" + base + "/" + s.id() + "/delete\"><input type=\"hidden\" name=\"csrf\" value=\"" + escape(Csrf.token(request)) + "\"><button>Delete student</button></form>"); end(response);
    }
    static void form(HttpServletRequest request, HttpServletResponse response, Student student) throws IOException {
        boolean edit = student != null; start(request, response, 200, edit ? "Edit student" : "Register student"); PrintWriter out = response.getWriter();
        String target = base(request) + (edit ? "/" + student.id() + "/edit" : "");
        out.print("<form method=\"post\" action=\"" + escape(target) + "\"><input type=\"hidden\" name=\"csrf\" value=\"" + escape(Csrf.token(request)) + "\">");
        out.print("<label>Name <input name=\"name\" required maxlength=\"120\" value=\"" + escape(edit ? student.name() : "") + "\"></label>");
        out.print("<label>Email <input name=\"email\" type=\"email\" required maxlength=\"254\" value=\"" + escape(edit ? student.email() : "") + "\"></label>");
        out.print("<label>Existing department ID <input name=\"departmentId\" type=\"number\" min=\"1\" required value=\"" + (edit ? student.departmentId() : 1) + "\"></label><button>Save student</button></form>"); end(response);
    }
}
