package cephei.dev.authentication_service.controller.api.v1;

import cephei.dev.authentication_service.dto.*;
import cephei.dev.authentication_service.service.AuthenticationService;
import cephei.dev.authentication_service.service.UserService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthenticationRestController {

    private final AuthenticationService authenticationService;
    private final UserService userService;

    @Value("${jwt.expiration}")
    private Long expiration;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<AuthMe> register(@Valid @RequestBody RegisterRequest registerDto, HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from("jwt", authenticationService.register(registerDto))
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ofMillis(expiration))
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        return ResponseEntity.ok(userService.authMe(registerDto.username()));
    }


    @PostMapping("/login")
    public ResponseEntity<AuthMe> login(@Valid @RequestBody LoginRequest loginRequest, HttpServletResponse response) {

        ResponseCookie cookie = ResponseCookie.from("jwt", authenticationService.login(loginRequest))
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path("/")
                .maxAge(Duration.ofMillis(expiration))
                .build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        return ResponseEntity.ok(userService.authMe(loginRequest.username()));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from("jwt", "")
                .httpOnly(true)
                .sameSite("Lax")
                .secure(false)
                .maxAge(Duration.ofMillis(0))
                .path("/")
                .build();

        response.setHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        return ResponseEntity.ok().build();
    }
}
