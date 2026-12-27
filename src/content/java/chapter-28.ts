import { defineSpringChapter } from './spring-chapter'

export const javaChapter28 = defineSpringChapter({
  number: 28,
  id: 'java-systems-28',
  description: "A booking screen needs a course title now. An email can wait. Follow both requests and decide what the caller can safely tell a student.",
  objectives: ["Change worker duration. Compare the user wait in a synchronous call and an accepted job.","Select a catalog response. Watch a blocking call distinguish data, absence and unavailability.","Schedule four lookups on one or two lanes. Predict wall time and peak in-flight work.","Change the provider path independently of the contract. Resolve the outgoing request and failure.","Move the deadline across commit and reply. Inspect what the caller knows versus what actually happened."],
  prerequisites: ["Trace the split in 27.4. Identify the local database operation and the call that now crosses a process boundary."],
  tags: ["HTTP","RestTemplate","RestClient","WebClient","Feign","timeout"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["Waiting and acceptance",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["RestClient and RestTemplate",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["WebClient and concurrency",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Feign and HTTP interfaces",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Deadlines and ambiguous results",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
