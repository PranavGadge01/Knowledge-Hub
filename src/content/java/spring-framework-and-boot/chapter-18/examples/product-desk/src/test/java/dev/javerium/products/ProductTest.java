package dev.javerium.products;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.system.CapturedOutput;
import org.springframework.boot.test.system.OutputCaptureExtension;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("lab")
@ExtendWith(OutputCaptureExtension.class)
class ProductTest {
    @Autowired MockMvc mvc;
    @Test void runThroughProxy(CapturedOutput output) throws Exception {
        mvc.perform(get("/home")).andExpect(content().string("Practice"));
        mvc.perform(post("/product").param("name","Pen")).andExpect(status().isCreated())
           .andExpect(jsonPath("$.id").value(1));
        mvc.perform(get("/product")).andExpect(jsonPath("$[0].name").value("Pen"));
        mvc.perform(delete("/product/1")).andExpect(status().isNoContent());
        mvc.perform(delete("/product/1")).andExpect(status().isNotFound());
        assertThat(output.getAll()).contains("Creating product","Announcing product 1","Attempt finished","Elapsed ns");
    }
    @Test void invalidName(CapturedOutput output) throws Exception {
        mvc.perform(post("/product").param("name"," ")).andExpect(status().isBadRequest());
        assertThat(output.getAll()).contains("Rejected product","Attempt finished","Elapsed ns")
                .doesNotContain("Announcing product");
    }
}
