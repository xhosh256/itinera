import {useContext, useEffect, useState} from "react";
import AuthContext from "../context/AuthContext.jsx";
import {useNavigate} from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage.jsx";
import './InviteFriendsModalWindow.css';
import { CgCloseR } from "react-icons/cg";
import Divider from "./Divider.jsx";
import {SlMagnifier} from "react-icons/sl";

const InviteFriendsModalWindow = (props) => {
    const {
        eventId,
        eventName,
        onClose,
    } = props;

    const {user, setUser} = useContext(AuthContext);
    const navigate = useNavigate();
    const [friends, setFriends] = useState([]);
    const [hasMore, setHasMore] = useState(false);
    const [selected, setSelected] = useState([]);

    const [searchQuery, setSearchQuery] = useState("");

    const loadMoreFriends = async (name) => {
        if(!hasMore || !user) return;

        const response = await fetch(`http://localhost:8080/api/v1/friendships/${eventId}/invite/${user.id}?page=${Math.floor(friends.length / 5)}&name=${name}`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            }
        });
        const data = await response.json();

        setHasMore(data.totalPages - 1 > data.number);
        setFriends(prev => [...prev, ...data.content]);
    }

    useEffect(() => {
        if(!user) return;

        const fetchFriends = async () => {
            const response = await fetch(`http://localhost:8080/api/v1/friendships/${eventId}/invite/${user.id}?name=${searchQuery}`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if(response.status === 401) {
                setUser(null);
                return;
            }

            if(!response.ok) {
                throw new Error(response.statusText);
            }

            const data = await response.json();
            setFriends(data.content);
            setHasMore(data.number < data.totalPages - 1);
        }

        fetchFriends();
    }, [user, searchQuery]);

    const handleSelect = (e) => {
        const value = Number(e.target.value);
        console.log(value);

        setSelected(prev => prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (selected.length === 0) return;

        const responses = await Promise.all(
            selected.map(id =>
                fetch(`http://localhost:8080/api/v1/events/${eventId}/invitations/${id}`, {
                    method: 'POST',
                    credentials: 'include'
                })
            )
        );

        if (responses.some(response => response.status === 401)) {
            setUser(null);
            return;
        }

        if (responses.some(response => !response.ok)) {
            throw new Error('Не удалось отправить некоторые приглашения');
        }

        onClose();
    }

    if(!user) return <LoginPage/>

    return (
        <div className="invite__friends__modal__window">
            <div className="invite__friends__modal__window__content">
                <CgCloseR size="20" onClick={onClose} className={"invite__friends__modal__window__close"} />

                <div className="invite__friends__modal__window__header">
                    <p>Пригласить друзей</p>
                    <p>Выберите друзей которых хотите пригласить в событие {eventName}</p>
                </div>

                <Divider/>

                <div className="invite__friends__modal__window__friends__search__bar">
                    <SlMagnifier  style={{ color: "gray" }} size={15} />
                    <input type="text" placeholder="Поиск друзей по имени" onChange={(e) => {setSearchQuery(e.target.value)}} />
                </div>

                <form className="invite__friends__modal__window__select__form" onSubmit={handleSubmit}>
                    <div className="invite__friends__modal__window__select__form__items">
                        {friends.length > 0 ? (
                            friends.map((friend, index) => (
                                <div key={friend.userId}>
                                    <div className={`invite__friends__modal__window__select__friend ${friend.isParticipant && "already__participant"}`}>

                                        <label htmlFor={friend.userId}>
                                            <p>{friend.firstname} {friend.lastname}</p>
                                            <input
                                                className="invite__friends__modal__window__select__friend__checkbox"
                                                value={friend.userId}
                                                type="checkbox"
                                                onChange={handleSelect}
                                                checked={selected.includes(friend.userId)}
                                                id={friend.userId}
                                                disabled={friend.isParticipant}
                                            />
                                        </label>
                                    </div>
                                    {index !== friends.length - 1 && <div key={index} style={{
                                        width: "100%",
                                        height: "1px",
                                        backgroundColor: "#E2E8F0"
                                    }}></div>}
                                </div>
                            ))
                        ) : (searchQuery === "") ? (<div>У вас нет друзей</div>) : (<div>По запросу "{searchQuery}" ничего не найдено</div>)}

                        {hasMore && <button type="button" onClick={() => loadMoreFriends(searchQuery)} className="invite__friends__modal__window__load_more_btn">Загрузить еще</button>}
                    </div>

                    <div className="invite__friends__modal__window__submit">
                        <p style={{fontWeight:"bold"}}>Выбрано: {selected.length}</p>
                        <button>Пригласить</button>
                    </div>

                </form>
            </div>
            </div>

    )
}

export default InviteFriendsModalWindow;