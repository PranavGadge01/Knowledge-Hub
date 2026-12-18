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
import { javaVolumes } from './java/roadmap'
import type { Chapter, Subject } from './types'

export const chapters: Chapter[] = [javaChapter, javaChapter02, javaChapter03, javaChapter04, javaChapter05,
  javaChapter06, javaChapter07, javaChapter08, javaChapter09, javaChapter10, javaChapter11, javaChapter12, javaChapter13, javaChapter14]
export const subjects: Subject[] = [{
  id: 'java',
  name: 'Java Master Notes',
  shortName: 'Java',
  description: 'From the JVM and Core Java to Spring Boot, distributed systems, and production deployment.',
  collection: { id: 'java-master-notes', title: 'Java Master Notes' },
  guide: 'java/handbook-guide.mdx',
  volumes: javaVolumes,
}]
