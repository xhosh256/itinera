import Divider from "./Divider.jsx";
import {FiSend} from "react-icons/fi";
import {useContext, useEffect, useState} from "react";
import StompContext from "../context/StompContext.jsx";
import './Chat.css'
import AuthContext from "../context/AuthContext.jsx";

const Chat = (props) => {
    const {
        chatId,
        participantIds,
    } = props;

    const {client, connected} = useContext(StompContext);
    const [message, setMessage] = useState("");
    const {user, setUser} = useContext(AuthContext);

    const [chatHistory, setChatHistory] = useState([]);

    useEffect(() => {
        if(!client || !connected || !participantIds.includes(user.id)) return;

        const subscription = client.subscribe(
            `/topic/chat/${chatId}`,
            (message) => {
                const receivedMessage = JSON.parse(message.body);
                setChatHistory(prev => [...prev, receivedMessage]);
            }
        );

        return () => subscription.unsubscribe();
    }, [client, connected, chatId, participantIds, user]);

    useEffect(() => {
        if(!user || !participantIds.includes(user.id)) return;

        const fetchHistory = async () => {
            const response = await fetch(`http://localhost:8080/api/v1/chats/${chatId}/messages`, {
                method: "GET",
                credentials: "include"
            });

            if(response.status === 401) {
                setUser(null);
                return;
            }

            if(!response.ok) {
                console.error(response.statusText);
            }

            const data = await response.json();
            setChatHistory(data);
        }

        fetchHistory();
    }, [user, participantIds, chatId])

    const sendMessage = () => {
        if(!connected) return;

        client.publish({
            destination: `/app/chat.send`,
            body: JSON.stringify({
                chatId: chatId,
                content: message,
            })
        });

        setMessage("");
    }

    const handleKeyDown = (e) => {
        if(e.key === "Enter") {
            e.preventDefault();
            sendMessage();
        }
    }

    return (
        <div className="manage__event__chat">
            <div className="manage__event__chat__header">
                <p>Чат события</p>
                <p>Общайтесь с участниками</p>
                <Divider />
            </div>

            <div className="manage__event__chat__message__box">
                {chatHistory.map((message, index) => {
                    const myMessage = message.senderUsername === user.username;

                    return (
                        <div key={message.id} className={`manage__event__chat__message ${myMessage ? "self" : "align"}`}>
                            {(!myMessage && (
                                index === 0 || chatHistory[index - 1].senderUsername !== message.senderUsername
                            )) && (<p className="username">@{message.senderUsername}</p>)}


                            <p>{message.content}</p>
                            <p className="time">{new Date(message.createdAt).toLocaleTimeString("ru-RU", {
                                hour: '2-digit',
                                minute: '2-digit',
                            })}</p>
                        </div>
                    )
                })}
            </div>

            <div className="manage__event__chat__form">
                <input
                    className="manage__event__chat__input"
                    type="text"
                    placeholder="Написать сообщение..."
                    value={message}
                    onKeyDown={handleKeyDown}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button
                    className="manage__event__chat__send__button"
                    onClick={sendMessage}
                ><FiSend size={25}/></button>
            </div>
        </div>
    )
}

export default Chat;