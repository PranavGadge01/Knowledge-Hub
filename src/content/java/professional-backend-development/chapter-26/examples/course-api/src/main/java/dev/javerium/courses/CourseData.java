package dev.javerium.courses;

import jakarta.validation.constraints.*;

public record CourseData(@NotNull @Positive Long id,
                         @NotBlank @Size(max = 80) String name,
                         @Min(1) @Max(720) int duration) {}
