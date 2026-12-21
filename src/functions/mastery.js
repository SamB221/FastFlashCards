export const MAX_MASTERY = 5;

export function level(card) {
    return Math.min(MAX_MASTERY, Math.max(0, Math.floor(Number(card.Mastery) || 0)));
}

export function summarize(cards = []) {
    let mastered = 0;
    let learning = 0;
    for (const card of cards) {
        const score = level(card);
        if (score === MAX_MASTERY) mastered++;
        else if (score > 0) learning++;
    }
    const total = cards.length;
    return {
        total, mastered, learning,
        unstarted: total - mastered - learning,
        percent: total ? Math.round(mastered / total * 100) : 0,
    };
}
