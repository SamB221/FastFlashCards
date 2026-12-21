import React from 'react';

const FlashCard = ({ term, definition, flip}) => {
    return (
        <div id="cardcontainer">
            <div id="card" className={flip ? 'flip' : ''}>
                <div id="cardfront">
                    <h1 className="max-h-full w-full overflow-auto p-6 text-center text-2xl [overflow-wrap:anywhere]">{term}</h1>
                </div>
                <div id="cardback">
                    <h1 className="max-h-full w-full overflow-auto p-6 text-center text-2xl [overflow-wrap:anywhere]">{definition}</h1>
                </div>
            </div>
        </div>
    );
};

export default FlashCard;