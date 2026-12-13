import {useContext, useEffect, useState} from "react";
import AuthContext from "../../../context/AuthContext.jsx";
import {Link, Navigate, useNavigate, useParams} from "react-router-dom";
import Header from "../../../components/Header.jsx";
import './ProfilePage.css'
import LoginPage from "../../auth/LoginPage.jsx";
import EventPreview from "../../../components/EventPreview.jsx";
import Divider from "../../../components/Divider.jsx";
import {
    FaUser,
    FaArrowRightFromBracket,
    FaMagnifyingGlass
} from 'react-icons/fa6';
import ItineraStamp from "../../../components/ItineraStamp.jsx";
import Pagination from "../../../components/Pagination.jsx";
import ErrorStamp from "../../../components/ErrorStamp.jsx";
import ConfirmModal from "../../../components/ConfirmModal.jsx";

const ProfilePage = () => {

    const { user, setUser } = useContext(AuthContext);

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);

    const {userId} = useParams();
    const [searchUserId, setSearchUserId] = useState(null);
    const [searchUserProfile, setSearchUserProfile] = useState(null);
    const [tryFetch, setTryFetch] = useState(false);

    const [myProfile, setMyProfile] = useState(null);

    const [myFriends, setMyFriends] = useState(null);
    const [hasMore, setHasMore] = useState(false);
    const [totalFriends, setTotalFriends] = useState(null);

    const [profile, setProfile] = useState(null);
    const [events, setEvents] = useState([]);
    const [activeTab, setActiveTab] = useState("created");

    const [eventsPage, setEventsPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [isConfirmLogoutOpen, setIsConfirmLogoutOpen] = useState(false);
    const [isConfirmRemoveFriend, setIsConfirmRemoveFriend] = useState(false);

    useEffect(() => {
        if(!(user && (user.id === Number(userId)))) return;

        const fetchDashboard = async () => {
            const response = await fetch("http://localhost:8080/api/v1/profiles/stats/dashboard", {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                }
            });

            if(response.status === 401) {
                setUser(null);
                return;
            }

            if(!response.ok) {
                throw Error(response.statusText);
            }

            const data = await response.json();
            setDashboard(data);
        }

        fetchDashboard();
    }, [user, userId])

    const loadMoreFriends = async () => {
        if(!hasMore) return;

        const response = await fetch(`http://localhost:8080/api/v1/friendships/friends/${userId}?page=${Math.floor(myFriends.length / 5)}`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json"
            }
        });
        const data = await response.json();

        setHasMore(data.totalPages - 1 > data.number);
        setMyFriends(prev => [...prev, ...data.content]);
    }

    useEffect(() => {
        if(!user) return;

        const fetchFriends = async () => {
            const response = await fetch(`http://localhost:8080/api/v1/friendships/friends/${userId}`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    "Content-Type": "application/json"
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
            setMyFriends(data.content);
            setHasMore(data.totalPages-1 > data.number);
            setTotalFriends(data.totalElements);
        }

        fetchFriends()
    }, [userId, user]);

    useEffect(() => {
        if(!user) return;

        const fetchMyProfile = async () => {
            const response = await fetch(`http://localhost:8080/api/v1/profiles/${user.id}`, {
                method: "GET",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                }
            });

            if (response.status === 401) {
                setUser(null)
                return;
            }

            if (!response.ok) {
                throw new Error(response.statusText);
            }

            const data = await response.json();
            setMyProfile(data);

        }

        fetchMyProfile();
    }, [user]);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const url = activeTab === "created" ?
                    `/api/v1/events/created/${userId}?size=4&page=${eventsPage-1}` :
                    `/api/v1/events/joined/${userId}?size=4&page=${eventsPage-1}`;

                const response = await fetch(
                    `http://localhost:8080${url}`, {
                        credentials: "include"
                    }
                );

                if (response.status === 401) {
                    setUser(null)
                    return;
                }

                if (!response.ok) {
                    throw new Error(response.statusText);
                }

                const data = await response.json();
                setEvents(data.content);
                setTotalPages(data.totalPages);
            } catch (error) {
                console.error(error);
            }
        }
        fetchEvents();
    }, [activeTab, setUser, userId, eventsPage]);

    useEffect(() => {
        const fetchProfile = async () => {
            const response = await fetch(`http://localhost:8080/api/v1/profiles/${userId}`, {
                credentials: "include",
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            });

            if(response.status === 401) {
                setUser(null);
                return;
            }

            if(!response.ok) {
                throw new Error(response.statusText);
            }

            const profile = await response.json();
            setProfile(profile);
        }

        fetchProfile();
    }, [userId]);

    const handleLogout = async () => {
        const response = await fetch(
            "http://localhost:8080/api/v1/auth/logout", {
                credentials: "include",
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                }
            }
        )

        if (!response.ok) {
            console.log("Something went wrong", response.statusText);
        }

        setUser(null);
        navigate("/");
    }

    const handleFindUser = async () => {
        const response = await fetch(`http://localhost:8080/api/v1/profiles/search/${searchUserId}`, {
            credentials: "include",
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }

        });

        setTryFetch(true);
        if(response.status === 401) {
            setUser(null);
            return;
        }

        if(response.status === 404) {
            setSearchUserProfile(null);
            return;
        }

        if(!response.ok) {
            throw new Error(response.statusText);
        }

        const data = await response.json();
        setSearchUserProfile(data);
    }

    if(!user) {
        return <LoginPage/>
    }

    if(profile === null) {
        return (
            <p>Профиля не существует!</p>
        )
    }

    if(myFriends === null) {
        return <h1>Загрузка...</h1>
    }

    const handleRemoveFriend = async () => {
        const response = await fetch(`http://localhost:8080/api/v1/friendships/${userId}`, {
            method: "DELETE",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            }
        });

        if(response.status === 401) {
            setUser(null);
            return;
        }

        if (!response.ok) {
            throw new Error(response.statusText);
        }

        setMyProfile(prev => ({
            ...prev,
            friendIds: prev.friendIds.filter(id => id !== profile.id)
        }));
        setTotalFriends(prev => prev-1)
    }

    const handleSendFriendRequest = async () => {
        const response = await fetch(`http://localhost:8080/api/v1/friendships/${userId}`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            }
        });

        if(response.status === 401) {
            setUser(null);
            return;
        }

        if(!response.ok) {
            throw new Error(response.statusText);
        }

        setMyProfile(prev => ({
            ...prev,
            pendingFriendIds: [...prev.pendingFriendIds, profile.id]
        }));
    }


    return (
        <div className="profile-page">
            <Header />
            <div className="profile-layout">
                <div className="sidebar">

                    <div className="profile__top">
                        <div className="profile__card">
                            <p className="name"><FaUser size={20}/> {profile.firstname} {profile.lastname}</p>
                            <p className="username">@{profile.username}</p>
                        </div>

                        {myProfile && user &&
                            Number(userId) !== user.id &&
                            !myProfile.friendIds.includes(profile.id) &&
                            !myProfile.pendingFriendIds.includes(profile.id) &&
                            <button
                                className="send__friend__request__button"
                                onClick={handleSendFriendRequest}
                            >
                                + Добавить в друзья
                            </button>
                        }

                        {myProfile && user &&
                            Number(userId) !== user.id &&
                            !myProfile.friendIds.includes(profile.id) &&
                            myProfile.pendingFriendIds.includes(profile.id) &&
                            <p>Запрос отправлен</p>
                        }

                        {myProfile && user &&
                            Number(userId) !== user.id &&
                            myProfile.friendIds.includes(profile.id) &&
                        <button
                            className="remove__friend__button"
                            onClick={() => setIsConfirmRemoveFriend(true)}
                        >
                            Удалить из друзей
                        </button>}

                        {(Number(userId) === user.id) && (
                            <button className="logout-btn" onClick={() => setIsConfirmLogoutOpen(true)}>
                                <FaArrowRightFromBracket size={13}/>
                                <p>Выйти из аккаунта</p>
                            </button>
                        )}
                    </div>


                    <Divider/>

                    <div className="profile__info">
                        <div className="userId">
                            <p>User Id:</p>
                            <p>{userId}</p>
                        </div>

                        <div className="birthdate">
                            <p>Дата рождения: </p>
                            {profile.birthDate ? (<p>{new Date(profile.birthDate).toLocaleDateString('ru-RU')}</p>) : <p>-</p>}
                        </div>

                        <div className="bio">
                            <p>Обо мне</p>
                            <p>{profile.bio}</p>
                        </div>

                        {(myProfile && user) && (Number(userId) === user.id) &&
                            <Link className="profile__edit__link" to={`/profile/edit/${profile.id}`}>
                                Редактировать профиль
                            </Link>}
                    </div>

                    <Divider/>

                    <div className="profile__friends">
                        <div className="friend__layout">
                            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                <p style={{fontWeight: "bold", fontSize: "18px"}}>Друзья</p>
                                <p style={{background: "#f3f3f3", padding: "4px 8px", borderRadius: "6px", fontSize: "16px", lineHeight: 1}}>{totalFriends}</p>
                            </div>


                            {Number(userId) === user.id && dashboard &&
                                <Link className="friend__requests" to={`/friends/requests`}>
                                    <p style={{color: "var(--text-muted)"}}>Заявки в друзья</p>
                                    <p style={{background: "#f3f3f3", padding: "4px 8px", borderRadius: "6px", fontSize: "16px", lineHeight: 1}}>{dashboard.friendRequestsCount}</p>
                                </Link>}

                            <div className="friend__list">
                                {myFriends.map((friend, index) => (
                                    <div key={friend.id}>
                                        <Link to={`/profile/${friend.userId}`}>
                                            <p className="name">{friend.firstname} {friend.lastname}</p>
                                            <p className="username">@{friend.username}</p>
                                        </Link>
                                        {index !== myFriends.length - 1 && <div style={{margin: 0}} className="divider"></div>}
                                    </div>
                                ))}

                                {hasMore && <button onClick={loadMoreFriends} className="profile__friends__load_more_btn">Загрузить еще</button>}
                            </div>
                        </div>


                        <div>
                            {Number(userId) === user.id ? (
                                <div className="profile__find__friends">
                                    <p style={{fontWeight: "bold", fontSize: "18px"}}>Найти друзей</p>
                                    <div className="user__searchbar">
                                        <div className="user__searchbar_input">
                                            <input placeholder="Введите UserId или @username" onChange={(e) => setSearchUserId(e.target.value)} />
                                            <button onClick={handleFindUser}>
                                                <FaMagnifyingGlass size={20}/>
                                            </button>
                                        </div>

                                        {!tryFetch ? (
                                            <></>
                                        ) : (tryFetch && !searchUserProfile) ? (
                                            <ErrorStamp>Пользователь не найден</ErrorStamp>
                                        ) : (
                                            <Link className="found__profile" to={`/profile/${searchUserProfile.userId}`}>
                                                <p>{searchUserProfile.firstname} {searchUserProfile.lastname}</p>
                                                <p>@{searchUserProfile.username}</p>
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            ) : <></>}
                        </div>
                    </div>
                </div>

                <div className="content">
                    <div className="content__header">
                        <p>События</p>
                        <div className="tabs">
                            <button
                                className={`tab ${activeTab === "created" ? "active" : "disabled"}`}
                                onClick={() => {
                                    setActiveTab("created");
                                    setEventsPage(1);
                                }}
                            >Созданные</button>
                            <button
                                className={`tab ${activeTab === "joined" ? "active" : "disabled"}`}
                                onClick={() => {
                                    setActiveTab("joined");
                                    setEventsPage(1);
                                }}
                            >Присоединен(а)</button>
                        </div>
                    </div>

                    <div>
                        {events.length > 0 ? (
                            <>
                                <div className='events-grid'>
                                    {events.map(({id, name, capacity, joined, visibility, hostUsername, address, startTime}) => (
                                        <EventPreview
                                            key={id}
                                            id={id}
                                            name={name}
                                            capacity={capacity}
                                            joined={joined}
                                            visibility={visibility}
                                            hostUsername={hostUsername}
                                            address={address}
                                            startTime={startTime}
                                        />))}
                                </div>

                                <Pagination
                                    page={eventsPage}
                                    totalPages={totalPages}
                                    onPageChange={setEventsPage}
                                />
                            </>

                        ) : (
                            <>
                                <p>Событий нет(</p>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {isConfirmLogoutOpen && (
                <ConfirmModal
                    onConfirm={handleLogout}
                    onCancel={() => setIsConfirmLogoutOpen(false)}
                    isOpen={isConfirmLogoutOpen}
                    title="Вы действительно хотите выйти из аккаунта?"
                    confirmText="Выйти"
                />
            )}

            {isConfirmRemoveFriend && (
                <ConfirmModal
                    onConfirm={handleRemoveFriend}
                    onCancel={() => setIsConfirmRemoveFriend(false)}
                    isOpen={isConfirmRemoveFriend}
                    title={`Вы действительно хотите удалить ${profile.firstname} из друзей?`}
                    description={"Он(а) может очень сильно расстроиться"}
                />
            )}
        </div>

    )
}

export default ProfilePage;