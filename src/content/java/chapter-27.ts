import { defineSpringChapter } from './spring-chapter'

export const javaChapter27 = defineSpringChapter({
  number: 27,
  id: 'java-systems-27',
  description: "A student wants the last seat in Spring. Decide which decisions need one database transaction and which can cross a network.",
  objectives: ["Deploy a catalog edit with a shared release or split services. Count the processes touched.","Move the seat invariant between a local owner and a check across two services. Race two buyers.","Compare a live lookup with a projection after a rename. Expose the stale copy and delivery gap.","Turn a local module into a Boot process behind a port. Break its contract, cut traffic over and roll back.","Add required dependencies with independent availability. Calculate joint uptime and reveal the shared-failure assumption."],
  prerequisites: ["Identify the DAO, controller and protected course lookup in Chapter 26. Use JDK 17 or newer and Maven 3.9 for Course Network."],
  tags: ["microservices","monolith","service boundary","Spring Cloud"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["One release or two?",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Where does the rule belong?",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Database per service",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Extract the catalog safely",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["What does a dependency cost?",[{"file":"cwd syllabus(1).pdf","pages":[3,3]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
