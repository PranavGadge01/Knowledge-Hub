import { useState } from 'react'
import { JavaSample, Metrics, NumberField, ResetButton, Select, SimulationShell, Slots, Stage, TextField } from './controls'

export function StreamPipelineBuilder() {
  const [source, setSource] = useState('5, 2, 8, 3, 2, 10, 7')
  const [filter, setFilter] = useState('Even')
  const [map, setMap] = useState('Square')
  const [distinct, setDistinct] = useState(true)
  const [sort, setSort] = useState('Ascending')
  const [limit, setLimit] = useState(5)
  const tokens = source.split(',').map(value => value.trim()).filter(Boolean)
  const valid = tokens.length <= 20 && tokens.every(value => /^-?\d+$/.test(value) && Math.abs(Number(value)) <= 1000)
  const values = valid ? tokens.map(Number) : []
  const filtered = values.filter(value => filter === 'All' || (filter === 'Even' ? value % 2 === 0 : value % 2 !== 0))
  const mapped = filtered.map(value => map === 'Square' ? value * value : map === 'Double' ? value * 2 : value)
  const unique = distinct ? [...new Set(mapped)] : mapped
  const sorted = sort === 'None' ? unique : [...unique].sort((left, right) => sort === 'Ascending' ? left - right : right - left)
  const result = sorted.slice(0, limit)
  const stages = [['Source', values], ['After filter', filtered], ['After map', mapped], ['After distinct', unique], ['After sorting', sorted], ['Collected result', result]] as const
  const code = ['List<Integer> result = numbers.stream()',
    ...(filter !== 'All' ? ['  .filter(n -> n % 2 ' + (filter === 'Even' ? '== 0)' : '!= 0)')] : []),
    ...(map !== 'Identity' ? ['  .map(n -> ' + (map === 'Square' ? 'n * n)' : 'n * 2)')] : []),
    ...(distinct ? ['  .distinct()'] : []),
    ...(sort !== 'None' ? [sort === 'Ascending' ? '  .sorted()' : '  .sorted(Comparator.reverseOrder())'] : []),
    '  .limit(' + limit + ')', '  .toList();'].join('\n')
  const reset = () => { setSource('5, 2, 8, 3, 2, 10, 7'); setFilter('Even'); setMap('Square'); setDistinct(true); setSort('Ascending'); setLimit(5) }
  return <SimulationShell title="Stream pipeline builder" instruction="Change the operations and compare each logical sequence with the generated Java pipeline.">
    <TextField label="Source integers" value={source} onChange={setSource} />
    {!valid && <p role="alert">Use at most 20 comma-separated integers from −1000 to 1000.</p>}
    <div className="jn-grid">
      <Select label="Filter" value={filter} options={['All', 'Even', 'Odd']} onChange={setFilter} />
      <Select label="Map" value={map} options={['Identity', 'Square', 'Double']} onChange={setMap} />
      <label><input type="checkbox" checked={distinct} onChange={event => setDistinct(event.target.checked)} /> Apply distinct()</label>
      <Select label="Sort order" value={sort} options={['None', 'Ascending', 'Descending']} onChange={setSort} />
      <NumberField label="Result limit" value={limit} min={0} max={20} onChange={value => setLimit(Math.trunc(value))} />
    </div>
    {valid && <><div className="jn-grid">{stages.map(([title, sequence]) => <Stage key={title} title={title}><Slots values={sequence.length ? sequence.map(String) : ['empty']} /></Stage>)}</div>
      <Metrics rows={[[ 'Result count', result.length ], [ 'Result sum', result.reduce((total, value) => total + value, 0) ]]} />
      <JavaSample>{code}</JavaSample></>}
    <ResetButton onClick={reset} />
    <p className="sim-caption">Browser model of logical intermediate sequences, not Java execution. Java may fuse operations instead of creating these lists. The bounded inputs avoid int overflow in this example; toList() requires Java 16 or later and returns an unmodifiable list.</p>
  </SimulationShell>
}
