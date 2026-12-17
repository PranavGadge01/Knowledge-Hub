# Chapter 11 technical corrections

Declared target: Java 17, Jakarta Servlet 6.1, Tomcat 11. Checked official documentation on 2026-12-15. The working reference captures are under tmp/official/chapter-11. Original snippets/wording remain in examples/source-original and the PDF; additions and corrections are identified in lesson prose.

| Source issue | Preserved context and correction | Evidence |
| --- | --- | --- |
| Internet required; server must be powerful | Client/server are roles. Localhost and private networks work; roles can share a machine. Capacity depends on workload. | HTTP semantics is independent of public-network deployment; RFC 9110. |
| Static never changes; dynamic cannot be cached | Stored static resources can be updated and dynamic representations can be cached when policy permits. Client-side updates are separate. | RFC 9110 representations and RFC 9111 caching model. |
| javax.servlet hierarchy beside jakarta examples | Mark legacy namespace; target jakarta.servlet. javax.sql remains JDBC Java SE. | Servlet 6.1 API; Java 17 javax.sql API. |
| Tomcat described broadly as application server | Describe its supported Jakarta subset; JSP support alone does not make it the full Jakarta EE platform. | Tomcat version matrix documents supported specification versions. |
| init always at server startup / once globally | init is once per instance after construction; lazy versus eager loading depends on configuration; redeploy creates new lifecycle. | Servlet spec 2.3.1–2.3.2; deployment initialization ordering. |
| requestCount++ safe; refresh always changes thread | Plain increment races; AtomicLong is an isolated diagnostic fix. Pooled threads can be reused. Shared request fields are unsafe. | Servlet spec 2.3.3.1, 2.3.3.4; Java AtomicLong contract. |
| Method table says no GET/DELETE body categorically | Such content has no generally defined semantics and can be rejected; do not teach a universal byte-level impossibility. Safe/idempotent describe intended effect, not response equality. | RFC 9110 9.2, 9.3.1, 9.3.5. |
| Servlet 6.1 adds PATCH callback beyond original table | Add doPatch as a labeled target-version supplement. PATCH is not inherently safe or idempotent. | Servlet 6.1 HttpServlet API; RFC 5789. |
| POST treated as private | Body visibility differs from query but does not encrypt. HTTPS is required for transport confidentiality; hidden fields remain untrusted. | RFC 9110 HTTPS semantics; browser client trust boundary. |
| getParameter for every body | Distinguish query, supported URL-encoded/multipart form and arbitrary JSON; select charset before parameter read. | Servlet request API/spec request parameters and encoding. |
| Concatenated JSON and unescaped HTML | Preserve source code in extract, teach serializer/DTO and context-appropriate HTML encoding. Project serializes JSON and escapes text/quoted attributes. | Jackson ObjectMapper API; serializer/HTML tests provide implementation evidence. |
| Forward “transfer control” implies no Java return | Preserve the doubt and exact three-line console observation. Synchronous forward can return Java control after completion of response; handler then returns. Async dispatch is separate. | Servlet spec request dispatch chapter and API; actual Tomcat test console/body. |
| Post-forward println necessarily throws quoted sendRedirect exception | Do not assert this. Redirect after commit has its own IllegalStateException rule; exact post-forward writer behavior is not established by that diagnostic. | HttpServletResponse.sendRedirect API; forward contract. |
| include can alter response metadata | Include adds body content but status/header changes are ignored. | RequestDispatcher.include API. |
| “save database logic here” presented as a finished ProductServlet | Label the source as dispatch outline. Supply a standalone real JDBC Student WAR with validation/resource ownership/constraints. | Source4 p12–13 and project code/tests. |

Official references used:

- [Jakarta Servlet 6.1 specification](https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1)
- [RequestDispatcher](https://jakarta.ee/specifications/servlet/6.1/apidocs/jakarta.servlet/jakarta/servlet/RequestDispatcher.html)
- [ServletResponse](https://jakarta.ee/specifications/servlet/6.1/apidocs/jakarta.servlet/jakarta/servlet/ServletResponse.html)
- [HttpServletResponse](https://jakarta.ee/specifications/servlet/6.1/apidocs/jakarta.servlet/jakarta/servlet/http/HttpServletResponse.html)
- [HttpServlet](https://jakarta.ee/specifications/servlet/6.1/apidocs/jakarta.servlet/jakarta/servlet/http/HttpServlet.html)
- [Tomcat versions](https://tomcat.apache.org/whichversion.html) — fetched matrix: Tomcat 11.0.30, Servlet 6.1, Java 17 and later.
- [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html), [RFC 9113 HTTP/2](https://www.rfc-editor.org/rfc/rfc9113.html), [RFC 9114 HTTP/3](https://www.rfc-editor.org/rfc/rfc9114.html)

The browser web search tool returned empty results in this agent session. Official references above were successfully retrieved directly over HTTPS, saved locally and inspected for the relevant clauses; no search-result quotation or source attribution is invented.
