package cephei.dev.chat_service.service;

import cephei.dev.chat_service.entity.Chat;
import cephei.dev.chat_service.repository.ChatRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
@Transactional(readOnly = true)
@AllArgsConstructor
public class ChatService {

    private ChatRepository chatRepository;

    @Transactional
    public void create(Long eventId) {
        Chat chat = new Chat();
        chat.setEventId(eventId);
        chat.setCreatedAt(LocalDateTime.now());
        chatRepository.save(chat);
    }
}
