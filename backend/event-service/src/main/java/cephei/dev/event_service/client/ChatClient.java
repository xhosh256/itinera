package cephei.dev.event_service.client;

import cephei.dev.event_service.configuration.FeignConfiguration;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@FeignClient(
        name = "chat-service",
        configuration = FeignConfiguration.class
)
public interface ChatClient {

    @PostMapping("/api/v1/chats/{eventId}")
    void createChat(@PathVariable Long eventId);

}
