package cephei.dev.chat_service.auth;

import cephei.dev.chat_service.client.EventClient;
import cephei.dev.chat_service.client.UserClient;
import cephei.dev.chat_service.dto.EventResponse;
import cephei.dev.chat_service.dto.UserResponse;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@AllArgsConstructor
public class ChatAuthentication {

    private EventClient eventClient;
    private UserClient userClient;

    public boolean hasAccess(Long eventId, String username) {
        EventResponse event = eventClient.findById(eventId);
        UserResponse userResponse = userClient.findByUsername(username);

        return event.participantIds().contains(userResponse.id());
    }
}
