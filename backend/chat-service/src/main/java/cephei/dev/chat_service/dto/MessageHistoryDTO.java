package cephei.dev.chat_service.dto;

import java.util.List;

public record MessageHistoryDTO (
        List<MessageReadDTO> history,
        boolean hasMore
) {
}
