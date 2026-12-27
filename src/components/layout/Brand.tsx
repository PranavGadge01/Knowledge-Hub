import { Link } from 'react-router-dom'
import { site } from '../../app/config'

export function Wordmark({symbolOnly=false}:{symbolOnly?:boolean}){
  return <Link to="/" className="brand" aria-label={site.name}>
    <img id={symbolOnly?'bear':undefined} src="/arctic/mark.svg" width="38" height="32" alt=""/>
    {!symbolOnly && <span>{site.name}</span>}
  </Link>
}
