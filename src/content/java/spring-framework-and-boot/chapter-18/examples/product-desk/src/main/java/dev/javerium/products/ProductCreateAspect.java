package dev.javerium.products;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Aspect
@Component
public class ProductCreateAspect {
    private static final Logger log = LoggerFactory.getLogger(ProductCreateAspect.class);

    @Pointcut("execution(* dev.javerium.products.ProductService.createProduct(..))")
    public void creation() {}

    @Before("creation()")
    public void start() { log.info("Creating product"); }

    @AfterReturning(pointcut="creation()", returning="saved")
    public void announce(ProductService.Product saved) {
        log.info("Announcing product {}", saved.id());
    }

    @AfterThrowing(pointcut="creation()", throwing="failure")
    public void failure(RuntimeException failure) {
        log.warn("Rejected product: {}", failure.getClass().getSimpleName());
    }

    @After("creation()")
    public void finish() { log.info("Attempt finished"); }

    @Around("creation()")
    public Object measure(ProceedingJoinPoint call) throws Throwable {
        long start = System.nanoTime();
        try { return call.proceed(); }
        finally { log.info("Elapsed ns: {}", System.nanoTime() - start); }
    }
}
