package cephei.dev.chat_service.controller.api.v1;

import cephei.dev.chat_service.dto.MessageReadDTO;
import cephei.dev.chat_service.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class MessageRestController {

    private final MessageService messageService;

    @GetMapping("/chat/{chatId}/messages")
    public List<MessageReadDTO> fetchHistory(@PathVariable Long chatId) {

    }
}
