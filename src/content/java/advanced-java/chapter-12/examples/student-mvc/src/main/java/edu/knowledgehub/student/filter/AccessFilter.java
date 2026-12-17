package edu.knowledgehub.student.filter;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
public final class AccessFilter implements Filter {
 public void doFilter(ServletRequest raw,ServletResponse output,FilterChain chain)throws IOException,ServletException{
  var request=(HttpServletRequest)raw;var response=(HttpServletResponse)output;var session=request.getSession(false);
  if(session==null||session.getAttribute("userId")==null){response.sendRedirect(request.getContextPath()+"/login");return;}
  response.setHeader("Cache-Control","no-store");String path=request.getPathInfo();
  if(path!=null&&!path.equals("/dashboard")&&!path.equals("/")&&!"ADMIN".equals(session.getAttribute("role"))){response.sendError(403);return;}
  chain.doFilter(request,response);
 }
}
