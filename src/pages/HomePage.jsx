import Button from '../components/Button';
import React from 'react';
import HomeCards from '../components/HomeCards';
import { useNavigate } from "react-router-dom";
import Title from '../components/Title';
import GuestNotice from "../components/GuestNotice";

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <>
            <meta
                name="description"
                content="An efficient and easy to use flash card website, with dedicated learning and match modes. Create a set manually or upload a CSV"
            />

            <Title title="Your Sets" />

            <HomeCards />

            <Button
                className="fixed right-12 h-16 px-8 max-sm:right-4 max-sm:px-5 bottom-20 shadow-sm sm:bottom-14"
                onClick={() => navigate("/landing")}
            >
                Add a set
            </Button>
            <GuestNotice />
        </>
    );
};

export default HomePage;
