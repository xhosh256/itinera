import {createContext, useEffect, useState} from "react";
import {Client} from "@stomp/stompjs";

const StompContext = createContext(null);

const StompProvider = ({ children }) => {

    const [client, setClient] = useState(null);
    const [connected, setConnected] = useState(false);

    useEffect(() => {
        const client = new Client({
            brokerURL: "ws://localhost:8080/ws",
            onConnect: () => {
                console.log("Connected!");
                setConnected(true);
            },
            onDisconnect: () => {
                console.log("Disconnected");
                setConnected(false);
            },
            onWebSocketClose: () => {
                console.log("WebSocket Closed!");
                setConnected(false);
            }
        });

        client.activate();
        setClient(client);

        return () => client.deactivate();
    }, []);

    return (
        <StompContext.Provider value={{client, setClient, connected}}>
            {children}
        </StompContext.Provider>
    )
}

export default StompContext;
export { StompProvider };