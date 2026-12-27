import { defineSpringChapter } from './spring-chapter'

export const javaChapter15 = defineSpringChapter({
  number: 15,
  id: 'java-spring-15',
  description: 'Who hands Car its Engine? Follow the very same constructor through a manual build, an XML bean definition, a component scan and a Java factory.',
  objectives: ['Locate the composition root and distinguish IoC from DI.', 'Wire Car three ways and diagnose failures before drive runs.'],
  prerequisites: ['Run Garage in 14.8 and identify the constructor argument that changes when the engine changes.'],
  tags: ['ApplicationContext', 'BeanFactory', 'dependency injection', 'circular dependency'],
  sources: [
    { file: '7.pdf', pages: [1, 1] },
    { file: '9.pdf', pages: [1, 3] },
  ],
  lessons: [
    ['Moving construction to the caller', [{ file: '7.pdf', pages: [1, 1] }, { file: '9.pdf', pages: [1, 1] }]],
    ['Bean definitions and the container', [{ file: '7.pdf', pages: [1, 1] }, { file: '9.pdf', pages: [1, 1] }]],
    ['Wiring by XML and component scanning', [{ file: '7.pdf', pages: [1, 1] }, { file: '9.pdf', pages: [1, 1] }]],
    ['Java configuration and third-party objects', [{ file: '7.pdf', pages: [1, 1] }, { file: '9.pdf', pages: [1, 1] }]],
    ['Constructor, setter and field injection', [{ file: '9.pdf', pages: [1, 3] }]],
    ['Distinguishing missing, ambiguous and cyclic graphs', [{ file: '9.pdf', pages: [1, 2] }]],
  ],
})
