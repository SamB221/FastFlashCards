import Button from '../components/Button';
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';


const option = 'flex h-[30rem] w-80 min-w-0 flex-col justify-center border-8 border-black bg-brand-hover text-center transition-colors hover:bg-brand-pressed max-sm:h-72';

const LandingPage = () => {
    const navigate = useNavigate();

    function editSet(e) {
        e.preventDefault();
        navigate("/generate");
    };

    return (
        <>
            <h1 className="text-center text-ink">Welcome to Fast FlashCards!</h1>
            <p className="text-center text-ink">Let's create a set</p>
            <div className="m-8 flex justify-center text-white max-sm:mx-3">
                <NavLink className={`${option} rounded-l-[2rem] border-r-4`} to="/upload">
                    <p>Upload from CSV</p>
                    <img id="uploadIcon" src="../../../uploadIcon.svg" />
                </NavLink>
                <NavLink className={`${option} rounded-r-[2rem] border-l-4`} to="/create">
                    <p>Create manually</p>
                    <img id="manualIcon" src="../../../manualIcon.svg" />
                </NavLink>
            </div>
            <Button variant="ai" className="mx-auto mt-8 block w-80 max-w-full" onClick={editSet}>Generate with AI</Button>
        </>
    );
};

export default LandingPage;
