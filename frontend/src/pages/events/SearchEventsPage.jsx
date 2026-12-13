import Header from "../../components/Header.jsx";
import {useContext, useEffect, useState} from "react";
import EventPreview from "../../components/EventPreview.jsx";
import AuthContext from "../../context/AuthContext.jsx";
import {useSearchParams} from "react-router-dom";
import './SearchEventsPage.css'
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";
import Pagination from "../../components/Pagination.jsx";

const SearchEventsPage = () => {

    const [searchParams] = useSearchParams();
    const name = searchParams.get("name");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const {setUser} = useContext(AuthContext);
    const [events, setEvents] = useState([]);

    const [isOpen, setIsOpen] = useState(false);

    const [filterDate, setFilterDate] = useState(null);
    const [minParticipants, setMinParticipants] = useState(1);
    const [filterAddress, setFilterAddress] = useState(null);

    const [appliedFilters, setAppliedFilters] = useState({});

    function toJavaLocalDateTime(date) {
        const pad = (num) => String(num).padStart(2, '0');

        const year = date.getFullYear();
        const month = pad(date.getMonth() + 1);
        const day = pad(date.getDate());
        const hours = pad(date.getHours());
        const minutes = pad(date.getMinutes());
        const seconds = pad(date.getSeconds());

        return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
    }

    useEffect(() => {
        const fetchEvents = async () => {
            const params = new URLSearchParams({
                name: name,
                size: "6",
                page: String(page-1),
            });

            if(appliedFilters.date) params.append("filterDate", toJavaLocalDateTime(appliedFilters.date));
            if(appliedFilters.address) params.append("filterAddress", appliedFilters.address);
            if(appliedFilters.minParticipants) params.append("minParticipants", String(appliedFilters.minParticipants));

            console.log(`${params}`);

            const response = await fetch(`http://localhost:8080/api/v1/events/search?${params}`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                }
            });

            if (response.status === 401) {
                setUser(null)
                return
            }

            if(!response.ok) {
                throw Error(response.statusText);
            }

            const data = await response.json();
            setEvents(data.content);
            setTotalPages(data.totalPages);
        }

        fetchEvents();
    }, [name, setUser, page, appliedFilters]);

    const handleSubmitFilter = (e) => {
        e.preventDefault();

        setPage(1);
        setAppliedFilters({
            date: filterDate,
            minParticipants: minParticipants,
            address: filterAddress,
        });

        console.log(appliedFilters);
    }

    return (
        <div className="search__events__page">
            <Header />
            <div className="search__events__layout">
                <div className="search__events__filter">
                    <button onClick={() => setIsOpen(!isOpen)}>
                        <span style={{fontWeight: "bold"}}>Фильтры</span>
                        {isOpen ? <FaAngleUp/> : <FaAngleDown/>}
                    </button>

                    <div className={`search__events__filter__dropdown ${isOpen ? "open" : ""}`}>
                        <div className="search__events__filter__dropdown__inner">
                            <form className="search__events__filter__dropdown__form">
                                <label htmlFor="filter-date">
                                    <span>Дата проведения</span>
                                    <input
                                        id="filter-date"
                                        type="date"
                                        onChange={(e) => setFilterDate(new Date(e.target.value))}/>
                                </label>

                                <label htmlFor="filter-participants">
                                    <span style={{display: "flex", justifyContent: "space-between"}}>Минимально участников <span style={{fontWeight:"bold"}}>{minParticipants}</span></span>

                                    <input
                                        type="range"
                                        min="1"
                                        max="100"
                                        value={minParticipants}
                                        id="filter-participants"
                                        onChange={(e) => setMinParticipants(Number(e.target.value))}/>
                                </label>

                                <label htmlFor="filter-address">
                                    <span>Место проведения</span>
                                    <input
                                        id="filter-address"
                                        type="text"
                                        placeholder="Адрес, город или район"
                                        onChange={(e) => setFilterAddress(e.target.value)}/>
                                </label>

                                <button onClick={handleSubmitFilter}>Найти</button>
                            </form>
                        </div>


                    </div>
                </div>

                <div className="search__events__content">
                    <p style={{fontWeight:"bold", fontSize:"24px", marginBottom: "5px"}}>Результаты поиска «{name}»</p>

                    <div className="search__events__grid">
                        {events.map((event) => (
                            <EventPreview
                                key={event.id}
                                id={event.id}
                                name={event.name}
                                capacity={event.capacity}
                                joined={event.joined}
                                visibility={event.visibility}
                                hostUsername={event.hostUsername}
                                address={event.address}
                                startTime={event.startTime}
                            />
                        ))}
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

export default SearchEventsPage;