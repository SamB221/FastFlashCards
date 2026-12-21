import { RotateCw } from 'lucide-react';
import StackIcon from './StackIcon';

function Face({ back, hidden, interactive, mastery, label, children }) {
    return (
        <span
            id={back ? 'cardback' : 'cardfront'}
            aria-hidden={hidden}
            className={interactive ? 'flex-col gap-4 rounded-2xl bg-white p-5 sm:p-7 night:bg-neutral-900' : ''}
        >
            {interactive && (
                <span className={`flex items-center gap-2 self-start rounded-xl px-3 py-2 text-sm font-medium ${mastery ? "bg-butter text-[#674b12]" : "bg-mint text-[#286848]"}`}>
                    <StackIcon className="size-5" /> {label}
                </span>
            )}
            <span key={children} className={interactive
                ? 'flex min-h-0 w-full flex-1 overflow-auto text-center text-2xl font-medium sm:text-3xl'
                : 'max-h-full w-full overflow-auto p-6 text-center text-2xl'}
            >
                <span className="m-auto [overflow-wrap:anywhere]">{children}</span>
            </span>
            {interactive && (
                <span className="flex items-center gap-2 text-sm opacity-75">
                    <RotateCw size={16} /> Flip card
                </span>
            )}
        </span>
    );
}

export default function FlashCard({ term, definition, flip, onFlip, mastery = false, frontLabel = "Term", backLabel = "Definition" }) {
    const interactive = Boolean(onFlip);
    const Container = interactive ? 'button' : 'div';
    const surface = interactive
        ? 'rounded-2xl border-[1.5px] border-[#333] text-inherit shadow-deck night:border-neutral-500 night:shadow-deck-dark'
        : '';

    return (
        <Container
            id="cardcontainer"
            type={interactive ? 'button' : undefined}
            onClick={onFlip}
            className={interactive ? 'mt-6 h-[clamp(18rem,45dvh,28rem)] w-full rounded-2xl' : ''}
        >
            <span id="card" className={`${flip ? 'flip' : ''} ${surface} motion-reduce:transition-none`}>
                <Face label={frontLabel} mastery={mastery} hidden={flip} interactive={interactive}>{term}</Face>
                <Face label={backLabel} mastery={mastery} back hidden={!flip} interactive={interactive}>{definition}</Face>
            </span>
        </Container>
    );
}
