import React from 'react';

const fieldStyles = 'my-2 w-full border-b-4 border-ink px-2.5 py-1.5 block min-h-[calc(1lh+16px)] resize-none whitespace-pre-wrap [field-sizing:content] [overflow-wrap:anywhere]';

const CardBuilder = ({ id, num, cardData, onChange, removeCard }) => {
    const termId = `term${id}`;
    const defId = `def${id}`;

    const handleInputChange = (e, inputType) => {
        const value = e.target.value;
        if (inputType === 'term') {
            onChange(id, 'term', value);
        } else {
            onChange(id, 'definition', value);
        }
    };

    return (
        <div className="mt-8 flex flex-col justify-evenly rounded-[2rem] bg-card">
            <div className="m-8">
                <button type="button" aria-label={`Remove card ${num}`} className="float-right -mt-2.5 text-[28px] font-bold text-ink hover:text-red-600" onClick={() => removeCard(id)}>&times;</button>
                <h3>{num}</h3>
                <div className="flex grow flex-wrap justify-around gap-12 whitespace-nowrap">
                    <div className="min-w-0 flex-[1_1_10rem] whitespace-normal">
                        <textarea
                            rows={1}
                            autoComplete="off"
                            id={termId} 
                            className={fieldStyles}
                            placeholder="Term..."
                            value={cardData?.term || ""}
                            onChange={(e) => handleInputChange(e, 'term')}
                        />
                        <label htmlFor={termId}><h3>Enter a term</h3></label>
                    </div>
                    <div className="min-w-0 flex-[1_1_10rem] whitespace-normal">
                        <textarea
                            rows={1}
                            autoComplete="off"
                            id={defId} 
                            className={fieldStyles}
                            placeholder="Definition..." 
                            value={cardData?.definition || ""}
                            onChange={(e) => handleInputChange(e, 'definition')}
                        />
                        <label htmlFor={defId}><h3>Enter a definition</h3></label>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardBuilder;
