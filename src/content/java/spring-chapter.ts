import type { Chapter, SourceReference } from '../types'
import { javaVolumes } from './roadmap'

type SpringChapter = Pick<Chapter,'id'|'number'|'description'|'objectives'|'prerequisites'|'tags'> & {
  sources: SourceReference[]
  lessons: [string,SourceReference[]][]
}

export function defineSpringChapter({number, sources, lessons, ...details}: SpringChapter): Chapter {
  const volume = javaVolumes.find(v=>v.chapters.some(ch=>ch.number===number))
  const entry = volume?.chapters.find(ch=>ch.number===number)
  if (!volume || !entry || !sources.length) throw new Error('Missing roadmap or source for chapter '+number)
  const folder = 'java/'+volume.id+'/chapter-'+number
  const previous = javaVolumes.flatMap(v=>v.chapters.filter(ch=>ch.number===number-1)
    .map(ch=>({volumeId:v.id,number:ch.number,title:ch.title})))
  return {
    ...details, number, subjectId:'java', volumeId:volume.id, title:entry.title,
    path:'/library/java/'+volume.id+'/'+entry.slug,
    source:sources[0], additionalSources:sources.slice(1),
    relatedChapters:previous, status:'available', modes:['notes','revision','practice'],
    intro:folder+'/sections/intro.mdx', practice:folder+'/practice.mdx',revision:folder+'/revision.mdx',
    sections:lessons.map(([title,refs],index)=>{
      const suffix=number+'-'+(index+1)
      return {id:details.id+':'+suffix,number:number+'.'+(index+1),title,anchor:'section-'+suffix,
        file:folder+'/sections/'+suffix+'.mdx',sources:refs}
    }),
  }
}
