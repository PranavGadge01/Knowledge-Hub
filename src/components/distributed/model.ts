export type Diagram =
  | { kind: 'routes'; sender:string; targets:string[]; packets:number[] }
  | { kind: 'breaker'; state: 'Closed'|'Open'|'Half-open' }
  | { kind: 'exchange'; actors: string[]; messages: [number,number,string][] }
  | { kind: 'path'; focus: number; nodes: string[] }
  | { kind: 'ledger'; rows: [string, string][] }
  | { kind: 'queue'; name: string; slots: string[] }
  | { kind: 'scale'; unit: string; max: number; bars: [string, number, number][] }
  | { kind: 'gauge'; label: string; fraction: number; value: string }

export type Result = { value: string; detail: string; diagrams: Diagram[] }
export type Experiment = {
  question: string
  input: string
  options: string[] | { min: number; max: number; step: number; unit: string }
  start: number
  stages: string[]
  run: (choice: number, stage: number) => Result
}

export const choices = (input:string, labels:string[], start=0) => ({input, options:labels, start})
export const range = (input:string, min:number, max:number, step:number, start:number, unit='') =>
  ({input, options:{min, max, step, unit}, start})
export function lab(question:string, control:Pick<Experiment,'input'|'options'|'start'>,
                    stages:string[], run:Experiment['run']): Experiment {
  return {question,...control,stages,run}
}
export const frame = (value:string,detail:string,...diagrams:Diagram[]):Result => ({value,detail,diagrams})
export const path = (focus:number,...nodes:string[]):Diagram => ({kind:'path',focus,nodes})
export const routes = (sender:string,targets:string[],packets:number[]):Diagram => ({kind:'routes',sender,targets,packets})
export const exchange = (actors:string[],messages:[number,number,string][],count:number):Diagram =>
  ({kind:'exchange',actors,messages:messages.slice(0,count)})
export const ledger = (...rows:[string,string][]):Diagram => ({kind:'ledger',rows})
export const queue = (name:string,slots:string[]):Diagram => ({kind:'queue',name,slots})
export const scale = (unit:string,max:number,...bars:[string,number,number][]):Diagram =>
  ({kind:'scale',unit,max,bars})
export const gauge = (label:string,fraction:number,value:string):Diagram => ({kind:'gauge',label,fraction,value})
export const slots = (count:number, make:(i:number)=>string) => Array.from({length:count},(_,i)=>make(i))
