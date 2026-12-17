public class java1 {

    class temp {

        static void fun1() {

            System.out.println("b");
        }
    }

    static void fun1() {

        System.out.println("a");
    }

    public static void main(String[] args) {

        fun1();

        temp.fun1();

        System.out.println(jav.var);
    }
}

class jav {

    static int var = 10;
}
