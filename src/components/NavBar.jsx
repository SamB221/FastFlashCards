import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaSun, FaMoon, FaUser } from 'react-icons/fa';
import { useAuth } from '../AuthContext';

const navLink = 'flex items-center justify-center rounded-2xl px-4 py-2 text-xl transition-colors hover:bg-nav-hover';

const NavBar = () => {
    const { user, login, logout, isAuthenticated, isLoading } = useAuth();

    let darkmode = localStorage.getItem('darkmode');

    const enableDarkMode = () => {
        document.body.classList.add('darkmode');
        localStorage.setItem('darkmode', 'active');
    };

    const disableDarkMode = () => {
        document.body.classList.remove('darkmode');
        localStorage.removeItem('darkmode');
    };

    if (darkmode === 'active') enableDarkMode();

    function darkLightSwitcher() {
        darkmode = localStorage.getItem('darkmode');
        darkmode !== 'active' ? enableDarkMode() : disableDarkMode();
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

    return (
        <div className="grid grid-cols-[1fr_auto_1fr] bg-nav p-4 text-white max-sm:px-2">
            <div className="flex items-center">
                <NavLink
                    aria-label="Go to homepage"
                    className={`${navLink} aria-[current=page]:bg-nav-hover`}
                    to="/">
                    <FaHome className="mr-2" />
                    <div className="max-[601px]:hidden">Home</div>
                </NavLink>
            </div>

            <div className="m-auto flex items-center justify-center">
                <NavLink aria-label="FlashCards home" to="/">
                    <h1 className="max-[601px]:hidden">FlashCards</h1>
                </NavLink>
                <img className="hidden scale-300 max-[601px]:block" alt="FlashCards" src="/slidefavicon.svg" />
            </div>

            <div className="flex min-w-0 items-center justify-end gap-4 whitespace-nowrap max-sm:gap-1">
                {!isLoading && (
                    user ? (
                        <button
                            className={`${navLink} min-w-0 gap-2.5`}
                            onClick={handleLogout}
                            title={`Signed in as ${user.email}. Click to log out.`}
                            aria-label="Log out"
                        >
                            {user.photoURL ? (
                                <img
                                    src={user.photoURL}
                                    alt=""
                                    referrerPolicy="no-referrer"
                                    className="size-8 shrink-0 rounded-full object-cover"
                                />
                            ) : (
                                <FaUser className="mr-2" />
                            )}

                            <div
                                className="min-w-0 text-left leading-tight max-[701px]:hidden"
                            >
                                <div className="truncate text-[0.9rem] font-medium">
                                    {user.displayName || user.email || "Account"}
                                </div>

                                <div className="text-[0.7rem] opacity-65">
                                    Click to log out
                                </div>
                            </div>
                        </button>
                    ) : (
                        <button className={navLink} aria-label="Log in" onClick={handleLogin}>
                            <FaUser className="mr-2" />
                            <div className="max-[601px]:hidden">Log In</div>
                        </button>
                    )
                )}

                <button id="themeSwitch" aria-label="Toggle dark mode" className="flex size-[50px] shrink-0 items-center justify-center rounded-full bg-brand transition-colors hover:bg-brand-hover" onClick={darkLightSwitcher}>
                    <FaSun className="night:hidden" />
                    <FaMoon className="hidden night:block" />
                </button>
            </div>
        </div>
    );
};

export default NavBar;
