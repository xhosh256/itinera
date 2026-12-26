package cephei.dev.chat_service.repository;

import cephei.dev.chat_service.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository
        extends JpaRepository<Message, Long> {
}
