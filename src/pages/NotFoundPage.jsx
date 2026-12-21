import Button from '../components/Button';
import React from 'react';

const NotFoundPage = () => {
    return (
        <>
            <img id="img404" className="mx-auto mt-[10%] block w-1/2 border-2 drop-shadow-[30px_10px_4px_red]" src="../../../404.svg" />
            <Button className="mx-auto mt-8 block w-80 max-w-full" to="/">Click here to return home</Button>
        </>
    );
};

export default NotFoundPage;
