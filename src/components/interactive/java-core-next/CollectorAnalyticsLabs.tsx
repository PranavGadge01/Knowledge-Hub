import { useState } from 'react'
import { JavaSample, Metrics, NumberField, ResetButton, Select, SimulationShell, Stage } from './controls'

const students = [
  { name: 'Amit', department: 'IT', marks: 85 },
  { name: 'Neha', department: 'CE', marks: 90 },
  { name: 'Rahul', department: 'IT', marks: 70 },
  { name: 'Priya', department: 'CE', marks: 95 },
  { name: 'Arjun', department: 'IT', marks: 80 },
]

export function StudentGrouping() {
  const [method, setMethod] = useState('groupingBy()')
  const [downstream, setDownstream] = useState('Names')
  const [passMark, setPassMark] = useState(75)
  const partition = method === 'partitioningBy()'
  const groups = partition
    ? [['false', students.filter(student => student.marks < passMark)], ['true', students.filter(student => student.marks >= passMark)]] as const
    : [['CE', students.filter(student => student.department === 'CE')], ['IT', students.filter(student => student.department === 'IT')]] as const
  const collector = downstream === 'Names' ? 'Collectors.mapping(Student::name, Collectors.toList())'
    : downstream === 'Count' ? 'Collectors.counting()'
      : downstream === 'Average' ? 'Collectors.averagingInt(Student::marks)' : 'Collectors.summingInt(Student::marks)'
  const code = ['students.stream().collect(',
    '    Collectors.' + (partition ? 'partitioningBy(student -> student.marks() >= ' + passMark : 'groupingBy(Student::department') + ',',
    '        ' + collector + '));'].join('\n')
  const reset = () => { setMethod('groupingBy()'); setDownstream('Names'); setPassMark(75) }
  return <SimulationShell title="Grouping and partitioning" instruction="Classify the lesson's five students, then change the downstream collector to choose what each group stores.">
    <div className="jn-grid">
      <Select label="Classification method" value={method} options={['groupingBy()', 'partitioningBy()']} onChange={setMethod} />
      <Select label="Downstream result" value={downstream} options={['Names', 'Count', 'Average', 'Sum']} onChange={setDownstream} />
      {partition && <NumberField label="Pass mark" value={passMark} min={0} max={100} onChange={value => setPassMark(Math.trunc(value))} />}
    </div>
    <div className="table-scroll" tabIndex={0}><table><caption>Source students</caption><thead><tr><th>Name</th><th>Department</th><th>Marks</th></tr></thead><tbody>{students.map(student => <tr key={student.name}><td>{student.name}</td><td>{student.department}</td><td>{student.marks}</td></tr>)}</tbody></table></div>
    <div className="jn-grid">{groups.map(([key, members]) => {
      const sum = members.reduce((total, student) => total + student.marks, 0)
      const value = downstream === 'Names' ? '[' + members.map(student => student.name).join(', ') + ']'
        : downstream === 'Count' ? String(members.length)
          : downstream === 'Sum' ? String(sum) : (members.length ? sum / members.length : 0).toFixed(2)
      return <Stage key={key} title={key}><output aria-label={key + ' ' + downstream.toLowerCase()}>{value}</output></Stage>
    })}</div>
    <JavaSample>{code}</JavaSample>
    <p className="sim-caption">Predefined browser model of Java collectors. Partitioning always retains both boolean keys, including empty partitions. An empty averagingInt result is 0.0; averages here display two decimal places. Group keys use a fixed display order; default collectors do not guarantee map iteration order.</p>
    <ResetButton onClick={reset} />
  </SimulationShell>
}

type Status = 'PAID' | 'PENDING' | 'CANCELLED'
type Order = { id: number; customer: string; amountPaise: number; status: Status }
const sampleOrders: Order[] = [
  { id: 101, customer: 'Amit', amountPaise: 15000, status: 'PAID' },
  { id: 102, customer: 'Neha', amountPaise: 8000, status: 'PENDING' },
  { id: 103, customer: 'Amit', amountPaise: 5000, status: 'PAID' },
  { id: 104, customer: 'Rahul', amountPaise: 12000, status: 'CANCELLED' },
  { id: 105, customer: 'Neha', amountPaise: 20000, status: 'PAID' },
]
const money = (paise: number) => 'INR ' + Math.floor(paise / 100) + '.' + String(paise % 100).padStart(2, '0')

