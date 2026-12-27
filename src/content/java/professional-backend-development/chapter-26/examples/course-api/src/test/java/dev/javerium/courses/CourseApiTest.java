package dev.javerium.courses;

import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.support.TransactionTemplate;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = "EDITOR_PASSWORD=local-test-only")
@AutoConfigureMockMvc
class CourseApiTest {
    @Autowired MockMvc mvc;
    @Autowired CourseService service;
    @Autowired CourseRepository repo;
    @Autowired TransactionTemplate tx;
    static final String SPRING = """
            {"id":1,"name":"Spring","duration":30}
            """;

    @BeforeEach void reset() { repo.deleteAll(); }

    @Test void basic() throws Exception {
        mvc.perform(get("/courses")).andExpect(status().isUnauthorized());
        mvc.perform(get("/csrf").with(httpBasic("editor", "local-test-only")))
                .andExpect(status().isOk()).andExpect(jsonPath("$.token").isNotEmpty());
    }

    @Test @WithMockUser(roles = "READER")
    void readOnly() throws Exception {
        mvc.perform(get("/courses")).andExpect(status().isOk());
        mvc.perform(post("/courses").with(csrf()).contentType("application/json").content(SPRING))
                .andExpect(status().isForbidden());
        assertEquals(0, repo.count());
    }

    @Test @WithMockUser(roles = "EDITOR")
    void tokenRequired() throws Exception {
        mvc.perform(post("/courses").contentType("application/json").content(SPRING))
                .andExpect(status().isForbidden());
    }

    @Test @WithMockUser(roles = "EDITOR")
    void commands() throws Exception {
        mvc.perform(post("/courses").with(csrf()).contentType("application/json").content(SPRING))
                .andExpect(status().isCreated()).andExpect(header().string("Location","/courses/1"));
        mvc.perform(post("/courses").with(csrf()).contentType("application/json").content(SPRING))
                .andExpect(status().isConflict()).andExpect(jsonPath("$.status").value(409));
        mvc.perform(put("/courses/1").with(csrf()).contentType("application/json")
                .content(SPRING.replace("30", "45"))).andExpect(status().isOk());
        mvc.perform(get("/courses/1")).andExpect(jsonPath("$.duration").value(45));
        mvc.perform(delete("/courses/1").with(csrf())).andExpect(status().isNoContent());
        mvc.perform(get("/courses/1")).andExpect(status().isNotFound());
    }

    @Test @WithMockUser(roles = "EDITOR")
    void boundaries() throws Exception {
        for (var body : new String[]{"{", SPRING.replace("30","0"), SPRING.replace("Spring"," ")}) {
            mvc.perform(post("/courses").with(csrf()).contentType("application/json").content(body))
                    .andExpect(status().isBadRequest()).andExpect(jsonPath("$.status").value(400));
        }
        mvc.perform(get("/courses?size=51")).andExpect(status().isBadRequest());
        assertEquals(0, repo.count());
    }

    @Test @WithMockUser(roles = "READER")
    void stablePage() throws Exception {
        service.create(new CourseData(2L, "Spring", 45));
        service.create(new CourseData(1L, "Spring", 30));
        mvc.perform(get("/courses?term=pri&page=1&size=1")).andExpect(status().isOk())
                .andExpect(jsonPath("$.total").value(2)).andExpect(jsonPath("$.items[0].id").value(2));
    }

    @Test void identityAndRollback() {
        tx.executeWithoutResult(status -> {
            service.create(new CourseData(1L, "Spring", 30));
            var row = repo.findById(1L).orElseThrow();
            assertSame(row, repo.findById(1L).orElseThrow());
            status.setRollbackOnly();
        });
        assertTrue(repo.findById(1L).isEmpty());
    }
}
