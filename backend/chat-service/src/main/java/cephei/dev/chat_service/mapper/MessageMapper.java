package cephei.dev.chat_service.mapper;

import cephei.dev.chat_service.dto.MessageReadDTO;
import cephei.dev.chat_service.entity.Message;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface MessageMapper {

    @Mapping(target = "senderUsername", source = "senderUsername")
    @Mapping(target = "content", source = "message.content")
    MessageReadDTO toReadDto(Message message, String senderUsername);
}
