package cephei.dev.profile_service.dto;

public record InvitePreview (
        Integer userId,
        String username,
        String firstname,
        String lastname,
        boolean isParticipant
) {
}
