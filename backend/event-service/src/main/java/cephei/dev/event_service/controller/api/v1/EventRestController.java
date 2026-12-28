package cephei.dev.event_service.controller.api.v1;

import cephei.dev.event_service.dto.*;
import cephei.dev.event_service.entity.EventComponent;
import cephei.dev.event_service.service.EventService;
import feign.Param;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/v1/events")
@RequiredArgsConstructor
public class EventRestController {

    private final EventService eventService;

    @GetMapping("/stats/dashboard")
    public MyEventsDashboard getStats(@AuthenticationPrincipal String username) {
        return eventService.getStats(username);
    }

    @GetMapping("/created/{userId}")
    public Page<EventPreviewReadDto> findCreated(
            @PathVariable Integer userId,
            @PageableDefault(size = 5, page = 0) Pageable pageable
            ) {
        return eventService.findCreated(userId, pageable);
    }

    @GetMapping("/joined/{userId}")
    public Page<EventPreviewReadDto> findJoined(
            @PathVariable Integer userId,
            @PageableDefault(size = 5, page = 0) Pageable pageable
    ) {
        return eventService.findJoined(userId, pageable);
    }

    @GetMapping("/upcoming")
    public Page<EventPreviewReadDto> findUpcomingEvents() {
        return eventService.findUpcomingEvents();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EventReadDto create(
            @AuthenticationPrincipal String username,
            @Valid @RequestBody EventCreateRequest eventCreateRequest
    ) {
        return eventService.create(username, eventCreateRequest);
    }

    @GetMapping("/{eventId}")
    public EventReadDto findById(
            @PathVariable("eventId") Long id
    ) {
        return eventService.findById(id);
    }

    @GetMapping("/search")
    public Page<EventPreviewReadDto> findByName(
        @PageableDefault(size=5, page=0) Pageable pageable,
        SearchEventsFilter filter
    ) {
        return eventService.findByName(pageable, filter);
    }

    @GetMapping("/my/search/created")
    public Page<EventPreviewReadDto> findMyCreatedEvents(
            @PageableDefault(size = 5, page = 0) Pageable pageable,
            @RequestParam("name") String name,
            @AuthenticationPrincipal String username
    ) {
        return eventService.findMyCreatedByName(username, name, pageable);
    }

    @GetMapping("/my/search/joined")
    public Page<EventPreviewReadDto> findMyJoinedEvents(
            @PageableDefault(size = 5, page = 0) Pageable pageable,
            @RequestParam("name") String name,
            @AuthenticationPrincipal String username
    ) {
        return eventService.findMyJoinedByName(username, name, pageable);
    }

    @PostMapping("/{eventId}/joins")
    public ResponseEntity<Void> join(
            @AuthenticationPrincipal String username,
            @PathVariable("eventId") Long id
    ) {
        eventService.join(username, id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{eventId}/invitations/{invitedUserId}")
    public ResponseEntity<Void> invite(
            @PathVariable("eventId") Long eventId,
            @PathVariable("invitedUserId") Integer invitedUserId
    ) {
        eventService.invite(eventId, invitedUserId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{eventId}")
    public ResponseEntity<Void> deleteEvent(
            @PathVariable Long eventId
    ) {
        eventService.deleteEvent(eventId);
        return ResponseEntity.ok().build();
    }

    @PutMapping("/{eventId}")
    public ResponseEntity<Void> editEvent(
            @PathVariable("eventId") Long eventId,
            @Valid @RequestBody EditEventDto editEventDto
    ) {
        eventService.editEvent(eventId, editEventDto);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{eventId}/kicks/{userId}")
    public ResponseEntity<Void> kickFromEvent(
            @PathVariable Long eventId,
            @PathVariable Integer userId
    ) {
        eventService.kick(eventId, userId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{eventId}/leaves")
    public ResponseEntity<Void> leaveFromEvent(
            @PathVariable Long eventId,
            @AuthenticationPrincipal String username
    ) {
        eventService.leave(username, eventId);
        return ResponseEntity.ok().build();
    }
}
