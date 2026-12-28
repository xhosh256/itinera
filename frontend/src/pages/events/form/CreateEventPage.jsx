import Header from "../../../components/Header.jsx";
import Input from "../../../components/Input.jsx";
import Select from "../../../components/Select.jsx";
import {useContext, useState} from "react";
import AuthContext from "../../../context/AuthContext.jsx";
import LoginPage from "../../auth/LoginPage.jsx";
import {Link, useNavigate} from "react-router-dom";
import './CreateEventPage.css';

const CreateEventPage = () => {

    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [capacity, setCapacity] = useState(1);
    const [visibility, setVisibility] = useState("PUBLIC");

    const [errors, setErrors] = useState({});

    if (user===null) {
        return <LoginPage />
    }

    const handleCreate = async (e) => {
        e.preventDefault();

        const response = await fetch(`http://localhost:8080/api/v1/events`, {
            method: "POST",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({name, capacity, visibility})
        })

        if (response.status === 401) {
            setUser(null);
            return <LoginPage />
        }

        const event = await response.json();

        if(response.status === 400){
            setErrors(event);
            return;
        }

        setErrors({});


        navigate(`/events/${event.id}`);
    }

    return (
        <div className="create__event__page">
            <Header />

            <div className="create__event__layout">
                <form className="create__event__form" onSubmit={handleCreate}>

                    {errors.name && <p className="error">{errors.name}</p>}
                    <Input
                        id="event-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    >Название ивента</Input>

                    {errors.capacity && <p className="error">{errors.capacity}</p>}
                    <Input
                        id="event-capacity"
                        type='number'
                        value={capacity}
                        onChange={(e) => setCapacity(Number(e.target.value))}
                    >Максимальное количетво человек</Input>
                    <Select
                        id="vsibility"
                        value={visibility}
                        options={[
                            {label:'Публичный', value:'PUBLIC'},
                            {label:'Приватный', value:'PRIVATE'}
                        ]}
                        onChange={(e) => setVisibility(e.target.value)}
                    >Видимость</Select>

                    <button type='submit'>
                        Создать
                    </button>
                </form>
            </div>

        </div>
    )
};

export default CreateEventPage;