package dev.javerium.courses;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

@Configuration
class Access {
    @Bean
    InMemoryUserDetailsManager accounts(@Value("${EDITOR_PASSWORD}") String password) {
        if (password.isBlank()) throw new IllegalArgumentException("Set EDITOR_PASSWORD");
        var hash = new BCryptPasswordEncoder().encode(password);
        var editor = User.withUsername("editor").password("{bcrypt}" + hash).roles("EDITOR").build();
        return new InMemoryUserDetailsManager(editor);
    }

    @Bean
    SecurityFilterChain chain(HttpSecurity http) throws Exception {
        return http.authorizeHttpRequests(rules -> rules
                // Preserve the original error status during a servlet error dispatch.
                .dispatcherTypeMatchers(jakarta.servlet.DispatcherType.ERROR).permitAll()
                .requestMatchers(HttpMethod.GET, "/csrf", "/courses", "/courses/**").hasAnyRole("READER", "EDITOR")
                .requestMatchers("/courses", "/courses/**").hasRole("EDITOR")
                .anyRequest().denyAll())
            .httpBasic(Customizer.withDefaults()).build();
    }
}

@RestController
class TokenController {
    @GetMapping("/csrf")
    CsrfToken csrf(CsrfToken token) { return token; }
}
