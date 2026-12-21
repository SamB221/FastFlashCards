import { ArrowLeft, ArrowUpRight, Coffee } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function SupportPage() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <main className="mx-auto max-w-xl py-8">
            <button
                type="button"
                onClick={() => navigate(location.key === 'default' ? '/' : -1)}
                className="inline-flex items-center gap-2 opacity-75 hover:underline"
            >
                <ArrowLeft size={17} /> Back
            </button>

            <section className="mt-6 rounded-2xl border-[1.5px] border-[#333] bg-white p-6 shadow-deck sm:p-9 night:border-neutral-500 night:bg-neutral-900 night:shadow-deck-dark">
                <div className="mb-5 inline-flex rounded-2xl bg-butter p-3 text-[#674b12]">
                    <Coffee size={32} aria-hidden="true" />
                </div>
                <h1 className="text-2xl font-semibold sm:text-3xl">Support Fast FlashCards</h1>
                <p className="mt-4 text-base leading-7">
                    Hi, I’m Sam. If Fast FlashCards has helped you study, you can buy me
                    a coffee to support the time I spend building and improving it.
                </p>
                <p className="mt-3 text-base leading-7">
                    Thanks for using Fast FlashCards. I’m glad you’re here!
                </p>
                <a
                    href="https://buymeacoffee.com/sambardsley"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-3 rounded-xl border-[1.5px] border-[#333] bg-butter px-5 py-3 font-medium text-[#262626] transition-colors hover:bg-[#ffe599]"
                >
                    Buy me a coffee
                    <ArrowUpRight size={18} aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                </a>
            </section>
        </main>
    );
}
