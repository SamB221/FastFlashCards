import React from 'react';

const MatchCard = ({ id, content, isTerm, isSelected, onClick  }) => {
    if (!content) {
        return (
            <div aria-hidden="true" />
        );
    }

    return (
        <div id={id} onClick={onClick} className={`flex min-h-0 min-w-0 cursor-pointer flex-col items-center [justify-content:safe_center] overflow-auto rounded-xl p-3 text-center text-ink [overflow-wrap:anywhere] transition-colors select-none max-[651px]:p-2 ${isTerm ? 'border-[5px] border-card' : ''} ${isSelected ? 'bg-[#808080]' : isTerm ? 'bg-(--textSecondary)' : 'bg-card'}`}>
            <h2 className="max-w-full shrink-0 text-base leading-[1.3] max-[651px]:text-sm">
                {content}
            </h2>
        </div>
    );
};

export default MatchCard;
