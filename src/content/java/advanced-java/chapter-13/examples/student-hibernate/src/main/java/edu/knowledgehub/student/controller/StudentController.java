package edu.knowledgehub.student.controller;
import edu.knowledgehub.student.service.StudentService;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.sql.SQLException;
import java.util.Set;
public final class StudentController extends HttpServlet {
 private static final Set<String> KINDS=Set.of("students","courses","departments");
 private StudentService service(){return (StudentService)getServletContext().getAttribute("studentService");}
 private String kind(HttpServletRequest request){String p=request.getPathInfo();return p==null||p.equals("/")?"dashboard":p.substring(1);}
 protected void doGet(HttpServletRequest request,HttpServletResponse response)throws ServletException,IOException{
  Web.token(request.getSession());String kind=kind(request);
  if(kind.equals("dashboard")){if("ADMIN".equals(request.getSession().getAttribute("role"))){for(String key:KINDS)request.setAttribute(key+"Count",service().count(key,""));}request.getRequestDispatcher("/WEB-INF/views/dashboard.jsp").forward(request,response);return;}
  if(!KINDS.contains(kind)){response.sendError(404);return;}String q=request.getParameter("q");q=q==null?"":q.trim();if(q.length()>120){response.sendError(400);return;}
  long count=service().count(kind,q),pages=Math.max(1,(count+9)/10);int page=(int)Math.max(1,Math.min(pages,Web.number(request.getParameter("page"),1)));
  request.setAttribute("kind",kind);request.setAttribute("q",q);request.setAttribute("page",page);request.setAttribute("pages",pages);request.setAttribute("rows",service().list(kind,q,page));request.setAttribute("departments",service().list("departments","",1));
  request.getRequestDispatcher("/WEB-INF/views/manage.jsp").forward(request,response);
 }
 protected void doPost(HttpServletRequest request,HttpServletResponse response)throws ServletException,IOException{
  String kind=kind(request);if(!KINDS.contains(kind)){response.sendError(404);return;}if(!Web.validCsrf(request)){response.sendError(403);return;}
  try{long id=Web.number(request.getParameter("id"),0);if("delete".equals(request.getParameter("action")))service().delete(kind,id);else{String parent=request.getParameter("departmentId");service().save(kind,id,request.getParameter("name"),request.getParameter("detail"),parent==null||parent.isBlank()?null:Web.number(parent,-1));}Web.redirect(request,response,"/app/"+kind);
  }catch(IllegalArgumentException e){request.setAttribute("error",e.getMessage());response.setStatus(400);doGet(request,response);}catch(SQLException e){getServletContext().log("Record update failed",e);request.setAttribute("error","Cannot save: check unique email/code, department and related records.");response.setStatus(400);doGet(request,response);}
 }
}
