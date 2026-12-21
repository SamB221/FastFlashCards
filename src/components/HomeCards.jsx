import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from './HomeCard';
import { useAuth } from "../AuthContext";
import editSet from '../functions/editSet';

const HomeCards = () => {
    const { user, isLoading } = useAuth();
    const [sets, setSets] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (isLoading) return;

        let cancelled = false;

        const fetchData = async () => {
            try {
                const result = await editSet.getSets(user);

                if (cancelled) return;

                setSets(result);

                if (result.length === 0) {
                    navigate("/landing");
                }
            } catch (error) {
                console.error("Failed to retrieve sets:", error);
            }
        };

        fetchData();

        return () => {
            cancelled = true;
        };
    }, [user, isLoading, navigate]);

    return (
        <section className="px-4 pt-6 pb-44 sm:px-12">
            <div className="grid grid-cols-2 gap-5 min-[651px]:grid-cols-3 min-[901px]:grid-cols-4">
                {sets.map(({ id, name, length }, index) => (
                    <div
                        key={id}
                        className="homeCardEnter min-w-0"
                        style={{
                            animationDelay: `${Math.min(index, 10) * 70}ms`
                        }}
                    >
                        <Card
                            setid={id}
                            setname={name}
                            totalcards={length}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HomeCards;
