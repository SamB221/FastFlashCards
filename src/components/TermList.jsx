import { visibleTerms } from '../functions/visibleTerms';
import { useState } from 'react';
import { ArrowDownUp, Search, X } from 'lucide-react';
import { level, MAX_MASTERY } from '../functions/mastery';

const sorts = {
    original: 'Original order',
    alpha: 'Term A–Z',
    low: 'Least mastered',
    high: 'Most mastered',
};

function Term({ card, index, animate }) {
    const score = level(card);
    return (
        <li
            style={animate ? { animationDelay: `${120 + Math.min(index, 10) * 90}ms` } : undefined}
            className={`${animate ? 'staggeredCard' : ''} flex flex-col rounded-2xl border border-[#d6dad5] bg-white p-4 [overflow-wrap:anywhere] night:border-neutral-600 night:bg-neutral-900`}
        >
            <h3 className="text-xl font-semibold">{card.Term}</h3>
            <p className="mt-3 mb-5 text-base opacity-80">{card.Definition}</p>
            <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: MAX_MASTERY }, (_, i) => (
                        <span key={i} className={`h-2 w-5 rounded-sm ${i < score ? 'bg-[#37986b]' : 'bg-[#e4e7e2] night:bg-neutral-600'}`} />
                    ))}
                </div>
                <span className="opacity-75">{score}/{MAX_MASTERY}</span>
            </div>
        </li>
    );
}

export default function TermList({ cards }) {
    const [animate, setAnimate] = useState(true);
    const [searching, setSearching] = useState(false);
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState('original');
    const results = visibleTerms(cards, query, sort);

    function closeSearch() {
        setQuery('');
        setSearching(false);
    }

    return (
        <section className="mt-11 border-t border-black/15 pt-7 night:border-white/20">
            <div onFocus={() => setAnimate(false)} className="mb-5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-medium sm:text-2xl">
                    All terms <span className="ml-1 text-base font-normal opacity-75" aria-live="polite">{results.length}</span>
                </h2>
                <div className="flex items-center gap-2">
                    <button
                        className="p-2"
                        aria-label={searching ? 'Close search' : 'Search terms'}
                        aria-expanded={searching}
                        onClick={() => searching ? closeSearch() : setSearching(true)}
                    >
                        {searching ? <X size={20} /> : <Search size={20} />}
                    </button>
                    <label className="relative flex items-center gap-1 rounded-xl border border-black/15 px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-brand night:border-white/30">
                        <ArrowDownUp size={16} /> {sort === 'original' ? 'Sort' : sorts[sort]}
                        <select
                            aria-label="Sort terms"
                            value={sort}
                            onChange={event => setSort(event.target.value)}
                            className="absolute inset-0 size-full cursor-pointer opacity-0"
                        >
                            {Object.entries(sorts).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                        </select>
                    </label>
                </div>
            </div>
            {searching && (
                <input
                    autoFocus
                    type="search"
                    className="mb-5 w-full rounded-xl border border-current/30 p-3"
                    placeholder="Search terms and definitions"
                    aria-label="Search terms and definitions"
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                    onKeyDown={event => { if (event.key === 'Escape') closeSearch(); }}
                />
            )}
            {results.length ? (
                <ul className="grid gap-3 sm:grid-cols-2">
                    {results.map((card, index) => <Term key={index} card={card} index={index} animate={animate} />)}
                </ul>
            ) : <p className="text-base">{cards.length ? 'No matching terms.' : 'This set has no cards yet.'}</p>}
        </section>
    );
}
