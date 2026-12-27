import { defineSpringChapter } from './spring-chapter'

export const javaChapter31 = defineSpringChapter({
  number: 31,
  id: 'java-systems-31',
  description: "Enrollment is slow even though the process is up. Use probes, measurements, logs and spans to find the delay and verify the diagnosis.",
  objectives: ["Take the catalog down. Compare a mandatory dependency with an optional one and inspect readiness and liveness.","Adjust one slow observation. Recompute total, mean, max and percentile from samples.","Interleave two requests. Follow a correlation ID across process logs with and without propagation.","Move a slow child span. Compute the critical path for parallel and sequential branches.","Vary the sample decision and exporter status. Follow spans through OpenTelemetry to Zipkin or Jaeger."],
  prerequisites: ["Recall what a rejected call looks like in 30.3. Distinguish work blocked locally from work reaching Catalog."],
  tags: ["Actuator","Micrometer","OpenTelemetry","Zipkin","Jaeger","observability"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["Actuator probes",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Micrometer and latency",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Correlating logs",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Distributed trace waterfall",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Sampling and export",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
