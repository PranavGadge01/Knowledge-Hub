import { chapters } from '../src/content/library'
import { chapter27 } from '../src/components/distributed/chapter27'
import { chapter28 } from '../src/components/distributed/chapter28'
import { chapter29 } from '../src/components/distributed/chapter29'
import { chapter30 } from '../src/components/distributed/chapter30'
import { chapter31 } from '../src/components/distributed/chapter31'
import { chapter32 } from '../src/components/distributed/chapter32'
import { chapter33 } from '../src/components/distributed/chapter33'

export const systems = chapters.filter(c=>c.volumeId==='microservices-and-distributed-systems')
export const models = [chapter27, chapter28, chapter29, chapter30, chapter31, chapter32, chapter33]
