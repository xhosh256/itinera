package cephei.dev.event_service.dto;

import java.time.LocalDateTime;

public record SearchEventsFilter(
        String name,
        LocalDateTime filterDate,
        Integer minParticipants,
        String filterAddress
) {
}
