import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SetCreationLayout({ title, backTo, backLabel, onBack, wide = false, children }) {
    const backStyle = 'inline-flex items-center gap-2 opacity-75 hover:underline';
    const backContent = <><ArrowLeft size={17} /> {backLabel}</>;

    return (
        <main className={`mx-auto py-8 ${wide ? 'max-w-4xl' : 'max-w-2xl'}`}>
            <header className="mb-6">
                {onBack ? (
                    <button type="button" onClick={onBack} className={backStyle}>{backContent}</button>
                ) : (
                    <Link to={backTo} className={backStyle}>{backContent}</Link>
                )}
                <h1 className="mt-5 text-2xl font-semibold sm:text-3xl">{title}</h1>
            </header>
            {children}
        </main>
    );
}
