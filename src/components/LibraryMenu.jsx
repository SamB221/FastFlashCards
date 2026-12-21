import { useRef, useState } from 'react';

export default function LibraryMenu({ label, icon, children }) {
    const [open, setOpen] = useState(false);
    const trigger = useRef(null);

    return (
        <div
            className="relative z-10 focus-within:z-30"
            onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
            }}
            onKeyDown={event => {
                if (event.key === 'Escape') {
                    setOpen(false);
                    trigger.current.focus();
                }
            }}
        >
            <button
                ref={trigger}
                aria-label={label}
                aria-expanded={open}
                className="grid size-10 place-items-center rounded-full hover:bg-black/5 night:hover:bg-white/10"
                onClick={() => setOpen(!open)}
            >
                {icon}
            </button>
            {open && (
                <div
                    className="absolute right-0 top-full z-20 min-w-40 rounded-xl border border-black/15 bg-white p-1 text-left text-base text-[#262626] shadow-lg night:text-neutral-100 night:border-white/20 night:bg-neutral-800 [&_a]:block [&_button]:w-full [&_button]:text-left [&_a]:rounded-lg [&_button]:rounded-lg [&_a]:p-3 [&_button]:p-3 [&_a:hover]:underline [&_button:hover]:bg-card"
                    onClick={() => setOpen(false)}
                >
                    {children}
                </div>
            )}
        </div>
    );
}
