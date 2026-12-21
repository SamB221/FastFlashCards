import { Link } from 'react-router-dom';

const HomeCard = ({ setid, setname, totalcards }) => (
    <Link
        to={'/set/' + encodeURIComponent(setid)}
        className="shadow-[2px_2px_#cfd3da,4px_4px_#a9afb9] night:shadow-[2px_2px_#303030,4px_4px_#111] block h-full min-h-32 rounded-2xl bg-card p-4 text-ink transition-colors hover:bg-card-hover sm:p-6"
    >
        <h2 className="text-xl font-bold [overflow-wrap:anywhere] sm:text-2xl">{setname}</h2>
        <p className="mt-3 text-base opacity-80">Total cards: {totalcards}</p>
    </Link>
);

export default HomeCard;
