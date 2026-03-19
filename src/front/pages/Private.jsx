import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Private = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() => {
        if (!store.token) {
            navigate("/login");
            return;
        }

        const validate = async () => {
            try {
                const response = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/protected", {
                    headers: { Authorization: "Bearer " + store.token }
                });
                if (response.ok) {
                    const data = await response.json();
                    setUser(data.user);
                } else {
                    dispatch({ type: "logout" });
                    navigate("/login");
                }
            } catch {
                dispatch({ type: "logout" });
                navigate("/login");
            }
        };

        validate();
    }, []);

    const handleLogout = () => {
        dispatch({ type: "logout" });
        navigate("/login");
    };

    return (
        <div className="container mt-5 text-center">
            <h1>Private Area</h1>
            {user && (
                <p className="lead">
                    Welcome, <strong>{user.email}</strong>!
                </p>
            )}
            <p className="text-muted">This page is only accessible to authenticated users.</p>
            <button className="btn btn-danger mt-3" onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
};
