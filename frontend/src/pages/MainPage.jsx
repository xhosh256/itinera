import Header from "../components/Header.jsx";
import WelcomePage from "./explore/WelcomePage.jsx";
import ExplorePage from "./explore/ExplorePage.jsx";
import {useContext} from "react";
import AuthContext from "../context/AuthContext.jsx";

const MainPage = () => {

    const { user } = useContext(AuthContext);

    const isAuthenticated = user !== null;

    return (
        <div>
            {!isAuthenticated ?
                <WelcomePage /> :
                <ExplorePage />
            }
        </div>
    )
}

export default MainPage