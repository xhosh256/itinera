package cephei.dev.profile_service.api.v1;

import cephei.dev.profile_service.dto.*;
import cephei.dev.profile_service.service.ProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/profiles")
@RequiredArgsConstructor
public class ProfileRestController {


    private final ProfileService profileService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ProfileReadDto> create(
            @RequestBody ProfileCreateDto profileCreateDto
    ) {
        return ResponseEntity.status(HttpStatus.CREATED).body(profileService.create(profileCreateDto));
    }

    @GetMapping("/stats/dashboard")
    public ProfileStats getStats(@AuthenticationPrincipal String username) {
        return profileService.getDashboardStats(username);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<ProfileReadDto> findByUserId(@PathVariable Integer userId) {
        return ResponseEntity.ok(profileService.findByUserId(userId));
    }

    @PutMapping("/{profileId}")
    public ResponseEntity<Void> editProfile(@PathVariable Integer profileId, @Valid @RequestBody ProfileEditDto profileEditDto) {
        profileService.editProfile(profileId, profileEditDto);
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @GetMapping("/search/{usernameOrId}")
    public ProfilePreviewReadDto search(@PathVariable String usernameOrId) {
        return profileService.search(usernameOrId);
    }
}
