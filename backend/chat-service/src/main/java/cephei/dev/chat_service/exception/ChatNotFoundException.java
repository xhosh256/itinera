package cephei.dev.chat_service.exception;

public class ChatNotFoundException extends RuntimeException {
    public ChatNotFoundException(String chatNotFound) {
        super(chatNotFound);
    }
}
