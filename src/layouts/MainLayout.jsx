import { Outlet, useMatch } from 'react-router-dom';
import NavBar from '../components/NavBar';

export default function MainLayout() {
    const home = useMatch('/');
    const set = useMatch('/set/:id');

    return (
        <>
            <NavBar />
            {home || set ? (
                <div className="min-h-[calc(100dvh-5rem)] bg-[#fbfbfa] font-rubik text-[#262626] night:bg-[#181a19] night:text-neutral-100">
                    <div className="mx-auto flow-root max-w-[1100px] px-4 pb-10 sm:px-7">
                        <Outlet />
                    </div>
                </div>
            ) : <Outlet />}
        </>
    );
}
