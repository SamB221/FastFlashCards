import Button from '../components/Button';
import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import StudyLayout from '../components/StudyLayout';
import { Timer } from 'lucide-react';
import MatchCard from '../components/MatchCard';
import confetti from 'canvas-confetti';
import { useAuth } from "../AuthContext";
import editSet from '../functions/editSet';

function buildBoard(cards) {
    const initialNum = window.innerWidth <= 650 ? 8 : 16;

    // Each term and definition shares a unique pair ID.
    const shuffled = randomize(
        cards.map((card, index) => ({
            ...card,
            pairId: index
        }))
    );

    const termsAndDefs = [];

    while (shuffled.length > 0) {
        let currentBatch = [];

        for (
            let i = 0;
            i < initialNum / 2 && shuffled.length > 0;
            i++
        ) {
            const current = shuffled.pop();

            currentBatch.push({
                content: current.Term,
                isTerm: true,
                pairId: current.pairId
            });

            currentBatch.push({
                content: current.Definition,
                isTerm: false,
                pairId: current.pairId
            });
        }

        currentBatch = randomize(currentBatch);
        termsAndDefs.push(...currentBatch);
    }

    return [termsAndDefs.slice(0, initialNum), termsAndDefs.slice(initialNum)];
}

function randomize(arr) {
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

const MatchPage = () => {
    const { user, isLoading } = useAuth();
    const { id } = useParams();

    const [setName, setSetName] = useState("");
    const [counter, setCounter] = useState(0);
    const [set, setOriginalSet] = useState([]);

    const [remainingCards, setRemainingCards] = useState([]);
    const [currentCards, setCurrentCards] = useState([]);

    const [selectedCard, setSelectedCard] = useState(null);
    const [finishedScreen, setFinishedScreen] = useState(false);
    const [progressBar, setProgressBar] = useState(0);

    const [isFetching, setIsFetching] = useState(true);
    const [error, setError] = useState("");

    const timerRef = useRef(null);
    const recordSavedRef = useRef(false);

    // Retrieve the set and its display name.
    useEffect(() => {
        if (isLoading) return;

        let cancelled = false;

        setIsFetching(true);
        setError("");
        setOriginalSet([]);
        setCurrentCards([]);
        setRemainingCards([]);
        setSelectedCard(null);
        setFinishedScreen(false);
        setCounter(0);
        setProgressBar(0);
        recordSavedRef.current = false;

        async function fetchSet() {
            try {
                const data = await editSet.getSetData(id, user);

                if (cancelled) return;

                if (!data || !Array.isArray(data.set)) {
                    setError("Unable to find this flashcard set.");
                    return;
                }

                setOriginalSet(data.set);
                const [board, remaining] = buildBoard(data.set);
                setCurrentCards(board);
                setRemainingCards(remaining);
                setSetName(data.name);
            } catch (error) {
                console.error("Unable to load set:", error);

                if (!cancelled) {
                    setError("Unable to load this flashcard set.");
                }
            } finally {
                if (!cancelled) {
                    setIsFetching(false);
                }
            }
        }

        fetchSet();

        return () => {
            cancelled = true;
        };
    }, [id, user, isLoading]);

    // Start the timer only once the cards are ready.
    useEffect(() => {
        if (
            finishedScreen ||
            isLoading ||
            isFetching ||
            set.length === 0 ||
            currentCards.length === 0
        ) {
            return;
        }

        timerRef.current = setInterval(() => {
            setCounter(prevCounter => prevCounter + 0.1);
        }, 100);

        return () => {
            clearInterval(timerRef.current);
            timerRef.current = null;
        };
    }, [
        finishedScreen,
        isLoading,
        isFetching,
        set.length,
        currentCards.length
    ]);

    // Save the record once after completing the game.
    useEffect(() => {
        if (
            finishedScreen &&
            !isLoading &&
            !isFetching &&
            !recordSavedRef.current
        ) {
            recordSavedRef.current = true;

            editSet.setRecord(
                id,
                user,
                Number(counter.toFixed(1))
            ).catch(error => {
                console.error("Unable to save record:", error);
            });
        }
    }, [finishedScreen, id, user, counter, isLoading, isFetching]);

    function onClick(index) {
        const card = currentCards[index];

        // Ignore empty card positions.
        if (!card || finishedScreen) return;

        if (selectedCard === null) {
            setSelectedCard(index);
        } else if (selectedCard === index) {
            // Clicking the same card deselects it.
            setSelectedCard(null);
        } else if (match(card, currentCards[selectedCard])) {
            remove(index, selectedCard);
            setSelectedCard(null);
        } else {
            flashRed(index);
            flashRed(selectedCard);
            setSelectedCard(null);
        }
    }

    function match(card1, card2) {
        if (!card1 || !card2) return false;

        // A term must be matched with a definition.
        if (card1.isTerm === card2.isTerm) return false;

        // Also accept equivalent answers when duplicate
        // terms or definitions exist.
        const termCard = card1.isTerm ? card1 : card2;
        const definitionCard = card1.isTerm ? card2 : card1;

        return (
            termCard.pairId === definitionCard.pairId ||
            set[termCard.pairId].Definition === definitionCard.content &&
            set[definitionCard.pairId].Term === termCard.content
        );
    }

    function remove(index1, index2) {
        const updatedCards = [...currentCards];

        updatedCards[index1] = null;
        updatedCards[index2] = null;

        setCurrentCards(updatedCards);

        const activeCards = updatedCards.filter(
            card => card !== null
        ).length;

        setProgressBar(
            1 - (remainingCards.length + activeCards) /
            (set.length * 2)
        );

        if (activeCards === 0) {
            const nextBatchSize = Math.min(
                currentCards.length,
                remainingCards.length
            );

            if (nextBatchSize === 0) {
                clearInterval(timerRef.current);
                timerRef.current = null;

                setFinishedScreen(true);
                triggerConfetti();
            } else {
                setCurrentCards(
                    remainingCards.slice(0, nextBatchSize)
                );

                setRemainingCards(prevDeck =>
                    prevDeck.slice(nextBatchSize)
                );
            }
        }
    }

    function flashRed(id) {
        const element = document.getElementById(id);

        if (!element) return;

        const originalColor = element.style.backgroundColor;

        element.style.transition = "none";
        element.style.backgroundColor = "rgba(255, 0, 0, 0.3)";

        void element.offsetWidth;

        element.style.transition = "background-color 0.5s ease";

        setTimeout(() => {
            element.style.backgroundColor = originalColor;
        }, 200);
    }

    function triggerConfetti() {
        confetti({
            particleCount: 100,
            spread: 160,
            origin: { x: 0.5, y: 0.5 },
            zIndex: 50,
            disableForReducedMotion: true
        });
    }

    function reset() {
        clearInterval(timerRef.current);
        timerRef.current = null;

        recordSavedRef.current = false;

        setCounter(0);
        setFinishedScreen(false);
        setProgressBar(0);
        setSelectedCard(null);

        // Reuse the loaded set rather than fetching it again.
        const [board, remaining] = buildBoard(set);
        setCurrentCards(board);
        setRemainingCards(remaining);
    }

    if (isLoading || isFetching) return null;

    const matched = Math.round(progressBar * set.length);
    return (
        <StudyLayout
            name={setName || "Match"}
            mode="Match"
            progress={progressBar}
            status={!error && set.length > 0 && (
                <>
                    <span aria-live="polite">{matched} of {set.length} pairs matched</span>
                    <span className="flex items-center gap-2 font-medium tabular-nums">
                        <Timer size={18} /> {counter.toFixed(1)}s
                    </span>
                </>
            )}
        >
            {error || !set.length ? (
                <p role="alert" className="mt-6">{error || "This set has no flashcards."}</p>
            ) : finishedScreen ? (
                <section className="masterStage mx-auto mt-8 max-w-xl rounded-2xl border-[1.5px] border-[#333] bg-[#dce9fd] p-8 text-center text-[#262626] shadow-mode">
                    <h2 className="text-2xl font-semibold">All pairs matched!</h2>
                    <p className="mt-2 mb-6 text-lg">You finished in {counter.toFixed(1)} seconds.</p>
                    <Button variant="mint" size="action" onClick={reset}>Play again</Button>
                </section>
            ) : (
                <section aria-label="Match terms with definitions" className="mt-5 grid auto-rows-[clamp(76px,calc((100dvh-355px)/4),132px)] grid-cols-4 gap-x-3 gap-y-4 max-[651px]:grid-cols-2 max-[651px]:gap-x-2">
                    {currentCards.map((card, index) => (
                        <MatchCard
                            key={card ? `${card.pairId}-${card.isTerm}` : `empty-${index}`}
                            id={index}
                            content={card?.content}
                            isTerm={card?.isTerm}
                            isSelected={selectedCard === index}
                            onClick={() => onClick(index)}
                        />
                    ))}
                </section>
            )}
        </StudyLayout>
    );
};

export default MatchPage;
