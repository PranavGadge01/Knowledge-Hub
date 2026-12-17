import type { Assessment } from '../../../types'
export const assessment: Assessment = {
  quiz: [
    { id: 'java12-q1', question: 'Which operation creates a new browser request?', options: ['forward()', 'include()', 'sendRedirect()', 'setAttribute()'], correct: 2, explanation: 'sendRedirect tells the browser to request another URL.' },
    { id: 'java12-q2', question: 'Where should a controller place a list for a JSP rendered by forward()?', options: ['Request attributes', 'A servlet instance field', 'A cookie only', 'The JDBC Connection'], correct: 0, explanation: 'Request attributes are server-side values available to the forwarded resource.' },
    { id: 'java12-q3', question: 'What is the main purpose of changeSessionId() after login?', options: ['Compress HTML', 'Reduce session-fixation risk', 'Commit a database transaction', 'Create a second servlet'], correct: 1, explanation: 'The authenticated session receives a fresh identifier.' },
    { id: 'java12-q4', question: 'Which layer should normally contain SQL?', options: ['JSP view', 'DAO/repository', 'Cookie', 'Filter CSS'], correct: 1, explanation: 'A DAO/repository owns persistence while the JSP stays focused on presentation.' },
    { id: 'java12-q5', question: 'What does chain.doFilter do?', options: ['Passes control to the next filter or target', 'Creates a database', 'Always redirects', 'Invalidates every session'], correct: 0, explanation: 'The chain is the request pipeline.' },
  ],
  interview: [
    { id: 'java12-i1', question: 'Why does a servlet not need main()?', answer: 'The servlet container owns the process and invokes lifecycle callbacks such as init, service/doGet or doPost, and destroy.', sectionAnchor: 'section-12-1' },
    { id: 'java12-i2', question: 'Compare forward, include and redirect.', answer: 'Forward and include stay inside the server and reuse the request. Include returns to the caller; forward hands response ownership to the target. Redirect sends a response to the browser, which makes a new request and changes the URL.', sectionAnchor: 'section-12-1' },
    { id: 'java12-i3', question: 'Why are servlet instance fields dangerous for request data?', answer: 'A normal servlet instance is shared by concurrent request threads. Mutable request data in fields can be overwritten by another request.', sectionAnchor: 'section-12-5' },
    { id: 'java12-i4', question: 'Why use EL/JSTL instead of SQL in JSP?', answer: 'It keeps presentation readable, moves business and persistence logic into testable Java layers, and makes output escaping explicit.', sectionAnchor: 'section-12-8' },
    { id: 'java12-i5', question: 'How does the sample protect a login flow?', answer: 'It validates input, hashes passwords, rotates the session ID, sets an idle timeout, uses POST plus CSRF tokens for mutations, and applies an authorization filter.', sectionAnchor: 'section-12-9' },
  ],
  assignments: [
    { id: 'java12-a1', title: 'Request dispatch laboratory', description: 'Implement forward, include and redirect handlers and document URL, request attributes and response ownership after each operation.', difficulty: 'Beginner' },
    { id: 'java12-a2', title: 'Session-safe login', description: 'Add login, logout, session ID rotation, a 30-minute idle timeout and a CSRF-protected profile update.', difficulty: 'Intermediate' },
    { id: 'java12-a3', title: 'Student MVC extension', description: 'Add enrollment with seat validation, authorization, paginated search and a JSP view model while preserving PRG.', difficulty: 'Advanced' },
  ],
}
export default assessment
export const quiz = assessment.quiz
export const interview = assessment.interview
export const assignments = assessment.assignments
