import { level } from './mastery.js';

export function visibleTerms(cards, query, sort) {
    const text = query.trim().toLowerCase();
    const results = cards.filter(card =>
        [card.Term, card.Definition].some(value => String(value).toLowerCase().includes(text))
    );
    if (sort === 'alpha') results.sort((a, b) => a.Term.localeCompare(b.Term));
    if (sort === 'low') results.sort((a, b) => level(a) - level(b));
    if (sort === 'high') results.sort((a, b) => level(b) - level(a));
    return results;
}
