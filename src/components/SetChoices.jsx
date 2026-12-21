import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const choices = [
    {
        to: '/upload',
        image: '/uploadIcon.svg',
        title: 'Upload from CSV',
        description: 'Import an existing file.',
    },
    {
        to: '/create',
        image: '/manualIcon.svg',
        title: 'Create manually',
        description: 'Type your own cards.',
    },
    {
        to: '/generate',
        image: '/mascot.svg',
        title: 'Generate with AI',
        description: 'Start with a topic.',
        featured: true,
    },
];

export default function SetChoices() {
    return (
        <nav
            aria-label="Ways to add a set"
            className="mx-auto w-full max-w-2xl divide-y-2 divide-black overflow-hidden rounded-2xl border-[3px] border-black text-left text-ink shadow-[0_4px_0_black]"
        >
            {choices.map(({ to, image, title, description, featured }) => (
                <Link
                    key={to}
                    to={to}
                    className={`group grid grid-cols-[26%_1fr_auto] items-center gap-2 px-3 transition-colors focus-visible:-outline-offset-4 focus-visible:outline-current sm:gap-6 sm:px-6 ${
                        featured
                            ? 'bg-[#eee5ff] hover:bg-[#e2d2ff] night:bg-[#35284a] night:hover:bg-[#493660]'
                            : 'bg-[#def9ed] hover:bg-[#c4f3df] night:bg-[#18382e] night:hover:bg-[#215040]'
                    }`}
                >
                    <img
                        src={image}
                        alt=""
                        className={`h-28 w-full object-contain sm:h-36 ${featured ? 'self-end object-bottom' : ''}`}
                    />
                    <div className="py-4">
                        <h2 className="text-lg font-bold leading-tight sm:text-2xl">{title}</h2>
                        <p className="mt-1 text-sm opacity-75 sm:text-lg">{description}</p>
                    </div>
                    <ChevronRight
                        aria-hidden="true"
                        strokeWidth={3}
                        className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1 sm:size-7"
                    />
                </Link>
            ))}
        </nav>
    );
}
