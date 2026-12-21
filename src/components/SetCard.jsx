import React from 'react';

const SetCard = ({ term, definition, mastery, bg = 'bg-gray-100' }) => {
    return (
        <div className="rounded-2xl bg-card p-6 text-ink [overflow-wrap:anywhere]">
            <h2 className="float-left font-bold">
                {term}
            </h2>
            <p className="float-right">
                {"Mastery: " + mastery}
            </p>
            <br />
            <p className="my-4">
                {definition}
            </p>
        </div>
    );
};

export default SetCard;
