package cephei.dev.chat_service.repository;

import cephei.dev.chat_service.entity.Message;
import feign.Param;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface MessageRepository
        extends JpaRepository<Message, Long> {

    @Query("""
        select m from Message m
        where m.chat.id = :chatId
        order by m.id desc
    """)
    List<Message> findFirstHistoryPart(
            @Param("chatId") Long chatId,
            Pageable pageable
    );

    @Query("""
        select m from Message m
        where m.chat.id = :chatId
            and m.id < :beforeId
        order by m.id desc 
    """)
    List<Message> findHistoryPart(
            @Param("chatId") Long chatId,
            @Param("beforeId") Long beforeId,
            Pageable pageable
    );
}
