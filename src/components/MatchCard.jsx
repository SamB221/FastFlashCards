export default function MatchCard({ id, content, isTerm, isSelected, onClick }) {
    if (!content) return <div aria-hidden="true" />;

    const color = isSelected
        ? 'border-[#286848] bg-[#c0ead3] text-[#173d2b] ring-2 ring-[#37986b] shadow-none'
        : isTerm
            ? 'border-[#333] bg-[#dce9fd] text-[#262626] shadow-[0_5px_0_#333]'
            : 'border-[#777] bg-white shadow-[0_5px_0_#b9bdb7] night:bg-neutral-800 night:shadow-[0_5px_0_#444]';

    return (
        <button
            id={id}
            type="button"
            aria-pressed={isSelected}
            onClick={onClick}
            className={`${color} flex min-h-0 min-w-0 overflow-auto rounded-xl border-[1.5px] p-2 text-center text-sm leading-snug [overflow-wrap:anywhere] select-none motion-safe:transition-transform enabled:hover:-translate-y-0.5 sm:p-3 sm:text-base`}
        >
            <span className="m-auto">
                <span className="sr-only">{isTerm ? 'Term' : 'Definition'}: </span>
                {content}
            </span>
        </button>
    );
}
