import CardLink from './CardLink';

const HomeCards = ({ sets }) => {
    return (
        <section className="px-4 pt-6 pb-44 sm:px-12">
            <div className="grid grid-cols-2 gap-5 min-[651px]:grid-cols-3 min-[901px]:grid-cols-4">
                {sets.map(({ id, name, length }, index) => (
                    <div
                        key={id}
                        className="homeCardEnter min-w-0"
                        style={{
                            animationDelay: `${Math.min(index, 10) * 70}ms`
                        }}
                    >
                        <CardLink to={'/set/' + encodeURIComponent(id)} title={name}>
                            Total cards: {length}
                        </CardLink>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HomeCards;
