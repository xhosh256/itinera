package cephei.dev.chat_service.repository;

import cephei.dev.chat_service.entity.Chat;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ChatRepository
        extends JpaRepository<Chat, Long> {
}
