package cephei.dev.profile_service.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Builder;

import java.time.LocalDate;

@Builder
public record ProfileEditDto(

        @NotBlank(message = "имя не может быть пустым")
        String firstname,
        String lastname,
        LocalDate birthDate,
        String bio
) {
}
