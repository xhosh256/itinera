package cephei.dev.chat_service.entity;


import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
@Table(name = "chats")
@Data
public class Chat {

    @Id
    private Long id;

    @Column(name = "created_at")
    private LocalDateTime createdAt;
}
