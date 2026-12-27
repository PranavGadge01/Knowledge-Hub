import { defineSpringChapter } from './spring-chapter'

export const javaChapter32 = defineSpringChapter({
  number: 32,
  id: 'java-systems-32',
  description: "An accepted seat reservation must produce one notification, even if a worker crashes. Follow one event through a broker, a consumer and recovery.",
  objectives: ["Compare competing RabbitMQ workers with independent Kafka subscription positions.","Route keyed events to partitions. Check per-key order and observe a hot partition.","Assign three partitions to a changing group and inspect lag and idle consumers.","Crash a worker on either side of its write and acknowledgement. Identify loss and redelivery.","Break processing, exhaust attempts or recover. Trace the parked message into a controlled replay.","Fail a step in a seat reservation. Follow durable business actions and pending compensation.","Crash between database commit, publish and marking a row sent. Contrast dual writes with a deduplicated relay."],
  prerequisites: ["Use the transaction boundary from 27.2 and the caller’s uncertainty from 28.5. Decide how to identify the same event across retries."],
  tags: ["Kafka","RabbitMQ","partition","offset","consumer group","DLQ","saga","outbox"],
  sources: [{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}],
  lessons: [
    ["Queue delivery and log replay",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Partitions and ordering",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Offsets and consumer groups",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Publisher confirms and consumer acknowledgements",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Bounded retries and dead letters",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Saga compensation",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
    ["Transactional outbox",[{"file":"cwd syllabus(1).pdf","pages":[4,4]},{"file":"ChatGPT-Structure Java Notes Plan-20261202-1732.pdf","pages":[16,16]}]],
  ],
})
