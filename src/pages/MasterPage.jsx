import { MAX_MASTERY } from '../functions/mastery';
import { TextForm, TextInput } from '../components/TextForm';
import Button from '../components/Button';
import React, { useEffect, useMemo } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import FlashCard from '../components/FlashCard';
import Title from '../components/Title';
import SetCards from '../components/SetCards';
import Spinner from '../components/BoltSpinner';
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
        triggerConfetti,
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
        if (isLoading || showFeedback.length > 0) return;

        if (allDone) {
            confetti({
                disableForReducedMotion: true
            });
        } else if (roundComplete) {
            triggerConfetti();
        }
    }, [allDone, roundComplete, isLoading, showFeedback]);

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
    }, [set, currentIndex, currentCard]);

    function nextTrue() {
        setShowFeedback("");
        nextCard();
    }

    function nextFalse() {
        setShowFeedback("");
        setWrong();
        nextCard();
    }

    // Consistent progress indicator across mastery stages.
    function renderProgress() {
        return (
            <div className="flex w-full items-center justify-center gap-4 text-ink">
                <p id="cardnumber" className="text-center text-ink">
                    {totalDone + 1} out of {interval}
                </p>
            </div>
        );
    }

    // Render a multiple-choice button.
    function renderChoice(choice, index, correctAnswer) {
        return (
            <button
                key={index}
                id={`option${index}`}
                className="flex h-72 w-2/5 items-center justify-center border-2 bg-card text-ink hover:bg-card-hover"
                type="button"
                onClick={event => {
                    testRadio(
                        event,
                        choice,
                        index,
                        correctAnswer
                    );

                    event.currentTarget.blur();
                }}
            >
                <h1 className="max-h-full overflow-auto p-3 text-center text-2xl [overflow-wrap:anywhere]">{choice}</h1>
            </button>
        );
    }

    // Render completion and round summary screens.
    function renderSummary(finished) {
        return (
            <>
                <h1 className="text-center text-ink">
                    {finished
                        ? "Great job, you're all done!"
                        : "Great job, press any button to continue"}
                </h1>

                {saveError && (
                    <p className="text-center text-ink" role="alert">
                        {saveError}
                    </p>
                )}

                {!isSaving && (
                    <div className="masterSummaryCards">
                        <SetCards setname={id} cards={set} animate={true} />
                    </div>
                )}

                {finished && (
                    <Button
                        className="fixed right-12 h-16 px-8 max-sm:right-4 max-sm:px-5 bottom-12"
                        aria-label="Restart"
                        type="button"
                        onClick={restart}
                    >
                        Click to restart!
                    </Button>
                )}
            </>
        );
    }

    // Render the appropriate mastery stage.
    function renderContent() {
        if (error) {
            return (
                <p className="text-center text-ink" role="alert">
                    {error}
                </p>
            );
        }

        if (set.length === 0) {
            return (
                <p className="text-center text-ink">
                    This set has no flashcards.
                </p>
            );
        }

        if (allDone) {
            return renderSummary(true);
        }

        // AI answer feedback.
        if (showFeedback.length > 0 && currentCard) {
            return (
                <div className="mx-auto mt-12 w-4/5 rounded-[2rem] bg-card min-[1001px]:relative">
                    <h1 className="text-center text-ink p-4">
                        Your answer was marked as correct by AI
                    </h1>

                    <p className="text-center text-ink">
                        {"The exact answer was: " +
                            currentCard.Definition}
                    </p>

                    <p className="text-center text-ink">
                        {"You answered: " + showFeedback}
                    </p>

                    <div className="mx-auto flex w-full max-w-[30rem] flex-col gap-4 p-20 max-sm:p-6">
                        <Button
                            variant="danger"
                            aria-label="Mark as wrong"
                            type="button"
                            onClick={nextFalse}
                        >
                            No, I was wrong...
                        </Button>

                        <Button
                            aria-label="Continue"
                            type="button"
                            onClick={nextTrue}
                        >
                            Great! Next card
                        </Button>
                    </div>

                    <img
                        className="absolute right-0 bottom-0 origin-bottom-right scale-50 max-[1001px]:scale-45"
                        src="../../../mascot.svg"
                        alt=""
                    />
                </div>
            );
        }

        if (roundComplete) {
            return renderSummary(false);
        }

        if (!currentCard) {
            return (
                <p className="text-center text-ink">
                    Unable to retrieve the current card.
                </p>
            );
        }

        // Levels 0 and 1: flipping flashcards.
        if (currentCard.Mastery < 2) {
            const reversed = currentCard.Mastery === 1;

            return (
                <>
                    {renderProgress()}

                    <FlashCard
                        term={
                            reversed
                                ? currentCard.Definition
                                : currentCard.Term
                        }
                        definition={
                            reversed
                                ? currentCard.Term
                                : currentCard.Definition
                        }
                        flip={isFlipped}
                    />
                </>
            );
        }

        // Levels 2 and 3: multiple choice.
        if (currentCard.Mastery <= 3) {
            const termIsAnswer =
                currentCard.Mastery % 2 === 0;

            const correctAnswer = termIsAnswer
                ? currentCard.Term
                : currentCard.Definition;

            return (
                <>
                    {renderProgress()}

                    <h1 className="text-center text-ink">
                        {termIsAnswer
                            ? currentCard.Definition
                            : currentCard.Term}
                    </h1>

                    <form
                        onSubmit={event =>
                            event.preventDefault()
                        }
                    >
                        <div className="flex justify-center">
                            {choices.slice(0, 2).map(
                                (choice, index) =>
                                    renderChoice(
                                        choice,
                                        index,
                                        correctAnswer
                                    )
                            )}
                        </div>

                        <div className="flex justify-center">
                            {choices.slice(2, 4).map(
                                (choice, index) =>
                                    renderChoice(
                                        choice,
                                        index + 2,
                                        correctAnswer
                                    )
                            )}
                        </div>
                    </form>
                </>
            );
        }

        // Level 4: typed answers with AI validation.
        return (
            <>
                {wait && <Spinner />}

                {renderProgress()}

                <h1 className="text-center text-ink">
                    {currentCard.Term}
                </h1>

                <TextForm
                    onSubmit={event => {
                        event.preventDefault();

                        if (!wait) {
                            handleTextForm(event);
                        }
                    }}
                >
                    <label htmlFor="guess">
                        <p>Enter the definition</p>
                    </label>

                    <TextInput
                        id="guess"
                        name="firstname"
                        placeholder="Definition..."
                    />

                    <Button size="submit" type="submit" disabled={wait}>Submit</Button>

                    <p id="noShow" className="hidden">
                        {"The correct answer is: " +
                            currentCard.Definition}
                        <br />
                        Enter the correct answer to continue
                    </p>
                </TextForm>
            </>
        );
    }

    return (
        <>
            {/* Keep the title mounted across all mastery stages. */}
            <Title title={displayName} back="true" />

            <div
                className="masterPageContent"
                aria-busy={isLoading}
            >
                {!isLoading && (
                    <div className="masterPageEnter" key={id}>
                        <div
                            key={
                                allDone ? "finished" :
                                roundComplete ? "summary" :
                                showFeedback.length > 0 ? "feedback" :
                                currentCard?.Mastery < 2 ? "flashcard" :
                                currentCard?.Mastery < 4 ? "multiple-choice" :
                                    "typing"
                            }
                            className="masterStage"
                        >
                            {renderContent()}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default MasterPage;
