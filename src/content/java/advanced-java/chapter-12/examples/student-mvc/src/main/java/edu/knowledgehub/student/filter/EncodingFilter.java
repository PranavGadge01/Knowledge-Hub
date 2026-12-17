package edu.knowledgehub.student.filter;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
public final class EncodingFilter implements Filter {
 public void doFilter(ServletRequest request,ServletResponse response,FilterChain chain)throws IOException,ServletException{
  request.setCharacterEncoding("UTF-8");response.setCharacterEncoding("UTF-8");
  HttpServletResponse out=(HttpServletResponse)response;out.setHeader("X-Content-Type-Options","nosniff");out.setHeader("Referrer-Policy","same-origin");out.setHeader("Content-Security-Policy","default-src 'self'; style-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'");
  long start=System.nanoTime();try{chain.doFilter(request,response);}finally{request.getServletContext().log(((HttpServletRequest)request).getMethod()+" "+((HttpServletRequest)request).getRequestURI()+" in "+(System.nanoTime()-start)/1_000_000+" ms");}
 }
}
