CREATE TABLE messages (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY ,
    chat_id BIGINT NOT NULL ,
    sender_id INT NOT NULL ,
    created_at TIMESTAMP NOT NULL ,
    content VARCHAR(1024) NOT NULL
);

CREATE INDEX idx_message_chat_created
    ON messages (chat_id, created_at DESC);