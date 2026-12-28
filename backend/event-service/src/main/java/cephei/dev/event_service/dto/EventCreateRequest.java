package cephei.dev.event_service.dto;

import cephei.dev.event_service.entity.Visibility;
import jakarta.validation.constraints.*;

public record EventCreateRequest(

        @NotBlank(message = "Название события не может быть пустым")
        @Size(min = 1, max = 128, message = "Название события должно быть от 1 до 128 символов в длину")
        String name,

        @NotNull(message = "количество участников не может быть пустым")
        @Min(value = 1, message = "количество участников не может быть меньше одного")
        Integer capacity,
        Visibility visibility
) {
}
