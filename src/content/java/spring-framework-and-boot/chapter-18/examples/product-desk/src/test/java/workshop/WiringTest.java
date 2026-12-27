package workshop;
import garage.*;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.NoUniqueBeanDefinitionException;
import org.springframework.beans.factory.config.ConfigurableBeanFactory;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.context.annotation.*;
import org.springframework.context.support.ClassPathXmlApplicationContext;
import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.*;

class WiringTest {
    @Configuration(proxyBeanMethods=false)
    static class Factory {
        @Bean Engine engine() { return new Engine(); }
        @Bean Car car(Engine engine) { return new Car(engine); }
    }

    @Test void sameCarFourWays() {
        assertThat(new Car(new Engine()).drive()).isEqualTo("Ready");
        try (var xml = new ClassPathXmlApplicationContext("garage.xml");
             var scan = new AnnotationConfigApplicationContext("garage");
             var factory = new AnnotationConfigApplicationContext(Factory.class)) {
            for (var context : java.util.List.of(xml, scan, factory)) {
                assertThat(context.getBean(Car.class).drive()).isEqualTo("Ready");
            }
        }
    }

    interface ColdDrink { String label(); }
    record Order(ColdDrink drink) {}
    @Configuration(proxyBeanMethods=false)
    static class Counter {
        @Bean ColdDrink coke() { return () -> "Coke"; }
        @Bean ColdDrink pepsi() { return () -> "Pepsi"; }
        @Bean Order order(@Qualifier("coke") ColdDrink choice) { return new Order(choice); }
        @Bean @Scope(ConfigurableBeanFactory.SCOPE_PROTOTYPE)
        StringBuilder ticket() { return new StringBuilder(); }
    }
    @Test void twoDrinks() {
        new ApplicationContextRunner().withUserConfiguration(Counter.class).run(ctx -> {
            assertThatThrownBy(() -> ctx.getBean(ColdDrink.class))
                .isInstanceOf(NoUniqueBeanDefinitionException.class);
            assertThat(ctx.getBean(Order.class).drink().label()).isEqualTo("Coke");
            assertThat(ctx.getBean(Order.class)).isSameAs(ctx.getBean(Order.class));
            assertThat(ctx.getBean("ticket")).isNotSameAs(ctx.getBean("ticket"));
        });
    }
}
