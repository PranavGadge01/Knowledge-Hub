package edu.knowledgehub.student.controller;
import edu.knowledgehub.student.service.StudentService;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.sql.SQLException;
public final class AuthController extends HttpServlet {
 private StudentService service(){return (StudentService)getServletContext().getAttribute("studentService");}
 protected void doGet(HttpServletRequest request,HttpServletResponse response)throws ServletException,IOException{
  if(request.getServletPath().equals("/logout")){response.sendError(405);return;}
  Web.token(request.getSession());response.setHeader("Cache-Control","no-store");request.setAttribute("register",request.getServletPath().equals("/register"));request.getRequestDispatcher("/WEB-INF/views/auth.jsp").forward(request,response);
 }
 protected void doPost(HttpServletRequest request,HttpServletResponse response)throws ServletException,IOException{
  if(!Web.validCsrf(request)){response.sendError(403);return;}
  String route=request.getServletPath();if(route.equals("/logout")){request.getSession(false).invalidate();Web.redirect(request,response,"/login");return;}
  String email=request.getParameter("email"),password=request.getParameter("password");if(email==null||password==null){response.sendError(400);return;}
  try{
   if(route.equals("/register")){service().register(request.getParameter("name"),email,password.toCharArray());Web.redirect(request,response,"/login?registered=1");return;}
   var user=service().login(email,password.toCharArray());if(user.isPresent()){var s=request.getSession();request.changeSessionId();s.setAttribute("userId",user.get().id());s.setAttribute("email",user.get().email());s.setAttribute("role",user.get().role());s.setMaxInactiveInterval(1800);s.removeAttribute("csrf");Web.token(s);Web.redirect(request,response,"/app/dashboard");return;}
   request.setAttribute("error","Invalid email or password.");response.setStatus(401);
  }catch(IllegalArgumentException e){request.setAttribute("error",e.getMessage());response.setStatus(400);}catch(SQLException e){getServletContext().log("Account operation failed",e);request.setAttribute("error","Unable to process this account. Check your details or try later.");response.setStatus(400);}
  request.setAttribute("register",route.equals("/register"));request.getRequestDispatcher("/WEB-INF/views/auth.jsp").forward(request,response);
 }
}