export function CustomerOrderAnalytics() {
  const [orders, setOrders] = useState(sampleOrders)
  const [filter, setFilter] = useState('All')
  const paid = orders.filter(order => order.status === 'PAID')
  const revenue = paid.reduce((total, order) => total + order.amountPaise, 0)
  const totals = paid.reduce<Record<string, number>>((result, order) => {
    result[order.customer] = (result[order.customer] ?? 0) + order.amountPaise
    return result
  }, {})
  const largest = paid.reduce<Order | undefined>((result, order) => !result || order.amountPaise > result.amountPaise || (order.amountPaise === result.amountPaise && order.id > result.id) ? order : result, undefined)
  const visible = orders.filter(order => filter === 'All' || order.status === filter)
  const update = (id: number, changes: Partial<Pick<Order, 'amountPaise' | 'status'>>) => setOrders(previous => previous.map(order => order.id === id ? { ...order, ...changes } : order))
  const reset = () => { setOrders(sampleOrders); setFilter('All') }
  return <SimulationShell title="OrderAnalytics · Java project dashboard" instruction="Edit the five lesson orders and observe paid revenue, customer groups and the largest paid order recompute together.">
    <Metrics rows={[[ 'Paid orders', paid.length ], [ 'Other orders', orders.length - paid.length ],
      [ 'Paid revenue', money(revenue) ], [ 'Pending orders', orders.filter(order => order.status === 'PENDING').length ],
      [ 'Cancelled orders', orders.filter(order => order.status === 'CANCELLED').length ],
      [ 'Largest paid order', largest ? 'Optional[' + largest.customer + ' / ' + money(largest.amountPaise) + ' / #' + largest.id + ']' : 'Optional.empty' ]]} />
    <Stage title="Revenue by customer">{Object.keys(totals).length
      ? <ul>{Object.keys(totals).sort().map(customer => <li key={customer}>{customer}: {money(totals[customer])}</li>)}</ul>
      : <p>No paid orders</p>}</Stage>
    <Select label="Status filter" value={filter} options={['All', 'PAID', 'PENDING', 'CANCELLED']} onChange={setFilter} />
    <p role="status">{visible.length} orders in view. Report totals use all five orders; the filter changes the table view.</p>
    <div className="table-scroll" tabIndex={0}><table><caption>Editable orders · 2026-01-10</caption><thead><tr><th>ID</th><th>Customer</th><th>Amount</th><th>Status</th></tr></thead><tbody>{visible.map(order => <tr key={order.id}><td>#{order.id}</td><td>{order.customer}</td><td><NumberField label={'Amount INR for order #' + order.id} value={order.amountPaise / 100} min={0} max={1000000} step={0.01} onChange={amount => update(order.id, { amountPaise: Math.round(amount * 100) })} /></td><td><Select label={'Status for order #' + order.id} value={order.status} options={['PAID', 'PENDING', 'CANCELLED']} onChange={status => update(order.id, { status })} /></td></tr>)}</tbody></table></div>
    {!visible.length && <p>No orders match this table filter.</p>}
    <JavaSample>{['var paid = orders.stream()', '    .filter(o -> o.status() == Status.PAID).toList();',
      'long revenue = paid.stream().mapToLong(Order::amountPaise)', '    .reduce(0L, Math::addExact);',
      'var totals = paid.stream().collect(Collectors.groupingBy(', '    Order::customer, TreeMap::new,',
      '    Collectors.reducing(0L, Order::amountPaise, Math::addExact)));',
      'var largest = paid.stream().max(Comparator.comparingLong(Order::amountPaise)', '    .thenComparingInt(Order::id));'].join('\n')}</JavaSample>
    <button type="button" className="button secondary" onClick={reset}>Reset sample data</button>
    <p className="sim-caption">Educational browser model, not Java execution or payment processing. Amounts are stored as integer paise; inputs round to the nearest paise and are bounded to INR 1,000,000 per order so these totals remain exact in JavaScript. The Java program uses long and Math.addExact(). Largest-order ties select the higher ID, matching the Java comparator.</p>
  </SimulationShell>
}
