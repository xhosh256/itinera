package cephei.dev.profile_service.client;

import cephei.dev.profile_service.configuration.FeignConfiguration;
import cephei.dev.profile_service.dto.EventResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
        name = "event-service",
        configuration = FeignConfiguration.class
)
public interface EventClient {

    @GetMapping("/api/v1/events/{eventId}")
    EventResponse findById(@PathVariable Long eventId);
}
