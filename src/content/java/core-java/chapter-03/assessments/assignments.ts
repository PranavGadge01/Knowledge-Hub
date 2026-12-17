import type { Assignment } from '../../../../types'

export const assignmentGroups = [
  { id: 'oop-fundamentals', title: 'Level 1 — OOP fundamentals' },
  { id: 'inheritance-and-polymorphism', title: 'Level 2 — Inheritance and polymorphism' },
  { id: 'interfaces-and-object-relationships', title: 'Level 3 — Interfaces and object relationships' },
  { id: 'mini-projects', title: 'Level 4 — Mini-projects' },
]

// Titles and task descriptions from PDF pp. 171–172.
export const assignments: Assignment[] = [
  {id: "student-class", title: "Student class", description: "Create a Student class with roll number, name, marks and display methods.", group: "oop-fundamentals"},
  {id: "constructor-overloading", title: "Constructor overloading", description: "Support zero, one and multiple constructor arguments.", group: "oop-fundamentals"},
  {id: "constructor-chaining", title: "Constructor chaining", description: "Remove repeated initialization using this().", group: "oop-fundamentals"},
  {id: "object-counter", title: "Object counter", description: "Count successfully created objects using a static field.", group: "oop-fundamentals"},
  {id: "bank-account", title: "Bank account", description: "Protect balance using private fields, deposits and withdrawals.", group: "oop-fundamentals"},
  {id: "immutable-employee", title: "Immutable employee", description: "Create an immutable Employee with final fields and validated construction.", group: "oop-fundamentals"},
  {id: "employee-hierarchy", title: "Employee hierarchy", description: "Create Employee, Developer and Manager with specialized salary calculation.", group: "inheritance-and-polymorphism"},
  {id: "vehicle-hierarchy", title: "Vehicle hierarchy", description: "Create Vehicle, Car and Bike with overridden start() methods.", group: "inheritance-and-polymorphism"},
  {id: "constructor-execution", title: "Constructor execution", description: "Trace static blocks, instance blocks and constructors across three inheritance levels.", group: "inheritance-and-polymorphism"},
  {id: "static-method-hiding", title: "Static method hiding", description: "Compare static methods, overridden instance methods and hidden fields.", group: "inheritance-and-polymorphism"},
  {id: "shape-calculator", title: "Shape calculator", description: "Use an abstract Shape class with Circle and Rectangle implementations.", group: "inheritance-and-polymorphism"},
  {id: "abstract-subclass", title: "Abstract subclass", description: "Create a three-level abstract and concrete hierarchy.", group: "inheritance-and-polymorphism"},
  {id: "payment-system", title: "Payment system", description: "Create interchangeable UPI, Card and Cash implementations.", group: "interfaces-and-object-relationships"},
  {id: "notification-system", title: "Notification system", description: "Support Email and SMS through a common interface.", group: "interfaces-and-object-relationships"},
  {id: "multiple-interfaces", title: "Multiple interfaces", description: "Implement Printable and Scannable in a single device class.", group: "interfaces-and-object-relationships"},
  {id: "default-conflict-resolver", title: "Default conflict resolver", description: "Implement two interfaces with conflicting default methods.", group: "interfaces-and-object-relationships"},
  {id: "department-management", title: "Department management", description: "Aggregate independently created Employee objects.", group: "interfaces-and-object-relationships"},
  {id: "order-management", title: "Order management", description: "Model an Order that exclusively owns its OrderItems.", group: "interfaces-and-object-relationships"},
  {id: "deep-copying", title: "Deep copying", description: "Copy an object containing mutable arrays without unwanted sharing.", group: "interfaces-and-object-relationships"},
  {id: "object-equality", title: "Object equality", description: "Implement consistent equals() and hashCode() for a value class.", group: "interfaces-and-object-relationships"},
  {id: "library-management", title: "Library management", description: "Model books, members, borrowing rules and library operations.", group: "mini-projects"},
  {id: "banking-simulation", title: "Banking simulation", description: "Implement savings and current accounts with validated monetary operations.", group: "mini-projects"},
  {id: "inventory-management", title: "Inventory management", description: "Design products, stock management and interchangeable discount policies.", group: "mini-projects"},
  {id: "student-management-v3", title: "Student Management v3", description: "Extend SchoolApp with interactive input, unique student IDs and multiple classrooms.", group: "mini-projects"},
]
