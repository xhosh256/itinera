package cephei.dev.chat_service.controller.api.v1;

import cephei.dev.chat_service.service.ChatService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/chats")
@AllArgsConstructor
public class ChatRestController {

    private ChatService chatService;

    @PostMapping("/{eventId}")
    public void createChat(@PathVariable Long eventId) {
        chatService.create(eventId);
    }


}
