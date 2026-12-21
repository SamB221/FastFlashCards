import { summarize } from '../functions/mastery';

export default function MasterySummary({ cards }) {
    const { total, mastered, learning, unstarted } = summarize(cards);
    const segments = [
        { label: 'Mastered', count: mastered, color: 'bg-[#37986b]' },
        { label: 'Learning', count: learning, color: 'bg-[#a5d8b6]' },
        { label: 'Not started', count: unstarted, color: 'bg-[#e6e7e2] night:bg-neutral-600' },
    ];

    return (
        <section className="mt-6">
            <div className="flex flex-wrap items-center justify-between gap-1">
                <h2 className="text-base font-medium">Your mastery</h2>
                <span className="opacity-75">{mastered} of {total} mastered</span>
            </div>
            <div aria-hidden="true" className="my-3 flex h-3 gap-0.5 overflow-hidden rounded-full bg-page">
                {segments.filter(part => part.count > 0).map(part => (
                    <span key={part.label} className={part.color} style={{ flex: part.count }} />
                ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm sm:text-base">
                {segments.map(part => (
                    <li key={part.label} title={`${part.count} ${part.label.toLowerCase()}`} className="flex items-center gap-1.5">
                        <span className={`size-3 rounded-full ${part.color}`} />
                        <span className="opacity-75">{part.label}<span className="sr-only"> {part.count}</span></span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
