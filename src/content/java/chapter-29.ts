import { defineSpringChapter } from './spring-chapter'

export const javaChapter29 = defineSpringChapter({
  number: 29,
  id: 'java-systems-29',
  description: "A healthy catalog has moved to a new address. Track the address from registration to discovery, selection and the final gateway route.",
  objectives: ["Stop heartbeats and step through the lease, eviction check and registry snapshot.","Change the catalog address and refresh one reader. Show why stale lists cause failed calls.","Change pool membership during six round-robin selections. Inspect counts and health exclusions.","Vary method and route order. Resolve the first matching route before stripping a prefix.","Animate inbound checks and reverse response filters. Short-circuit a request at the edge and place Zuul in context."],
  prerequisites: ["Find the fixed Catalog URL used by Enrollment in Chapter 28. Predict what happens if Catalog restarts on a different port."],
  tags: ["Eureka","Spring Cloud Gateway","LoadBalancer","Zuul"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[3,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["Eureka registration and leases",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Discovery caches",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Balancing a pool",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Gateway route predicates",[{"file":"cwd syllabus(1).pdf","pages":[3,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Filter order and the return path",[{"file":"cwd syllabus(1).pdf","pages":[3,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
