package cephei.dev.chat_service.dto;

import java.time.LocalDateTime;

public record MessageReadDTO(
        Long id,
        String content,
        String senderUsername,
        LocalDateTime createdAt
        ) {
}
