import Button from '../components/Button';
import { useEffect, useState } from 'react';
import HomeCards from '../components/HomeCards';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';
import LandingPage from './LandingPage';
import Title from '../components/Title';
import GuestNotice from "../components/GuestNotice";

const HomePage = () => {
    const { user, isLoading } = useAuth();
    if (isLoading) return null;
    return <SetLibrary key={user?.uid ?? 'guest'} user={user} />;
};

function SetLibrary({ user }) {
    const [sets, setSets] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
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
    }, [user]);

    if (failed) return <p role="alert" className="p-6 text-center text-ink">Unable to load your sets. Please refresh to try again.</p>;
    if (sets === null) return <p role="status" className="p-6 text-center text-ink">Loading sets…</p>;
    if (sets.length === 0) return <LandingPage />;

    return (
        <>
            <meta
                name="description"
                content="An efficient and easy to use flash card website, with dedicated learning and match modes. Create a set manually or upload a CSV"
            />

            <Title title="Your Sets" />

            <HomeCards sets={sets} />

            <Button
                className="fixed right-12 h-16 px-8 max-sm:right-4 max-sm:px-5 bottom-20 shadow-sm sm:bottom-14"
                to="/add"
            >
                Add a set
            </Button>
            <GuestNotice />
        </>
    );
}

export default HomePage;
