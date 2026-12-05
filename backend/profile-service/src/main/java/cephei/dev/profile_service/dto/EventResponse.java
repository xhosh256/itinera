package cephei.dev.profile_service.dto;

import java.util.Set;

public record EventResponse(
        Set<Integer> participantIds
) {
}
