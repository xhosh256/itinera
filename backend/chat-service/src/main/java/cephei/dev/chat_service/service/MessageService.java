package cephei.dev.chat_service.service;

import cephei.dev.chat_service.client.UserClient;
import cephei.dev.chat_service.dto.MessageHistoryDTO;
import cephei.dev.chat_service.dto.MessageReadDTO;
import cephei.dev.chat_service.dto.SentMessageDTO;
import cephei.dev.chat_service.dto.UserResponse;
import cephei.dev.chat_service.entity.Chat;
import cephei.dev.chat_service.entity.Message;
import cephei.dev.chat_service.exception.ChatNotFoundException;
import cephei.dev.chat_service.mapper.MessageMapper;
import cephei.dev.chat_service.repository.ChatRepository;
import cephei.dev.chat_service.repository.MessageRepository;
import lombok.AllArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;

@Service
@AllArgsConstructor
public class MessageService {

    private final SimpMessagingTemplate simpMessagingTemplate;
    private MessageMapper messageMapper;
    private ChatRepository chatRepository;
    private MessageRepository messageRepository;
    private UserClient userClient;

    @PreAuthorize(
            "@chatAuthentication.hasAccess(#sentMessageDTO.chatId(), #username)"
    )
    public void send(SentMessageDTO sentMessageDTO, String username) {
        Chat chat = chatRepository.findById(sentMessageDTO.chatId())
                .orElseThrow(() -> new ChatNotFoundException("Chat not found"));

        UserResponse userResponse = userClient.findByUsername(username);

        Message message = messageRepository.save(Message.builder()
                .chat(chat)
                .senderId(userResponse.id())
                .createdAt(LocalDateTime.now())
                .content(sentMessageDTO.content())
                .build()
        );


        simpMessagingTemplate.convertAndSend(
                "/topic/chat/" + sentMessageDTO.chatId(),
                messageMapper.toReadDto(message, username)
        );


    }

    @PreAuthorize(
            "@chatAuthentication.hasAccess(#chatId, authentication.name)"
    )
    public MessageHistoryDTO fetchHistory(Long chatId, Long beforeId, Integer limit) {
        List<Message> messages;

        if(beforeId == null) {
            messages = messageRepository.findFirstHistoryPart(chatId, PageRequest.ofSize(limit + 1));
        } else {
            messages = messageRepository.findHistoryPart(chatId, beforeId, PageRequest.ofSize(limit + 1));
        }

        boolean hasMore = messages.size() == limit + 1;

        if (hasMore) messages.removeLast();
        Collections.reverse(messages);

        List<MessageReadDTO> history = messages.stream().map(message -> {
            UserResponse userResponse = userClient.findById(message.getSenderId());
            return messageMapper.toReadDto(message, userResponse.username());
        }).toList();

        return new MessageHistoryDTO(history, hasMore);
    }
}
