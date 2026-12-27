package cephei.dev.chat_service.dto;

import java.util.Set;

public record EventResponse(
        Long id,
        Set<Integer> participantIds
) {
}
