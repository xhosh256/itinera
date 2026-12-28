import Header from "../../components/Header.jsx";
import {Link, useNavigate} from "react-router-dom";
import Input from "../../components/Input.jsx";
import {useContext, useState} from "react";
import AuthContext from "../../context/AuthContext.jsx";
import './RegisterPage.css';

const RegisterPage = () => {
    const {setUser} = useContext(AuthContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");

    const [errors, setErrors] = useState({});

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch(
            "http://localhost:8080/api/v1/auth/register",
            {
                credentials: "include",
                method: "POST",
                headers: {"content-type": "application/json"},
                body: JSON.stringify({username, password, email, firstname, lastname}),
            }
        );

        const user = await response.json();

        if(response.status === 400) {
            setErrors(user);
            return;
        }

        setErrors({});

        setUser(user);
        navigate("/");
    }

    return (
        <div className="register__page">
            <Header />
            <div className="register__layout">
                <form className="register__form" onSubmit={handleSubmit}>

                    {errors.username && <p className="error">{errors.username}</p>}
                    <Input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    >Имя пользователя</Input>

                    {errors.password && <p className="error">{errors.password}</p>}
                    <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    >Пароль</Input>

                    {errors.email && <p className="error">{errors.email}</p>}
                    <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    >Элекронная почта</Input>

                    {errors.firstname && <p className="error">{errors.firstname}</p>}
                    <Input
                        id="firstname"
                        type="text"
                        value={firstname}
                        onChange={(e) => setFirstname(e.target.value)}
                    >Имя</Input>

                    <Input
                        id="lastname"
                        type="text"
                        value={lastname}
                        onChange={(e) => setLastname(e.target.value)}
                    >Фамилия(Необязательно)</Input>

                    <button type="submit" >Зарегестрироваться</button>
                </form>
                <p>Уже есть аккаунт? <Link to="/auth/login">Войти</Link> </p>
            </div>

        </div>
    )
}

export default RegisterPage