import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch({ type: "logout" });
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-light bg-light">
            <div className="container">
                <Link to="/">
                    <span className="navbar-brand mb-0 h1">React Boilerplate</span>
                </Link>
                <div className="d-flex gap-2">
                    {store.token ? (
                        <>
                            <Link to="/private">
                                <button className="btn btn-outline-primary">Private</button>
                            </Link>
                            <button className="btn btn-danger" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <button className="btn btn-outline-success">Login</button>
                            </Link>
                            <Link to="/signup">
                                <button className="btn btn-primary">Register</button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
