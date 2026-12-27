import type { Cases } from './Inspect'
export const conceptCases: Record<string,Cases> = {
  "procedural-oop": [
    ["Parallel arrays","Move Amit from index 0 to 1. His roll number and marks must move to index 1 too."],
    ["Student objects","Move the Student reference instead. The roll number and marks travel with that object."],
  ],
  "oop-examples": [
    ["Withdraw 200","With a balance of 100, withdraw can reject the request and keep the balance unchanged."],
    ["Turn left","A driver requests a direction through the wheel. The steering mechanism can change behind that control."],
    ["Use a Car","A method accepting Vehicle can receive a Car because Car satisfies the inherited type contract."],
    ["Pay by card","Calling pay through a Payment reference reaches the card implementation when the receiver is a card payment."],
  ],
  "blueprint": [
    ["Declare Student","The class describes each field once. Declaring it creates no student A or B."],
    ["Rename A","Changing A.name leaves B.name equal to Neha. Each object owns its own instance fields."],
  ],
  "final": [
    ["Reassign a reference","A second assignment to an initialized final variable fails. The referenced list can still accept elements."],
    ["Override a method","A subclass declaring the same overriding signature as a final method fails to compile."],
    ["Extend a class","Declaring a subclass of a final class fails even if the subclass adds no methods."],
  ],
  "polymorphism": [
    ["add(2, 3)","Both argument expressions have type int, so the exact two-int signature wins over widening."],
    ["a.sound()","The call is checked against Animal. A Dog receiver runs the Dog override at runtime."],
  ],
  "abstract-or-interface": [
    ["Shared balance","A base constructor can validate an opening balance and keep that per-account state in one place."],
    ["Shared operation","Unrelated types can supply the same operation through an interface without inheriting the same account state."],
  ],
  "solid": [
    ["Change report layout","Keep formatting outside Student. Adjusting the report should leave grade calculations alone."],
    ["Add a grading policy","Provide another implementation behind the same contract and pass it to the client."],
    ["Replace the policy","If the contract accepts 0 through 100, rejecting 45 in a substitute violates that promise."],
    ["Print a result","The printer needs readable results. It should not have to implement enrollment methods."],
    ["Switch storage","Let high-level code request a repository interface and supply the concrete implementation during assembly."],
  ],
  "project-overview": [
    ["Create student","Person stores the name. Student associates the roll number with a Result."],
    ["Request grade","Result supplies the marks to the GradingPolicy contract."],
    ["Apply rules","The selected StandardGrading implementation computes the grade using its own thresholds."],
    ["Assemble objects","SchoolApp supplies the policy and adds student references to Classroom."],
  ],
  "mental-model": [
    ["Alias","Student b = a copies the reference. Both names can reach the same instance."],
    ["Construct","A delegating constructor waits for its target before running its remaining statements."],
    ["Share","Changing a static counter changes the class-level value read by both objects."],
    ["Protect","A defensive copy of marks isolates the stored scores from subsequent caller edits."],
    ["Dispatch","A call through Person can run Student’s overriding role method."],
    ["Substitute","A different policy implementation can answer the same grade request."],
    ["Remove","Removing a Student from Classroom does not discard other references to that Student."],
    ["Compare","A logical equality policy should agree with hashCode for use in hashed collections."],
  ],
  "access": [
    ["Outside package","Any caller with access to the enclosing type can use its public member, subject to module rules."],
    ["Subclass","Outside the package, protected instance access also depends on the qualifying expression’s type."],
    ["Same package","A peer in the package can use the package-private member without extending its owner."],
    ["Inside owner","A private field is accessible within the enclosing top-level declaration, including its nested types."],
  ],
  "driving": [
    ["Turn","The wheel expresses the requested direction. Steering components translate it into motion."],
    ["Brake","The pedal requests deceleration. Different braking systems can implement the same driver control."],
  ],
  "spring-ecosystem": [
    ["Application","A student endpoint requests a service that handles enrollment."],
    ["Boot","Startup reads configuration and conditionally creates default infrastructure."],
    ["Framework and APIs","Spring MVC invokes a controller using the servlet request. Validation can reject bad input before the service runs."],
    ["Java SE","The service can group student names using standard collection classes."],
    ["JVM","The runtime executes the resulting method calls and manages their objects."],
  ],
  "oop": [
    ["Change age","A validation method can reject a negative age before changing the private field."],
    ["Use Vehicle","A Car can reuse an inherited operation and add its own behavior."],
    ["Invoke sound","A Dog and a Cat can respond differently through the same Animal method signature."],
    ["Use dashboard","The caller requests a change without controlling every mechanical component."],
  ],
  "windows-env": [
    ["Set JAVA_HOME","Point the variable at the JDK root. A program looking for JAVA_HOME can now locate that installation."],
    ["Add bin to Path","Command lookup searches directories in order. An earlier Java installation might still win."],
    ["Reopen terminal","Run where javac and javac -version in a new command prompt to check the selected executable."],
  ],
  "gc": [
    ["Keep only s","Student A is reachable from the local in the current frame."],
    ["Clear s","With no other live path, A becomes eligible for collection. Its storage may be reclaimed later."],
    ["Copy before clearing","If another live local t received s first, t still identifies A and keeps it reachable."],
  ],
}
export const oopStates: Record<string,string[]> = {
  "constructor-fields": ["Allocate one Student and select the matching two-argument constructor.","Parameter slots hold a primitive copy and a copied reference to the name.","Assignments put 101 and the name reference into fields that outlive this invocation."],
  "chaining": ["The one-argument constructor receives roll number 101.","Delegation supplies a fallback name on the same object.","The two-argument body writes both fields before it prints.","Control returns to the first body. There is still just one Student."],
  "bank-encapsulation": ["Request a withdrawal of 30 from a balance of 100.","The method checks the amount and available funds before writing.","The balance becomes 70. A later withdrawal of 90 can be rejected without a write."],
  "dispatch": ["The compiler checks that Animal declares an accessible sound method.","The reference actually identifies a Dog instance.","The virtual call uses that receiver to select an override.","The Dog implementation runs without a cast at the call site."],
  "upcasting": ["A new instance has Dog identity and Dog behavior.","The assignment copies the reference. Only the declared view changes.","Both variables compare identical with ==. Calling an overridden method still reaches Dog."],
  "object-lifecycle": ["The new object starts with default fields before its initialization runs.","A live variable or field chain keeps it available.","The last live route disappears, even if unreachable objects refer to each other.","Eligibility makes reclamation possible. It does not schedule an immediate pause.","Storage may be reused after a collector reclaims it."],
  "resources": ["The constructor must complete successfully for this resource to be registered for closing.","The body can now use the open session.","If the body throws, Java retains that primary exception during cleanup.","If close also fails, its failure is suppressed on the primary exception."],
}
