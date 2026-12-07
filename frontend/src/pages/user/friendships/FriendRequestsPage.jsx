import Header from "../../../components/Header.jsx";
import {useContext, useEffect, useState} from "react";
import AuthContext from "../../../context/AuthContext.jsx";
import LoginPage from "../../auth/LoginPage.jsx";
import './FriendRequestsPage.css';
import Pagination from "../../../components/Pagination.jsx";

const FriendRequestsPage = () => {

    const [tab, setTab] = useState("incoming");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const {user, setUser} = useContext(AuthContext);

    const [requests, setRequests] = useState([]);

    useEffect(() => {
        if(!user) return;

        const fetchRequests = async () => {
            const api = tab === "incoming" ? "/requests" : "/requests/outcoming";

            const response = await fetch(`http://localhost:8080/api/v1/friendships${api}?page=${page-1}`, {
                method: "GET",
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
                throw new Error(response.statusText)
            }

            const data = await response.json();
            setRequests(data.content);
            setTotalPages(data.totalPages);
        }

        fetchRequests();
    }, [user, page, tab])

    if(!user) {
        return <LoginPage/>
    }

    const handleAccept = async (e) => {
        const response = await fetch(`http://localhost:8080/api/v1/friendships/requests/accept/${e.target.value}`, {
            method: 'POST',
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

        setRequests(prev => prev.filter(r => r.id !== Number(e.target.value)));
    }

    const handleDecline = async (e) => {
        const response = await fetch(`http://localhost:8080/api/v1/friendships/requests/decline/${e.target.value}`, {
            method: 'POST',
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

        setRequests(prev => prev.filter(r => r.id !== Number(e.target.value)));
    }


    return (
        <div className="friend__requests__page">
            <Header />

            <div className="friend__requests__page__layout">
                <div className="friend__requests__page__sidebar">
                    <button
                        className={tab==="incoming" ? "active" : ""}
                    >Входящие</button>
                </div>

                <div className="friend__requests__page__content">
                    <p style={{fontWeight: "bold", fontSize: "24px"}}>Заявки в друзья</p>
                    <div className="friend__requests__page__items">
                        {requests.length === 0 ?
                            <p>Заявок не найдено</p> :
                            requests.map(({id, user}) => (
                                <div key={id} className="friend__request__item">
                                    <div className="friend__request__item__header">
                                        <p>{user.firstname} {user.lastname}</p>
                                        <p>@{user.username}</p>
                                    </div>

                                    <div className="friend__request__item__buttons">
                                        <button value={id} onClick={handleAccept}>Принять</button>
                                        <button value={id} onClick={handleDecline}>Отклонить</button>
                                    </div>

                                </div>
                            ))
                        }
                    </div>

                    <Pagination
                        page={page}
                        totalPages={totalPages}
                        onPageChange={setPage}
                    />
                </div>
            </div>

        </div>
    )
}

export default FriendRequestsPage;