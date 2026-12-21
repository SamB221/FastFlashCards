import { useState } from 'react';
import { StudyMenuLinks } from './StudyOptions';
import { ArrowUpRight, Ellipsis } from 'lucide-react';
import { Link } from 'react-router-dom';
import StackIcon from './StackIcon';
import LibraryMenu from './LibraryMenu';

export default function CardLink({ id, name, length, percent, index }) {
    const [animate, setAnimate] = useState(true);
    const path = '/set/' + encodeURIComponent(id);

    return (
        <article
            onFocus={() => setAnimate(false)}
            style={{ animationDelay: `${120 + Math.min(index, 10) * 70}ms` }}
            className={`${animate ? 'homeCardEnter' : ''} relative flex min-w-0 flex-col rounded-2xl border-[1.5px] border-[#333] bg-white p-4 shadow-[0_14px_0_#b9bdb7] sm:p-5 night:border-neutral-500 night:bg-neutral-900 night:shadow-[0_14px_0_#414541]`}
        >
            <div className="mb-4 flex items-center justify-between">
                <div className="rounded-xl bg-[#ebf5eb] p-2.5 text-[#287853]">
                    <StackIcon className="size-5" />
                </div>
                <LibraryMenu label={`Actions for ${name}`} icon={<Ellipsis size={22} />}>
                    <Link to={path + '/edit'}>Edit set</Link>
                    <StudyMenuLinks basePath={path} />
                </LibraryMenu>
            </div>
            <h2 className="text-xl font-medium [overflow-wrap:anywhere]">
                <Link to={path} className="hover:underline after:absolute after:inset-0 after:rounded-2xl">{name}</Link>
            </h2>
            <span className="mt-1 mb-4 opacity-75">{length} {length === 1 ? 'card' : 'cards'}</span>
            <div className="mt-auto h-2 overflow-hidden rounded-full bg-[#e5eae3] night:bg-neutral-700">
                <div className="h-full rounded-full bg-[#3ca774]" style={{ width: percent + '%' }} />
            </div>
            <div className="mt-4 flex items-center justify-between">
                <span className="opacity-75">{percent}% mastered</span>
                <ArrowUpRight size={18} aria-hidden="true" />
            </div>
        </article>
    );
}
