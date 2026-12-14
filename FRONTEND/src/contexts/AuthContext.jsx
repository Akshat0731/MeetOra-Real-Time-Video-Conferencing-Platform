import axios from "axios";
import { createContext } from "react";
import { useNavigate } from "react-router-dom";
import server from "../environment";

export const AuthContext = createContext({});

const client = axios.create({ baseURL: `${server}/api/v1/users` });

export const AuthProvider = ({ children }) => {
    const navigate = useNavigate();

    const handleRegister = async (name, username, password) => {
        const res = await client.post("/register", { name, username, password });
        // the backend also answers errors with status 200, so check for "Created"
        if (res.status !== 201) throw { response: res };
        return res.data.message;
    };

    const handleLogin = async (username, password) => {
        const res = await client.post("/login", { username, password });
        localStorage.setItem("token", res.data.token);
        navigate("/home");
    };

    const getHistoryOfUser = async () => {
        const res = await client.get("/get_all_activity", { params: { token: localStorage.getItem("token") } });
        return Array.isArray(res.data) ? res.data : [];
    };

    const addToUserHistory = async (meetingCode) => {
        try {
            await client.post("/add_to_activity", { token: localStorage.getItem("token"), meeting_code: meetingCode });
        } catch (e) {
            console.log(e);   // a history error must not stop the call
        }
    };

    return (
        <AuthContext.Provider value={{ handleRegister, handleLogin, getHistoryOfUser, addToUserHistory }}>
            {children}
        </AuthContext.Provider>
    );
};
