import { useState } from 'react';
import { Settings } from 'lucide-react';
import LibraryMenu from './LibraryMenu';
import { NavLink } from 'react-router-dom';
import { FaHome, FaUser } from 'react-icons/fa';
import { useAuth } from '../AuthContext';

const navLink = 'flex items-center justify-center gap-2 rounded-xl p-2 text-lg sm:px-4 transition-colors hover:bg-nav-hover';

const NavBar = () => {
    const { user, login, logout, isLoading } = useAuth();
    const [dark, setDark] = useState(() => localStorage.getItem('darkmode') === 'active');

    function darkLightSwitcher() {
        document.body.classList.toggle('darkmode', !dark);
        if (dark) localStorage.removeItem('darkmode');
        else localStorage.setItem('darkmode', 'active');
        setDark(!dark);
    }

    async function handleLogin() {
        try {
            await login();
        } catch (error) {
            console.error("Login failed:", error);
        }
    }

    async function handleLogout() {
        try {
            await logout();
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    const name = user?.displayName || user?.email || 'Account';
    const initials = name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase();

    return (
        <nav aria-label="Main" className="grid grid-cols-[1fr_auto_1fr] items-center bg-nav px-2 py-3 font-rubik text-white shadow-sm sm:px-6 sm:py-4">
            <NavLink
                aria-label="Go to homepage"
                className={`${navLink} justify-self-start aria-[current=page]:bg-nav-hover`}
                to="/"
            >
                <FaHome size={22} />
                <span className="hidden sm:inline">Home</span>
            </NavLink>

            <NavLink aria-label="FlashCards home" to="/">
                <span className="hidden text-4xl font-medium sm:inline">FastFlashCards</span>
                <img className="size-11 sm:hidden" alt="" src="/slidefavicon.svg" />
            </NavLink>

            <div className="flex items-center justify-end gap-1 sm:gap-2">
                <LibraryMenu label="Settings" icon={<Settings size={22} />}>
                    <button onClick={darkLightSwitcher}>{dark ? 'Light mode' : 'Dark mode'}</button>
                    <NavLink to="/support">Buy me a coffee</NavLink>
                    <NavLink to="/privacy">Privacy policy</NavLink>
                </LibraryMenu>

                {!isLoading && (user ? (
                    <LibraryMenu
                        label={`Account for ${name}`}
                        icon={user.photoURL ? (
                            <img
                                src={user.photoURL}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="size-10 rounded-full object-cover"
                            />
                        ) : (
                            <span className="grid size-10 place-items-center rounded-full bg-[#e8e8e5] text-sm font-semibold text-black">
                                {initials}
                            </span>
                        )}
                    >
                        <span className="block max-w-56 truncate px-3 py-2 text-sm opacity-75">{name}</span>
                        <button onClick={handleLogout}>Log out</button>
                    </LibraryMenu>
                ) : (
                    <button className={navLink} aria-label="Log in" onClick={handleLogin}>
                        <FaUser />
                        <span className="hidden md:inline">Log In</span>
                    </button>
                ))}
            </div>
        </nav>
    );
};

export default NavBar;
