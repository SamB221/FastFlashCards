import { Trash2 } from 'lucide-react';

const fields = [
    { key: 'term', label: 'Term', placeholder: 'Enter a term' },
    { key: 'definition', label: 'Definition', placeholder: 'Enter a definition' },
];

export default function CardBuilder({ id, num, cardData, onChange, removeCard }) {
    return (
        <section className="rounded-2xl border border-[#d6dad5] bg-white px-4 pt-3 pb-5 sm:px-5 night:border-neutral-600 night:bg-neutral-900">
            <div className="mb-2 flex items-center justify-between">
                <h3 className="font-medium">Card {num}</h3>
                <button
                    type="button"
                    aria-label={`Remove card ${num}`}
                    className="rounded-lg p-2 opacity-70 hover:bg-red-100 hover:text-red-800 hover:opacity-100"
                    onClick={() => removeCard(id)}
                >
                    <Trash2 size={17} />
                </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
                {fields.map(({ key, label, placeholder }) => (
                    <label key={key} className="min-w-0 text-sm font-medium">
                        {label}
                        <textarea
                            rows={1}
                            autoComplete="off"
                            id={`${key}${id}`}
                            className="mt-1.5 block min-h-[calc(1lh+26px)] w-full resize-y scroll-mb-32 rounded-xl border border-[#c7cdc7] bg-[#fbfbfa] px-4 py-3 text-base font-normal [field-sizing:content] [overflow-wrap:anywhere] night:border-neutral-600 night:bg-neutral-800"
                            placeholder={placeholder}
                            value={cardData?.[key] ?? ''}
                            onChange={event => onChange(id, key, event.target.value)}
                        />
                    </label>
                ))}
            </div>
        </section>
    );
}
