package edu.knowledgehub.student.controller;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.security.*;
import java.nio.charset.StandardCharsets;
import java.util.Base64;
public final class Web {
 private Web(){}
 public static String token(HttpSession session){String token=(String)session.getAttribute("csrf");if(token==null){byte[] bytes=new byte[32];new SecureRandom().nextBytes(bytes);token=Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);session.setAttribute("csrf",token);}return token;}
 public static boolean validCsrf(HttpServletRequest request){var s=request.getSession(false);String expected=s==null?null:(String)s.getAttribute("csrf"),actual=request.getParameter("csrf");return expected!=null&&actual!=null&&MessageDigest.isEqual(expected.getBytes(StandardCharsets.UTF_8),actual.getBytes(StandardCharsets.UTF_8));}
 public static void redirect(HttpServletRequest request,HttpServletResponse response,String path)throws IOException{response.setStatus(303);response.setHeader("Location",response.encodeRedirectURL(request.getContextPath()+path));}
 public static long number(String value,long fallback){try{return Long.parseLong(value);}catch(NumberFormatException e){return fallback;}}
}
