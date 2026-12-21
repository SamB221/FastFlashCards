import CardLink from './CardLink';

export default function HomeCards({ sets }) {
    return (
        <section aria-label="Flashcard sets" className="grid gap-x-4 gap-y-8 sm:grid-cols-2">
            {sets.map((set, index) => (
                <CardLink key={set.id} {...set} index={index} />
            ))}
        </section>
    );
}
