public final class StudentIdentity {
    private final int rollNumber;
    private final String name;
    public StudentIdentity(
            int rollNumber,
            String name) {
        this.rollNumber = rollNumber;
        this.name = name;
    }
    public int getRollNumber() {
        return rollNumber;
    }
    public String getName() {
        return name;
    }
}
