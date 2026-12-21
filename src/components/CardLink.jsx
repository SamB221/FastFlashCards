import { Link } from 'react-router-dom';

export default function CardLink({ to, title, children }) {
    return (
        <Link
            to={to}
            className="block h-full min-h-32 rounded-2xl bg-card p-4 text-ink shadow-stack transition-colors hover:bg-card-hover sm:p-6 night:shadow-stack-dark"
        >
            <h2 className="text-xl font-bold [overflow-wrap:anywhere] sm:text-2xl">{title}</h2>
            <p className="mt-3 text-base opacity-80">{children}</p>
        </Link>
    );
}
