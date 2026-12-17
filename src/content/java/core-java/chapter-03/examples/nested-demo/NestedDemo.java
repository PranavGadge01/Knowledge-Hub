public class NestedDemo {

    static void fun1() {
        System.out.println("a");
    }

    static class Temp {

        static void fun1() {

            System.out.println("b");
        }
    }

    public static void main(String[] args) {

        fun1();

        Temp.fun1();

        System.out.println(Jav.var);
    }
}

class Jav {

    static int var = 10;
}
