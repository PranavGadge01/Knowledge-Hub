public class NestedLab {

    private int value = 10;

    // Static nested class

    static class Helper {

        int doubleValue(int x) {
            return x * 2;
        }
    }

    // Non-static member inner class

    class Inner {

        int get() {

            return value;
        }
    }

    Runnable task(String name) {

        // Local class

        class Local {

            String message() {

                return "Hello " + name;
            }
        }

        Local local = new Local();

        // Anonymous class

        return new Runnable() {

            @Override
            public void run() {

                System.out.println(
                    local.message()
                );
            }
        };
    }

    public static void main(String[] args) {

        NestedLab outer = new NestedLab();

        System.out.println(
            new Helper().doubleValue(5)
        );

        System.out.println(
            outer.new Inner().get()
        );

        outer.task("Amit").run();
    }
}
