package cephei.dev.profile_service.api.v1;

import cephei.dev.profile_service.dto.FriendReadDto;
import cephei.dev.profile_service.dto.FriendshipReadDto;
import cephei.dev.profile_service.dto.InvitePreview;
import cephei.dev.profile_service.service.FriendshipService;
import jakarta.ws.rs.Path;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/friendships")
@RequiredArgsConstructor
public class FriendshipRestController {

    private final FriendshipService friendshipService;

    @PostMapping("/{friendId}")
    public ResponseEntity<Void> sendRequest(@AuthenticationPrincipal String username, @PathVariable Integer friendId) {
        friendshipService.sendRequest(username, friendId);
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @GetMapping("/requests")
    public Page<FriendshipReadDto> getAllRequests(@AuthenticationPrincipal String username, @PageableDefault(size = 5) Pageable pageable) {
        return friendshipService.getAllRequests(username, pageable);
    }

    @PostMapping("/requests/accept/{friendshipId}")
    public ResponseEntity<Void> acceptFriendship(@PathVariable Long friendshipId) {
        friendshipService.accept(friendshipId);
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @PostMapping("/requests/decline/{friendshipId}")
    public ResponseEntity<Void> declineFriendship(@PathVariable Long friendshipId) {
        friendshipService.decline(friendshipId);
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @GetMapping("/friends/{userId}")
    public Page<FriendReadDto> findAllFriends(@PathVariable Integer userId,
                                              @PageableDefault(size = 5, page = 0) Pageable pageable) {
        return friendshipService.findAllFriends(userId, pageable);
    }

    @DeleteMapping("/{userId}")
    public void removeFriend(
            @PathVariable Integer userId,
            @AuthenticationPrincipal String username
    ) {
        friendshipService.removeFriend(userId, username);
    }

    @GetMapping("/{eventId}/invite/{userId}")
    public Page<InvitePreview> friendsToInvite(
            @PathVariable Integer userId,
            @PathVariable Long eventId,
            @RequestParam(defaultValue = "") String name,
            @PageableDefault(size = 5) Pageable pageable
    ) {
        return friendshipService.friendsToInvite(userId, eventId, name, pageable);
    }
}
