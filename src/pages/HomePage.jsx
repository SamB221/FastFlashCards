import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import HomeCards from '../components/HomeCards';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';
import LandingPage from './LandingPage';
import GuestNotice from "../components/GuestNotice";

const HomePage = () => {
    const { user, isLoading } = useAuth();
    return <SetLibrary key={user?.uid ?? 'guest'} user={user} isLoading={isLoading} />;
};

function SetLibrary({ user, isLoading }) {
    const [sets, setSets] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (isLoading) return;
        let cancelled = false;

        const fetchData = async () => {
            try {
                const result = await editSet.getSets(user);

                if (cancelled) return;

                setSets(result);
            } catch (error) {
                if (cancelled) return;
                setFailed(true);
                console.error("Failed to retrieve sets:", error);
            }
        };

        fetchData();

        return () => {
            cancelled = true;
        };
    }, [user, isLoading]);

    if (failed) return <p role="alert" className="p-6 text-center text-ink">Unable to load your sets. Please refresh to try again.</p>;
    if (sets?.length === 0) return <LandingPage />;

    return (
        <>
            <meta
                name="description"
                content="An efficient and easy to use flash card website, with dedicated learning and match modes. Create a set manually or upload a CSV"
            />

            <main aria-busy={isLoading || sets === null}>
                <div className="mt-8 mb-5 flex items-center justify-between gap-2">
                    <h1 className="text-2xl font-medium sm:text-3xl">Your sets</h1>
                    <Link to="/add" className="flex items-center gap-1 rounded-xl border-[1.5px] border-[#222] bg-[#c0ead3] px-3 py-3 font-medium text-[#262626] hover:bg-[#a4dfbe] sm:px-5 sm:py-4 sm:text-xl">
                        <Plus size={19} /> New set
                    </Link>
                </div>
                {sets && <HomeCards sets={sets} />}
            </main>
            {!user && <div className="h-20"><GuestNotice /></div>}
        </>
    );
}

export default HomePage;
