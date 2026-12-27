package dev.javerium.courses;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import org.junit.jupiter.api.Test;

class CourseServiceTest {
    @Test void zeroWritesStopTheReadBack() {
        var dao = mock(CourseDao.class);
        var service = new CourseService(dao, mock(CourseRepository.class));
        var input = new CourseData(1L, "Spring", 30);
        when(dao.createCourse(input)).thenReturn(0);
        assertThrows(IllegalStateException.class, () -> service.create(input));
        verify(dao, never()).find(anyLong());
    }
}
