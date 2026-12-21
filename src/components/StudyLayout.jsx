import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function StudyLayout({ name, mode, status, progress, children }) {
    const { id } = useParams();
    const match = mode === 'Match';

    return (
        <main className={match ? 'pt-4' : 'mx-auto max-w-3xl pt-8'}>
            <Link to={`/set/${encodeURIComponent(id)}`} className="inline-flex items-center gap-2 opacity-75 hover:underline">
                <ArrowLeft size={17} /> Back to set
            </Link>
            <header className="mt-4 flex items-center justify-between gap-3">
                <h1 className="min-w-0 text-2xl font-semibold [overflow-wrap:anywhere] sm:text-3xl">{name}</h1>
                <span className={`shrink-0 rounded-xl px-3 py-2 font-medium text-[#262626] ${match ? 'bg-[#dce9fd]' : 'bg-butter'}`}>
                    {mode}
                </span>
            </header>
            {status && (
                <div className="mt-4">
                    <div className="flex items-center justify-between gap-2 text-sm sm:text-base">{status}</div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#e5eae3] night:bg-neutral-700" aria-hidden="true">
                        <div className="h-full rounded-full bg-[#3ca774] motion-safe:transition-[width]" style={{ width: `${progress * 100}%` }} />
                    </div>
                </div>
            )}
            {children}
        </main>
    );
}
