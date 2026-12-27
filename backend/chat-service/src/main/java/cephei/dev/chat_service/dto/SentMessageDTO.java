package cephei.dev.chat_service.dto;

public record SentMessageDTO(
        Long chatId,
        String content
) {
}
