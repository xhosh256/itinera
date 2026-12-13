import {Link, NavLink} from "react-router-dom";
import Header from "../../components/Header.jsx";
import LoginPage from "../auth/LoginPage.jsx";
import {useContext, useEffect, useState} from "react";
import AuthContext from "../../context/AuthContext.jsx";
import './MyEventsPage.css';
import {FaCalendarDay, FaUserGroup} from "react-icons/fa6";
import { FaHeart } from "react-icons/fa6";
import { FaCalendarDays } from "react-icons/fa6";
import { SlMagnifier } from "react-icons/sl";
import { SlEnvolope } from "react-icons/sl";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaCircleCheck } from "react-icons/fa6";
import EventPreview from "../../components/EventPreview.jsx";
import Pagination from "../../components/Pagination.jsx";

const MyEventsPage = () => {
    const MS_PER_DAY = 1000 * 60 * 60 * 24;

    const { user, setUser } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState( "created");
    const [events, setEvents] = useState([]);

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [searchQuery, setSearchQuery] = useState("");
    const [appliedSearchQuery, setAppliedSearchQuery] = useState("");
    const [dashboard, setDashboard] = useState(null);

    const daysForm = (count) => {
        const lastTwo = count % 100;
        const lastOne = count % 10;

        if(lastTwo >= 11 && lastTwo <= 14) {

            return `Осталось ${count} дней`;
        }

        if(lastOne === 1) {
            return `Остался ${count} день`;
        }

        if(lastOne >= 2 && lastOne <= 4) {
            return `Осталось ${count} дня`;
        }

        return `Осталось ${count} дней`;
    }

    useEffect(() => {
        if (!user) return;
        const fetchEvents = async () => {
            try {

                const isSearching = appliedSearchQuery.trim().length > 0;

                const path = isSearching
                    ? `my/search/${activeTab}`
                    : activeTab === "created" ?
                        `created/${user.id}` :
                        `joined/${user.id}`;
                const response = await fetch(
                    `http://localhost:8080/api/v1/events/${path}?${isSearching ? `name=${appliedSearchQuery.trim()}&` : ""}page=${page-1}`, {
                        credentials: "include"
                    }
                );

                if (response.status === 401) {
                    setUser(null)
                    return null;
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
    }, [activeTab, page, setUser, user, appliedSearchQuery]);

    useEffect(() => {
        if(!user) return;

        const fetchDashboard = async () => {
            const response = await fetch("http://localhost:8080/api/v1/events/stats/dashboard", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include"
            });

            if(response.status === 401) {
                setUser(null)
                return;
            }

            if(!response.ok) {
                throw new Error(response.statusText);
            }

            const data = await response.json();
            setDashboard(data);
        }

        fetchDashboard();
    }, [user]);

    const handleKeyDown = (event) => {
        if(event.key === "Enter") {
            setPage(1);
            setAppliedSearchQuery(searchQuery);
        }
    }

    const handleSearch = async () => {
        const path = activeTab === "created" ? "created" : "joined"
        const response = await fetch(`http://localhost:8080/api/v1/events/my/search/${path}?name=${appliedSearchQuery.trim()}&page=${page-1}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include"
        });

        if(response.status === 401) {
            setUser(null)
            return;
        }

        if(!response.ok) {
            throw new Error(response.statusText);
        }

        const data = await response.json();
        setEvents(data.content);
        setTotalPages(data.totalPages);
    }

    if (user === null) return <LoginPage />;
    if(dashboard === null) return <p>Загружаем статистику</p>;
    const nearestDaysLeft = dashboard.nextEvent && Math.floor((new Date(dashboard.nextEvent.startTime) - Date.now())/MS_PER_DAY)

    return (
        <div className="my__events__page">
            <Header />

            <div className="my__events__page__content">

                <div className="my-events-sidebar">
                    <NavLink className="my-events-sidebar-nav-link" to="/events">
                        <FaCalendarDays size={15} /> Мои события</NavLink>
                    {/*<NavLink className="my-events-sidebar-nav-link" to="/">*/}
                    {/*    <FaUserGroup size={15} /> Друзья</NavLink>*/}
                    <NavLink className="my-events-sidebar-nav-link" to="/">
                        <FaHeart size={15} /> Избранные</NavLink>
                </div>


                <div className="my__events__page__layout">
                    <div style={{flex: 6}}>
                        <div className="my__events__page__header">
                            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                <div className="my__events__page__header__text">
                                    <p>Мои события</p>
                                    <p>Управляйте своими событиями</p>
                                </div>

                                <Link className="my__events__page__header__create__event__link" to="/events/create">Создать событие +</Link>
                            </div>

                            <div className="my__events__page__header__info">
                                <div>
                                    <FaCalendarDays size={25} />
                                    <div>
                                        <p>{dashboard.totalEvents}</p>
                                        <p>Всего событий</p>
                                    </div>
                                </div>

                                <div>
                                    <FaUserGroup size={25} />
                                    <div>
                                        <p>{dashboard.totalHostedEvents}</p>
                                        <p>Организованны мой</p>
                                    </div>
                                </div>

                                <div>
                                    <FaCircleCheck size={25} />
                                    <div>
                                        <p>{dashboard.totalFinishedEvents}</p>
                                        <p>Завершенные</p>
                                    </div>
                                </div>
                            </div>

                            {/*Показывать только если есть события*/}
                            {dashboard.nextEvent && (
                                <div className="my__events__page__header__upcoming__event">
                                    <div className="my__events__page__header__upcoming__event__left">
                                        <div className="my__events__page__header__upcoming__event__info__header">
                                            <p>Ваше следующее событие</p>
                                            <p>{dashboard.nextEvent.name}</p>
                                        </div>

                                        <div className="my__events__page__header__upcoming__event__info">
                                            {dashboard.nextEvent.startTime && <p><FaCalendarDay size={15}/> {new Date(dashboard.nextEvent.startTime).toLocaleString('ru-RU', {
                                                day: '2-digit',
                                                month: 'long',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })} </p>}
                                            <p><FaUserGroup size={15} /> {dashboard.nextEvent.joined} участников</p>
                                        </div>
                                    </div>

                                    <div className="my__events__page__header__upcoming__event__right">
                                        <p>{daysForm(nearestDaysLeft)}</p>
                                        <Link className="upcoming__explore__link" to={`/events/${dashboard.nextEvent.id}`}>Подробнее</Link>
                                    </div>
                                </div>
                            )}

                        </div>

                        <div className="my__events__layout">
                            <div className="my__events__header">
                                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                    <div className="my__events__header__text">
                                        <p>Список событий</p>
                                    </div>

                                    <div className="my__events__header__tabs">
                                        <button
                                            onClick={() => {
                                                setActiveTab("created")
                                                setPage(1)
                                            }}
                                            className={activeTab === "created" ? "active" : ""}
                                        >Создал(а)</button>
                                        <button
                                            onClick={() => {
                                                setActiveTab("joined")
                                                setPage(1)
                                            }}
                                            className={activeTab === "joined" ? "active" : ""}
                                        >Вступил(а)</button>
                                    </div>
                                </div>

                                <div className="my__events__header__searchbar">
                                    <SlMagnifier  style={{ color: "gray" }} size={15} />
                                    <input
                                        value={searchQuery}
                                        onKeyDown={handleKeyDown}
                                        onChange={(e) => {setSearchQuery(e.target.value)}}
                                        placeholder="Название события"
                                        type="text"
                                    />
                                </div>
                            </div>

                            <div className="my__events__grid">
                                {events.length > 0 ? (
                                    <div>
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
                                ) : (
                                    <div className="my__events__empty__result">
                                        <p>Ничего не нашлось</p>
                                    </div>
                                )}

                                <Pagination
                                    page={page}
                                    totalPages={totalPages}
                                    onPageChange={setPage}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="my__events__page__subinfo">
                        <div className="my__events__page__pending__invitations">
                            <p> <SlEnvolope style={{color: "var(--active-text)"}} size={20}/> Приглашения</p>
                            <div className="my__events__page__pending__invitations__info">
                                <div className="my__events__page__pending__invitations__info__text">
                                    <p>{dashboard.pendingInvitations}</p>
                                    <p>Ждут Вашего ответа</p>
                                </div>
                                <Link to={"/events/invites"}> Приглащения <FaArrowRightLong size={15}/> </Link>
                            </div>
                        </div>

                        <div className="my__events__page__upcoming__this__week">
                            <p> <FaCalendarDays style={{color: "var(--active-text)"}} size={20} /> События этой недели</p>
                            <div className="my__events__page__upcoming__this__week__events__list">
                                {dashboard.weeklyEvents.map((event, index) => (
                                    <div key={event.id}>
                                        <p>{event.name}</p>
                                        <p>{daysForm(Math.floor((new Date(event.startTime) - Date.now())/MS_PER_DAY))}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MyEventsPage;