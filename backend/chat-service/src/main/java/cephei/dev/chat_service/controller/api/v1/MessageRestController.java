package cephei.dev.chat_service.controller.api.v1;

import cephei.dev.chat_service.dto.MessageHistoryDTO;
import cephei.dev.chat_service.dto.MessageReadDTO;
import cephei.dev.chat_service.service.MessageService;
import feign.Param;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.context.properties.bind.DefaultValue;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1")
public class MessageRestController {

    private final MessageService messageService;

    @GetMapping("/chats/{chatId}/messages")
    public MessageHistoryDTO fetchHistory(
            @PathVariable Long chatId,
            @RequestParam(value = "beforeId", required = false) Long beforeId,
            @RequestParam(value = "limit", defaultValue = "30") Integer limit) {
        return messageService.fetchHistory(chatId, beforeId, limit);
    }
}
