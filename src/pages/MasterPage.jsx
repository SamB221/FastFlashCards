import { MAX_MASTERY } from '../functions/mastery';
import StudyLayout from '../components/StudyLayout';
import MasterySummary from '../components/MasterySummary';
import TermList from '../components/TermList';
import Button from '../components/Button';
import { Brain, RotateCcw } from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import FlashCard from '../components/FlashCard';
import confetti from 'canvas-confetti';
import useFlashCardController from '../hooks/useFlashCardController';

// Flip: 0, 1
// Multiple choice: 2, 3
// Typing: 4
// Mastered: 5

const MasterPage = () => {
    const { id } = useParams();
    const location = useLocation();

    const {
        started,
        start,
        set,
        setName,
        currentIndex,
        isFlipped,
        totalDone,
        interval,
        setWrong,
        allDone,
        roundComplete,
        restart,
        nextCard,
        flipCard,
        revealedCard,
        completed,
        continueRound,
        testRadio,
        handleTextForm,
        showFeedback,
        setShowFeedback,
        wait,
        isLoading,
        isSaving,
        error,
        saveError
    } = useFlashCardController(id, MAX_MASTERY);

    const currentCard = set[currentIndex];

    const displayName =
        setName || location.state?.setName || "";

    // Celebrate completed rounds.
    useEffect(() => {
        if (!started || isLoading || showFeedback.length > 0) return;

        if (allDone) {
            confetti({
                disableForReducedMotion: true
            });
        } else if (roundComplete) {
            confetti({ particleCount: 100, spread: 160, disableForReducedMotion: true });
        }
    }, [started, allDone, roundComplete, isLoading, showFeedback]);

    // Generate stable multiple-choice answers.
    const choices = useMemo(() => {
        if (!currentCard) return [];

        if (
            currentCard.Mastery < 2 ||
            currentCard.Mastery > 3
        ) {
            return [];
        }

        const field = currentCard.Mastery % 2 === 0
            ? "Term"
            : "Definition";

        const correctAnswer = currentCard[field];

        const incorrectAnswers = [
            ...new Set(
                set
                    .map(card => card[field])
                    .filter(answer => answer !== correctAnswer)
            )
        ];

        function shuffleArray(arr) {
            const shuffled = [...arr];

            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));

                [shuffled[i], shuffled[j]] = [
                    shuffled[j],
                    shuffled[i]
                ];
            }

            return shuffled;
        }

        return shuffleArray([
            correctAnswer,
            ...shuffleArray(incorrectAnswers).slice(0, 3)
        ]);
    }, [set, currentCard]);

    function nextTrue() {
        setShowFeedback("");
        nextCard();
    }

    function nextFalse() {
        setShowFeedback("");
        setWrong();
        nextCard();
    }

    function resetAndStart() {
        if (!window.confirm("Reset mastery for this set? Every card will return to 0/5. This cannot be undone.")) return;
        restart();
        start();
    }

    const hasProgress = set.some(card => card.Mastery > 0);
    const summary = allDone || roundComplete;
    const stage = allDone ? 'finished' : roundComplete ? 'summary' :
        showFeedback ? 'feedback' : currentCard?.Mastery < 2 ? 'flashcard' :
        currentCard?.Mastery < 4 ? 'multiple-choice' : 'typing';

    function renderContent() {
        if (error || !currentCard) {
            return <p role="alert">{error || "This set has no flashcards."}</p>;
        }

        if (summary) {
            return (
                <>
                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border-[1.5px] border-[#333] bg-butter p-6 text-[#262626] shadow-mode">
                        <h2 className="font-semibold">{allDone ? 'All cards mastered!' : 'Round complete!'}</h2>
                        <Button variant="mint" size="action" onClick={allDone ? resetAndStart : continueRound}>
                            {allDone ? 'Restart mastery' : 'Next round'}
                        </Button>
                    </div>
                    <div className="pt-4">
                        <MasterySummary cards={set} />
                        <TermList cards={set} />
                    </div>
                </>
            );
        }

        if (showFeedback) {
            return (
                <section className="mt-6 overflow-hidden rounded-2xl border border-[#333] bg-white shadow-deck night:bg-neutral-900 night:shadow-deck-dark">
                    <header className="flex items-center justify-between bg-lavender pl-5 text-[#262626]">
                        <h2 className="py-4 text-xl font-semibold">AI marked your answer correct</h2>
                        <img src="/mascot.svg" alt="" className="w-1/3 max-w-36 self-end" />
                    </header>
                    <div className="p-5 [overflow-wrap:anywhere]">
                        <h3 className="font-medium">Definition</h3>
                        <p className="mb-4 text-lg">{currentCard.Definition}</p>
                        <h3 className="font-medium">Your answer</h3>
                        <p className="mb-6 text-lg">{showFeedback}</p>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <button type="button" onClick={nextFalse} className="text-red-700 underline night:text-red-300">Mark as wrong</button>
                            <Button variant="mint" size="action" onClick={nextTrue}>Next card</Button>
                        </div>
                    </div>
                </section>
            );
        }

        if (currentCard.Mastery < 2) {
            const reversed = currentCard.Mastery === 1;
            const answerIsTerm = revealedCard?.Mastery === 1;
            return (
                <>
                    <FlashCard
                        mastery
                        frontLabel={reversed ? 'Definition' : 'Term'}
                        backLabel={answerIsTerm ? 'Term' : 'Definition'}
                        term={reversed ? currentCard.Definition : currentCard.Term}
                        definition={answerIsTerm ? revealedCard.Term : revealedCard?.Definition}
                        flip={isFlipped}
                        onFlip={flipCard}
                    />
                    <div className="mt-10 flex items-center justify-between gap-3">
                        <span className="text-sm opacity-75">
                            {completed ? 'Press → to continue' : 'Flip the card to continue'}
                        </span>
                        <Button variant="mint" size="action" className="shrink-0" disabled={!completed} onClick={event => {
                            event.currentTarget.blur();
                            nextCard();
                        }}>
                            Next card
                        </Button>
                    </div>
                </>
            );
        }

        const typing = currentCard.Mastery === 4;
        const termIsAnswer = currentCard.Mastery === 2;
        const correctAnswer = termIsAnswer ? currentCard.Term : currentCard.Definition;

        return (
            <>
                <section className="mt-6 rounded-2xl border-[1.5px] border-[#333] bg-butter p-6 text-center text-[#262626] shadow-mode">
                    <h2 className="text-base font-medium opacity-75">
                        {typing ? 'Type the definition' : termIsAnswer ? 'Choose the term' : 'Choose the definition'}
                    </h2>
                    <p className="mt-3 text-2xl font-medium [overflow-wrap:anywhere]">
                        {termIsAnswer ? currentCard.Definition : currentCard.Term}
                    </p>
                </section>
                {typing ? (
                    <form className="mt-8" autoComplete="off" onSubmit={handleTextForm}>
                        <label htmlFor="guess" className="font-medium">Your answer</label>
                        <input
                            id="guess"
                            name="guess"
                            placeholder="Enter a definition"
                            readOnly={wait}
                            className="mt-2 w-full rounded-xl border border-[#c7cdc7] bg-white px-4 py-3 night:border-neutral-600 night:bg-neutral-800"
                        />
                        <p id="noShow" role="alert" className="mt-3 hidden text-base text-red-800 [overflow-wrap:anywhere] night:text-red-300">
                            Correct answer: {currentCard.Definition}<br />
                            Enter the correct answer to continue.
                        </p>
                        <Button variant="mint" size="action" type="submit" className="mt-4 w-full" disabled={wait}>
                            {wait ? 'Checking answer…' : 'Check answer'}
                        </Button>
                    </form>
                ) : (
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {choices.map((choice, index) => (
                            <button
                                key={choice}
                                id={`option${index}`}
                                type="button"
                                className="min-h-20 rounded-2xl border border-[#333] bg-white p-5 text-lg shadow-[0_5px_0_#b9bdb7] [overflow-wrap:anywhere] hover:bg-mint sm:min-h-32 night:border-neutral-500 night:bg-neutral-900 night:shadow-[0_5px_0_#414541] night:hover:bg-neutral-700"
                                onClick={event => testRadio(event, choice, index, correctAnswer)}
                            >
                                {choice}
                            </button>
                        ))}
                    </div>
                )}
            </>
        );
    }

    return (
        <StudyLayout
            name={displayName}
            mode="Mastery"
            progress={summary ? 1 : totalDone / (interval || 1)}
            status={started && !isLoading && currentCard && (
                <>
                    <span>{summary ? 'Round complete' : `Card ${totalDone + 1} of ${interval}`}</span>
                    <span>{summary ? `${set.length} cards` : `Mastery ${currentCard.Mastery}/${MAX_MASTERY}`}</span>
                </>
            )}
        >
            {saveError && <p role="alert" className="mt-4 text-base">{saveError}</p>}
            {!isLoading && (
                <div className="masterPageEnter" aria-busy={isSaving}>
                    {!started && currentCard && !error ? (
                        <section className="mt-6">
                            <div className="rounded-2xl border-[1.5px] border-[#333] bg-butter p-5 text-[#262626] shadow-mode sm:p-7">
                                <h2 className="flex items-center gap-3 text-xl font-semibold">
                                    <Brain aria-hidden="true" /> How mastery works
                                </h2>
                                <p className="mt-3 text-base leading-7">
                                    Each card has {MAX_MASTERY} levels. On the first two level, simply flip a card to familiarize yourself. 
                                    On the next level, choose the matching definition. Then, type the definition. A card is mastered at {MAX_MASTERY}/{MAX_MASTERY}.
                                </p>
                                <p className="mt-2 text-base leading-7">
                                    Your progress saves automatically.
                                </p>
                            </div>
                            <MasterySummary cards={set} />
                            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/15 pt-5 night:border-white/20">
                                {hasProgress && (
                                    <button
                                        type="button"
                                        className="flex items-center gap-2 py-2 hover:underline"
                                        onClick={resetAndStart}
                                    >
                                        <RotateCcw size={17} /> Reset and start over
                                    </button>
                                )}
                                <Button variant="mint" size="action" className="ml-auto" onClick={start}>
                                    {allDone ? "View results" : hasProgress ? "Continue mastery" : "Start mastery"}
                                </Button>
                            </div>
                        </section>
                    ) : (
                        <div className="masterStage" key={stage}>{renderContent()}</div>
                    )}
                </div>
            )}
        </StudyLayout>
    );
};

export default MasterPage;
