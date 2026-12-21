import Button from '../components/Button';
import React, { useState, useEffect } from 'react';
import SetCards from '../components/SetCards';
import { Link, useNavigate, useParams } from "react-router-dom";
import Title from '../components/Title';
import { useAuth } from "../AuthContext";
import editSet from '../functions/editSet';

const SetPage = () => {
    const { id } = useParams();
    const { user, isLoading } = useAuth();
    const navigate = useNavigate();

    const [setName, setSetName] = useState("");
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (isLoading) return;

        let cancelled = false;

        setLoaded(false);
        setError("");

        async function fetchData() {
            try {
                const data = await editSet.getSetData(id, user);

                if (cancelled) return;

                if (!data) {
                    navigate("/");
                    return;
                }

                setSetName(data.name);
                setLoaded(true);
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

    if (!loaded || isLoading) return null;

    return (
        <>
            <Title title={setName} back="true" />

            <SetCards setname={id} animate={true}/>

            <Button
                variant="danger" className="fixed bottom-12 left-[min(3rem,4vw)] h-16 w-40 max-sm:w-32"
                onClick={() => navigate("edit")}
            >
                Edit
            </Button>

            <div className="group fixed right-[min(3rem,4vw)] bottom-12 h-16 w-36 text-white">
                <Button className="w-full group-hover:rounded-t-none group-focus-within:rounded-t-none">
                    Start
                </Button>

                <div className="absolute bottom-[50px] z-10 hidden w-full bg-nav group-hover:block group-focus-within:block [&_a]:block [&_a]:px-4 [&_a]:py-3 [&_a:hover]:bg-brand">
                    <Link to="match">Match</Link>
                    <Link to="master">Master</Link>
                    <Link to="basic">Basic</Link>
                </div>
            </div>
        </>
    );
};

export default SetPage;
