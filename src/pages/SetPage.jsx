import { useEffect, useState } from 'react';
import { ArrowLeft, Pencil } from 'lucide-react';
import MasterySummary from '../components/MasterySummary';
import StudyOptions from '../components/StudyOptions';
import TermList from '../components/TermList';
import { Link, useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../AuthContext";
import editSet from '../functions/editSet';

const SetPage = () => {
    const { id } = useParams();
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [details, setDetails] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isLoading) return;

        let cancelled = false;

        setDetails(null);
        setError("");

        async function fetchData() {
            try {
                const data = await editSet.getSetData(id, user);

                if (cancelled) return;

                if (!data) {
                    navigate("/");
                    return;
                }

                setDetails(data);
            } catch (error) {
                console.error(error);

                if (!cancelled) {
                    setError("Unable to load this set.");
                }
            }
        }

        fetchData();

        return () => {
            cancelled = true;
        };
    }, [id, user, isLoading, navigate]);

    if (error) {
        return (
            <p className="text-center text-ink">{error}</p>
        );
    }

    if (!details || isLoading) return null;
    const cards = details.set ?? [];

    return (
        <main className="pt-8">
            <Link to="/" className="inline-flex items-center gap-2 opacity-75 hover:underline">
                <ArrowLeft size={17} /> Your sets
            </Link>
            <div className="mt-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                    <h1 className="text-2xl font-semibold [overflow-wrap:anywhere] sm:text-3xl">{details.name}</h1>
                    <p className="mt-1 text-base opacity-75">{cards.length} {cards.length === 1 ? 'card' : 'cards'}</p>
                </div>
                <Link to="edit" className="flex shrink-0 items-center gap-2 rounded-xl border-[1.5px] border-current px-3 py-2.5 hover:bg-card">
                    <Pencil size={16} /> Edit set
                </Link>
            </div>
            <MasterySummary cards={cards} />
            <StudyOptions />
            <TermList cards={cards} />
        </main>
    );
};

export default SetPage;
