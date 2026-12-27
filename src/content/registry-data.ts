import { javaChapter } from './java/chapter'
import { javaChapter02 } from './java/chapter-02'
import { javaChapter03 } from './java/chapter-03'
import { javaChapter04 } from './java/chapter-04'
import { javaChapter05 } from './java/chapter-05'
import { javaChapter06 } from './java/chapter-06'
import { javaChapter07 } from './java/chapter-07'
import { javaChapter08 } from './java/chapter-08'
import { javaChapter09 } from './java/chapter-09'
import { javaChapter10 } from './java/chapter-10'
import { javaChapter11 } from './java/chapter-11'
import { javaChapter12 } from './java/chapter-12'
import { javaChapter13 } from './java/chapter-13'
import { javaChapter14 } from './java/chapter-14'
import { javaChapter15 } from './java/chapter-15'
import { javaChapter16 } from './java/chapter-16'
import { javaChapter17 } from './java/chapter-17'
import { javaChapter18 } from './java/chapter-18'
import { javaChapter19 } from './java/chapter-19'
import { javaChapter20 } from './java/chapter-20'
import { javaChapter21 } from './java/chapter-21'
import { javaChapter22 } from './java/chapter-22'
import { javaChapter23 } from './java/chapter-23'
import { javaChapter24 } from './java/chapter-24'
import { javaChapter25 } from './java/chapter-25'
import { javaChapter26 } from './java/chapter-26'
import { javaChapter27 } from './java/chapter-27'
import { javaChapter28 } from './java/chapter-28'
import { javaChapter29 } from './java/chapter-29'
import { javaChapter30 } from './java/chapter-30'
import { javaChapter31 } from './java/chapter-31'
import { javaChapter32 } from './java/chapter-32'
import { javaChapter33 } from './java/chapter-33'
import { javaVolumes } from './java/roadmap'
import type { Chapter, Subject } from './types'

export const chapters: Chapter[] = [javaChapter, javaChapter02, javaChapter03, javaChapter04, javaChapter05,
  javaChapter06, javaChapter07, javaChapter08, javaChapter09, javaChapter10, javaChapter11, javaChapter12, javaChapter13, javaChapter14,
  javaChapter15, javaChapter16, javaChapter17, javaChapter18,
  javaChapter19, javaChapter20, javaChapter21, javaChapter22, javaChapter23, javaChapter24, javaChapter25, javaChapter26,
  javaChapter27, javaChapter28, javaChapter29, javaChapter30, javaChapter31, javaChapter32, javaChapter33]
export const subjects: Subject[] = [{
  id: 'java',
  name: 'Java Master Notes',
  shortName: 'Java',
  description: 'From the JVM and Core Java to Spring Boot, distributed systems, and production deployment.',
  collection: { id: 'java-master-notes', title: 'Java Master Notes' },
  guide: 'java/handbook-guide.mdx',
  volumes: javaVolumes,
}]
