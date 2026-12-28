package cephei.dev.authentication_service.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record RegisterRequest (

        @NotBlank(message = "имя пользователя не может быть пустым")
        @Size(min=1, max = 256, message = "размер имени должен быть от 1 до 256 символов")
        @Pattern(
                regexp = "^[a-zA-Z][a-zA-Z0-9_]*$",
                message = "Username должен начинаться с буквы и содержать только латинские буквы, цифры и _"
        )
        String username,

        @NotBlank(message = "пароль не может быть пустым")
        @Size(min = 8, max=128, message = "размер пароля должен быть от 8 до 128 символов")
        String password,

        @NotBlank(message = "имя не может быть пустым")
        String firstname,
        String lastname,

        @NotBlank(message = "Email обязателен")
        @Email(message = "Некорректный формат email")
        String email
) {
}
