import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const choices = [
    {
        to: '/upload',
        image: '/uploadIcon.svg',
        title: 'Upload from CSV',
        description: 'Import an existing file.',
        color: 'bg-mint',
    },
    {
        to: '/create',
        image: '/manualIcon.svg',
        title: 'Create manually',
        description: 'Type your own cards.',
        color: 'bg-butter',
    },
    {
        to: '/generate',
        image: '/mascot.svg',
        title: 'Generate with AI',
        description: 'Start with a topic.',
        color: 'bg-lavender',
        align: 'self-end object-bottom',
    },
];

export default function SetChoices() {
    return (
        <nav aria-label="Ways to add a set" className="grid gap-6 text-left text-[#262626] sm:gap-7">
            {choices.map(({ to, image, title, description, color, align = '' }) => (
                <Link
                    key={to}
                    to={to}
                    className={`${color} grid grid-cols-[24%_1fr_auto] items-center gap-3 overflow-hidden rounded-2xl border-[1.5px] border-[#333] px-3 shadow-mode motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:gap-5 sm:px-5`}
                >
                    <img src={image} alt="" className={`h-24 w-full object-contain sm:h-32 ${align}`} />
                    <div className="py-4">
                        <h2 className="text-lg font-semibold leading-tight sm:text-xl">{title}</h2>
                        <p className="mt-1 text-sm opacity-80 sm:mt-2 sm:text-base">{description}</p>
                    </div>
                    <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
            ))}
        </nav>
    );
}
