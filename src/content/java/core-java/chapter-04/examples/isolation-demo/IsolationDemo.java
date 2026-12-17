class Node {

    Node next;
}

public class IsolationDemo {

    public static void main(String[] args) {

        Node a = new Node();

        Node b = new Node();
        a.next = b;
        b.next = a;

        a = null;
        b = null;
    }
}
