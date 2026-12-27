// The sequence names the participants in each operation. These are lookup
// and ownership examples, independent of the notation of an individual edge.
export type Probe=readonly [action:string,route:string[],effect:string]
export const probes:Record<string,Probe[]>={
  'Single inheritance':[
    ['B → A',['B','A'],'A parent = new B() accepts the subtype.'],
    ['A → B',['A'],'B child = new A() fails. An A need not be a B.']
  ],
  'Multilevel inheritance':[
    ['Find a method in A',['C','B','A'],'Without an override the search reaches A through B.'],
    ['Override in B',['C','B'],'A C instance inherits the nearer implementation from B.']
  ],
  'Hierarchical inheritance':[
    ['Assign B to A',['B','A'],'B and C are both valid as A.'],
    ['Assign B to C',['B','C'],'Siblings are not interchangeable. Neither inherits from the other.']
  ],
  'Multiple class inheritance':[
    ['Keep both parents',['C','A','B'],'C cannot extend two classes, even if neither has conflicting methods.'],
    ['Keep A only',['C','A'],'A corrected declaration could use class C extends A. The other edge must be removed.']
  ],
  Generalization:[
    ['Accept an Animal',['Dog','Animal'],'Passing a Dog to feed(Animal) requires no explicit cast.'],
    ['Require a Dog',['Animal'],'An Animal reference alone does not prove that the receiver is a Dog.']
  ],
  Association:[
    ['Teach',['Teacher','Student'],'The teacher can interact with this student.'],
    ['Change teacher',['Student'],'Reassigning the teacher need not remove the student.']
  ],
  Aggregation:[
    ['Join department',['Teacher','Department'],'The department keeps a reference to an independently created Teacher.'],
    ['Leave department',['Teacher'],'The teacher can still exist and work elsewhere.']
  ],
  Composition:[
    ['Add item',['Order','OrderItem'],'This part belongs to this order.'],
    ['Cancel ownership',['Order'],'Deleting the owning order ends its items in this domain model. Java memory reclamation is separate.']
  ],
  'Interface realization':[
    ['Choose contract',['Payment'],'The caller needs only the pay operation.'],
    ['Make payment',['Payment','CardPayment'],'A CardPayment instance supplies the implementation at runtime.']
  ],
  'inheritance-diamond':[
    ['Try both branches',['D','B','C'],'The declaration is rejected before show() could be dispatched.'],
    ['Extend B only',['D','B'],'In that corrected hierarchy, D can inherit B.show() and print B.'],
    ['Extend C only',['D','C'],'Choosing C instead changes the inherited behavior to print C.']
  ],
  'animal-hierarchy':[
    ['Dog receiver',['Animal','Dog'],'animal.sound() reaches Dog.sound() and barks.'],
    ['Cat receiver',['Animal','Cat'],'Only the receiver changed. The same call now meows.']
  ],
  'vehicle-hierarchy':[
    ['Car.start()',['Car'],'The concrete Car supplies its own start operation.'],
    ['Bike.stop()',['Bike'],'Bike supplies stop, which is abstract on Vehicle.'],
    ['Bike.refuel()',['Bike','Vehicle'],'The concrete refuel body is inherited from Vehicle.']
  ],
  'abstract-hierarchy':[
    ['new Dog()',['Dog'],'Dog is abstract and cannot be instantiated.'],
    ['new Puppy()',['Puppy'],'The concrete class resolves the outstanding sound method.'],
    ['Animal reference',['Animal','Dog','Puppy'],'An Animal holding a Puppy dispatches sound to Puppy.']
  ],
  'payment-contract':['UPIPayment','CardPayment','CashPayment'].map(name=>[name,['Checkout','Payment',name],'Checkout calls pay on the contract. '+name+' handles this order.']),
  smartphone:[
    ['Take a photo',['Camera','Smartphone'],'The Camera view exposes takePhoto on the same phone.'],
    ['Play music',['MusicPlayer','Smartphone'],'The MusicPlayer view exposes playback without changing the receiver.'],
    ['Call',['Phone','Smartphone'],'The Phone view exposes calling. It does not add camera methods to the contract.']
  ],
  'object-hierarchy':[
    ['Student to Object',['Student','Person','Object'],'Student reaches Object through Person.'],
    ['Integer to Object',['Integer','Number','Object'],'An Integer is also a Number and an Object.'],
    ['String to Number',['String','Object'],'String reaches Object without passing through Number. The assignment is invalid.']
  ],
  'school-uml':[
    ['Enroll',['SchoolApp','Classroom','Student'],'Classroom groups an existing Student. Removing membership does not delete the Student.'],
    ['Read marks',['Student','Result'],'The Student owns its Result. Private marks stay inside that object.'],
    ['Calculate grade',['Result','GradingPolicy','StandardGrading'],'The calculation uses the policy contract and dispatches to StandardGrading.']
  ]
}
