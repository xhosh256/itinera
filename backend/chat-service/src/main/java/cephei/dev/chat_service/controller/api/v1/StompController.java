package cephei.dev.chat_service.controller.api.v1;

import cephei.dev.chat_service.dto.SentMessageDTO;
import cephei.dev.chat_service.service.MessageService;
import lombok.AllArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;

@Controller
@AllArgsConstructor
public class StompController {

    private SimpMessagingTemplate simpMessagingTemplate;
    private MessageService messageService;

    @MessageMapping("/chat.send")
    public void sendMessage(SentMessageDTO sentMessageDTO, Principal principal) {
        messageService.send(sentMessageDTO, principal.getName());
    }
}
