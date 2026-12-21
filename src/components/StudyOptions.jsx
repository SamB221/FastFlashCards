import { ArrowUpRight, Brain, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';
import StackIcon from './StackIcon';

const modes = [
    { path: 'basic', title: 'Flashcards', hint: 'Review terms', Icon: StackIcon, color: 'bg-[#dcefe1]' },
    { path: 'master', title: 'Mastery', hint: 'Learn every card', Icon: Brain, color: 'bg-[#fff1c9]' },
    { path: 'match', title: 'Match', hint: 'Test your recall', Icon: LayoutGrid, color: 'bg-[#dce9fd]' },
];

export function StudyMenuLinks({ basePath }) {
    return modes.map(({ path, title, color }) => (
        <Link
            key={path}
            to={`${basePath}/${path}`}
            className={`${color} mt-1 text-[#262626] hover:brightness-95`}
        >
            {title}
        </Link>
    ));
}

export default function StudyOptions() {
    return (
        <nav aria-label="Study modes" className="mt-5 grid gap-4 text-[#262626] sm:grid-cols-3">
            {modes.map((mode) => (
                <Link
                    key={mode.path}
                    to={mode.path}
                    className={`${mode.color} grid grid-cols-[auto_1fr_auto] items-center gap-x-4 rounded-2xl border-[1.5px] border-[#333] p-4 shadow-[0_7px_0_#333] motion-safe:transition-transform hover:-translate-y-0.5 sm:grid-cols-2 sm:shadow-[0_14px_0_#333]`}
                >
                    <mode.Icon className="row-span-2 size-6 sm:row-span-1" />
                    <ArrowUpRight className="col-start-3 row-span-2 row-start-1 size-4 justify-self-end sm:col-start-2 sm:row-span-1" />
                    <h2 className="text-xl font-semibold sm:col-span-2 sm:mt-5">{mode.title}</h2>
                    <span className="col-start-2 opacity-80 sm:col-span-2 sm:mt-3">{mode.hint}</span>
                </Link>
            ))}
        </nav>
    );
}
