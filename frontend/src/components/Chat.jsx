import Divider from "./Divider.jsx";
import {FiSend} from "react-icons/fi";
import {useContext, useEffect, useLayoutEffect, useRef, useState} from "react";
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
    const [hasMore, setHasMore] = useState(true);
    const [oldestMessageId, setOldestMessageId] = useState(null);

    const messageBoxRef = useRef(null);
    const loadingHistoryRef = useRef(false);
    const previousScrollHeight = useRef(null);
    const previousScrollTop = useRef(null);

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

        fetchHistory();

    }, [user, participantIds, chatId])

    const fetchHistory = async () => {
        if(loadingHistoryRef.current) return;

        try {
            loadingHistoryRef.current = true;
            const params = new URLSearchParams({
                limit: 30
            });

            if(oldestMessageId) {
                params.set("beforeId", oldestMessageId);
            }

            const response = await fetch(`http://localhost:8080/api/v1/chats/${chatId}/messages?${params}`,
                {
                    method: "GET",
                    credentials: "include"
                });

            if(response.status === 401) {
                setUser(null);
                return;
            }

            if(!response.ok) {
                console.error(response.statusText);
                return;
            }

            const data = await response.json();

            const element = messageBoxRef.current;

            if (element && oldestMessageId !== null) {
                previousScrollHeight.current = element.scrollHeight;
                previousScrollTop.current = element.scrollTop;
            }

            setChatHistory(prev => [...data.history, ...prev]);
            setHasMore(data.hasMore);

            if(data.history.length > 0) {
                setOldestMessageId(data.history[0].id);
            }
        } finally {
            loadingHistoryRef.current = false;
        }
    }

    useLayoutEffect(() => {
        if (
            !messageBoxRef.current
        ) return;

        if (
            previousScrollHeight.current === null &&
            previousScrollTop.current === null
        ) {
            messageBoxRef.current.scrollTop = messageBoxRef.current.scrollHeight;

        } else {
            messageBoxRef.current.scrollTop = previousScrollTop.current +
                (messageBoxRef.current.scrollHeight - previousScrollHeight.current);

            previousScrollHeight.current = null;
            previousScrollTop.current = null;
        }


    }, [chatHistory]);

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

    const handleScroll = () => {
        const element = messageBoxRef.current;

        if(!element) return;

        if(element.scrollTop === 0 && hasMore) {
            fetchHistory();
        }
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

            {(participantIds.includes(user.id)) ? (
                <>
                    <div
                        className="manage__event__chat__message__box"
                        ref={messageBoxRef}
                        onScroll={handleScroll}
                    >
                        {chatHistory.map((message, index) => {
                            const myMessage = message.senderUsername === user.username;

                            const prevDate = index > 0
                                ? new Date(chatHistory[index - 1].createdAt).toLocaleDateString("ru-RU", {
                                    day: "2-digit",
                                    month: "long",
                                })
                                : null;
                            const currentDate = new Date(message.createdAt).toLocaleDateString("ru-RU",
                                {
                                    day: "2-digit",
                                    month: "long",
                                });

                            return (
                                <div className="manage__event__chat__message__wrapper">
                                    {(index === 0 || (currentDate !== prevDate) ) && (
                                        <p className="date">{currentDate}</p>
                                    )}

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
                </>
                ) :
                <div className="no__chat__access__block">
                    <p className="no__chat__access__message">Доступ к чату есть только у участников данного события</p>
                </div>}
        </div>
    )
}

export default Chat;