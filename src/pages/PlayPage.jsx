import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Shuffle } from 'lucide-react';
import confetti from 'canvas-confetti';
import FlashCard from '../components/FlashCard';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';

export default function PlayPage() {
    const { user, isLoading } = useAuth();
    const { id } = useParams();
    if (isLoading) return null;
    return <Review key={JSON.stringify([id, user?.uid])} id={id} user={user} />;
}

function Review({ id, user }) {
    const [name, setName] = useState('');
    const [cards, setCards] = useState(null);
    const [error, setError] = useState('');
    const [flip, setFlip] = useState(false);
    // Keep the outgoing answer on the back while the next term rotates into view.
    const [revealedDefinition, setRevealedDefinition] = useState('');
    const [index, setIndex] = useState(0);
    const progress = useRef({ moves: 0, flips: 0 });
    const total = cards?.length ?? 0;

    useEffect(() => {
        let cancelled = false;
        editSet.getSetData(id, user).then(data => {
            if (cancelled) return;
            if (!data) {
                setError('Set not found.');
                return;
            }
            setName(data.name);
            setCards(data.set);
        }).catch(() => {
            if (!cancelled) setError('Unable to load this set.');
        });
        return () => { cancelled = true; };
    }, [id, user]);

    function shuffle() {
        const shuffled = [...cards];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        progress.current = { moves: 0, flips: 0 };
        setCards(shuffled);
        setIndex(0);
        setFlip(false);
    }

    const flipCard = useCallback(() => {
        if (!flip) {
            progress.current.flips++;
            setRevealedDefinition(cards[index].Definition);
        }
        setFlip(!flip);
    }, [flip, cards, index]);

    const move = useCallback(direction => {
        const { moves, flips } = progress.current;
        if (direction === 1 && index === total - 1 && moves >= total - 1 && flips >= Math.ceil(total / 2)) {
            confetti({ particleCount: 100, spread: 160, origin: { x: 0.5, y: 0.5 }, disableForReducedMotion: true });
            progress.current = { moves: 0, flips: 0 };
        } else {
            progress.current.moves++;
        }
        setFlip(false);
        setIndex(current => (current + direction + total) % total);
    }, [index, total]);

    useEffect(() => {
        if (!total) return;
        function handleKey(event) {
            if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.target.closest('nav, input, textarea, select, [contenteditable]')) return;
            if (event.key === ' ' && event.target.closest('button, a')) return;

            switch (event.key) {
                case 'ArrowLeft': move(-1); break;
                case 'ArrowRight': move(1); break;
                case ' ':
                case 'ArrowUp':
                case 'ArrowDown':
                    if (!event.repeat) flipCard();
                    break;
                default: return;
            }
            event.preventDefault();
        }
        document.addEventListener('keydown', handleKey);
        return () => document.removeEventListener('keydown', handleKey);
    }, [total, move, flipCard]);

    return (
        <main className="mx-auto max-w-3xl pt-8">
            <Link to={error ? '/' : `/set/${encodeURIComponent(id)}`} className="inline-flex items-center gap-2 opacity-75 hover:underline">
                <ArrowLeft size={17} /> {error ? 'Your sets' : 'Back to set'}
            </Link>
            {error && <p role="alert" className="mt-5 text-base">{error}</p>}
            {cards && (
                <header className="mt-5 flex items-center justify-between gap-4">
                    <h1 className="min-w-0 text-2xl font-semibold [overflow-wrap:anywhere] sm:text-3xl">{name}</h1>
                    <button
                        onClick={shuffle}
                        disabled={total < 2}
                        className="flex shrink-0 items-center gap-2 rounded-xl border border-current px-3 py-2.5 hover:bg-card disabled:opacity-50"
                    >
                        <Shuffle size={17} /> Shuffle
                    </button>
                </header>
            )}
            {cards && !total && <p className="mt-6 text-base">This set has no cards yet.</p>}
            {total > 0 && (
                <>
                    <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e5eae3] night:bg-neutral-700" aria-hidden="true">
                        <div className="h-full rounded-full bg-[#3ca774]" style={{ width: `${(index + 1) / total * 100}%` }} />
                    </div>
                    <FlashCard
                        term={cards[index].Term}
                        definition={revealedDefinition}
                        flip={flip}
                        onFlip={flipCard}
                    />
                    <div className="mt-10 flex items-center justify-between gap-2">
                        <button onClick={() => move(-1)} aria-label="Previous card" className="flex items-center gap-2 rounded-xl border border-current p-3 hover:bg-card">
                            <ArrowLeft size={20} /><span className="hidden sm:inline">Previous</span>
                        </button>
                        <span aria-live="polite" className="font-medium tabular-nums">Card {index + 1} of {total}</span>
                        <button onClick={() => move(1)} aria-label="Next card" className="flex items-center gap-2 rounded-xl border border-[#333] bg-[#c0ead3] p-3 text-[#262626] hover:bg-[#a4dfbe]">
                            <span className="hidden sm:inline">Next</span><ArrowRight size={20} />
                        </button>
                    </div>
                    <p className="mt-6 hidden text-center text-sm opacity-70 sm:block">
                        Space or ↑/↓ to flip, ← and → to change cards
                    </p>
                </>
            )}
        </main>
    );
}
