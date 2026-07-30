import ThemeToggle from "./ThemeToggle";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('token') ? true : false);
    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/');
    }

    return (
        <div className="navbar shadow-sm bg-primary h-[10vh] pl-10 pt-7 flex justify-between">
            <a className="btn btn-ghost text-3xl text-white">Task Tracker</a>
            <div className="flex gap-5 items-center">
                {isLoggedIn && 
                <button onClick={() => { logout() }} className="cursor-pointer text-white text-xl">Log Out</button>
                }
                <ThemeToggle />
            </div>

        </div>
    )
}


export default Header;


