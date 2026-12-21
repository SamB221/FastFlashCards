import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SetCreationLayout({ title, backTo, backLabel, onBack, children }) {
    return (
        <main className="mx-auto max-w-2xl px-4 pt-8 pb-12 sm:pt-12">
            <header className="mb-6 flex items-center gap-2 text-ink">
                {onBack ? (
                    <button type="button" onClick={onBack} aria-label={backLabel} className="hover:text-brand">
                        <ChevronLeft size={32} strokeWidth={3} />
                    </button>
                ) : (
                    <Link to={backTo} aria-label={backLabel} className="hover:text-brand">
                        <ChevronLeft size={32} strokeWidth={3} />
                    </Link>
                )}
                <h1 className="font-bold">{title}</h1>
            </header>
            {children}
        </main>
    );
}
