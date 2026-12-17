import type { Chapter } from '../types'
const entries = [
 ['12.1','RequestDispatcher: forward, include and response ownership',14,26],
 ['12.2','Redirects, parameters, attributes and Post/Redirect/Get',27,27],
 ['12.3','Cookies, URL rewriting and hidden fields',1,1],
 ['12.4','HttpSession, authentication and session safety',27,28],
 ['12.5','Scopes, ServletConfig and ServletContext',28,28],
 ['12.6','Filters, listeners, error pages, uploads and async',29,30],
 ['12.7','JSP translation, lifecycle and legacy syntax',14,30],
 ['12.8','Expression Language, JSTL and output encoding',14,30],
 ['12.9','MVC and the complete Student Management application',27,30],
] as const
export const javaChapter12: Chapter = {
 id:'java-advanced-12',subjectId:'java',volumeId:'advanced-java',number:12,
 path:'/library/java/advanced-java/advanced-servlets-and-jsp',title:'Advanced Servlets and JSP',
 description:'Move between resources, remember a signed-in user, protect routes and build a complete Java 17 Servlet/JSP MVC Student Management application.',
 tags:['Java 17','Servlet 6.1','JSP 4.0','Tomcat 11','MVC'],
 prerequisites:['Chapter 10 JDBC and transactions.','Chapter 11 HTTP, servlet lifecycle, form parameters and WAR deployment.'],
 objectives:['Trace forward, include and redirect boundaries and response commitment.','Use cookies, sessions and secure login/logout deliberately.','Compare scopes and build ordered filters and lifecycle listeners.','Read and write JSP with EL/JSTL, avoiding business logic in views.','Build a layered Student Management MVC application with validation, authorization, search and pagination.'],
 source:{file:'4(2).pdf',pages:[14,30]},additionalSources:[{file:'5(2).pdf',pages:[1,1]}],
 intro:'java/advanced-java/chapter-12/sections/intro.mdx',
 sections:entries.map(([number,title,first,last])=>{const key=number.replace('.','-');return{id:'java-advanced-12:'+key,number,title,anchor:'section-'+key,file:'java/advanced-java/chapter-12/sections/'+key+'.mdx',sources:['12.7','12.8','12.9'].includes(number)?undefined:number==='12.3'?[{file:'5(2).pdf',pages:[1,1]}]:[{file:'4(2).pdf',pages:[first,last]}]}}),
 relatedChapters:[{volumeId:'advanced-java',number:10,title:'JDBC and Databases'},{volumeId:'advanced-java',number:11,title:'Web Fundamentals and Servlets'},{volumeId:'advanced-java',number:13,title:'Hibernate ORM'}],
 revision:'java/advanced-java/chapter-12/revision.mdx',practice:'java/advanced-java/chapter-12/practice.mdx',challenges:'java/advanced-java/chapter-12/challenges.mdx',
 simulationSet:'java-advanced',modes:['notes','revision','practice'],status:'available',
}

