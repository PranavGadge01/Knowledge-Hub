import { defineSpringChapter } from './spring-chapter'

export const javaChapter30 = defineSpringChapter({
  number: 30,
  id: 'java-systems-30',
  description: "Change a timeout, observe two replicas disagree and decide how to protect a healthy service from a failing neighbor.",
  objectives: ["Switch profile and repository label. Show the winning property and effect of a fetch failure.","Move replicas between two config revisions and observe a mixed fleet before convergence.","Walk through minimum calls, sliding-window failures, open wait and a permitted recovery probe.","Change the attempt cap and transient outage. Separate spent time from backoff and stop on permanent failure.","Slide arrival count across a refill boundary. Count admissions and rejections.","Compete for shared or reserved slots. Identify stranded capacity and protect enrollment."],
  prerequisites: ["Recall how a gateway selects an instance in 29.4 and how a caller deadline limits waiting in 28.5."],
  tags: ["Config Server","Resilience4j","circuit breaker","backoff","rate limit","bulkhead","Hystrix"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["Config Server resolution",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Rolling out a property change",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Circuit breaker states",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Retries and backoff",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Rate limits",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Bulkheads and isolation",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
