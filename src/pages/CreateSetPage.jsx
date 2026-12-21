import Button from '../components/Button';
import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Download, Plus, Trash2, X } from 'lucide-react';
import SetCreationLayout from '../components/SetCreationLayout';
import CardBuilder from '../components/CardBuilder';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';

const CreateSetPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user, isLoading } = useAuth();

    const isEdit = Boolean(id);

    const [setName, setSetName] = useState("");
    const [cards, setCards] = useState([0, 1, 2, 3]);
    const [cardData, setCardData] = useState({});
    const [errorMessage, setErrorMessage] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [editLoaded, setEditLoaded] = useState(false);

    const lastId = useRef(3);
    const modalRef = useRef(null);
    const elementsAddedRef = useRef(false);

    function showError(message) {
        setErrorMessage(message);

        if (modalRef.current) {
            modalRef.current.showModal();
        }
    }

    // Load an existing set when editing.
    useEffect(() => {
        if (isLoading) return;

        if (!isEdit) {
            setSetName("");
            setCards([0, 1, 2, 3]);
            setCardData({});
            lastId.current = 3;
            setEditLoaded(true);
            return;
        }

        let cancelled = false;
        setEditLoaded(false);

        async function loadSet() {
            try {
                const data = await editSet.getSetData(id, user);

                if (cancelled) return;

                if (!data) {
                    navigate("/");
                    return;
                }

                setSetName(data.name);

                const cardIds = data.set.map(
                    (_, index) => index
                );

                setCards(cardIds);
                lastId.current = cardIds.length - 1;

                const initialCardData = data.set.reduce(
                    (acc, card, index) => {
                        acc[index] = {
                            term: card.Term,
                            definition: card.Definition,
                            mastery: card.Mastery ?? 0
                        };

                        return acc;
                    },
                    {}
                );

                setCardData(initialCardData);
                setEditLoaded(true);
            } catch (error) {
                console.error(error);

                if (!cancelled) {
                    showError("Unable to load this set.");
                }
            }
        }

        loadSet();

        return () => {
            cancelled = true;
        };
    }, [id, user, isLoading, isEdit, navigate]);

    useEffect(() => {
        if (elementsAddedRef.current) {
            document.getElementById(`term${lastId.current}`)?.focus();

            elementsAddedRef.current = false;
        }
    }, [cards]);

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (isLoading || isSaving || !editLoaded) return;

        const name = setName.trim();

        const set = cards.map(cardId => ({
            Term: cardData[cardId]?.term?.trim() || "",
            Definition: cardData[cardId]?.definition?.trim() || "",
            Mastery: cardData[cardId]?.mastery ?? 0
        })).filter(card => card.Term && card.Definition);

        if (!name) {
            showError("Enter a name for your set.");
            return;
        }

        if (set.length < 4) {
            showError("Complete at least 4 cards before saving.");
            return;
        }

        setIsSaving(true);

        try {
            if (isEdit) {
                await editSet.updateSet(id, name, set, user);
            } else {
                await editSet.createSet(name, set, user);
            }

            navigate("/");
        } catch (error) {
            console.error("Unable to save set:", error);
            showError("Unable to save your set. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!isEdit || isLoading || isSaving || !editLoaded) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete "${setName}"? This cannot be undone.`
        );

        if (!confirmed) return;

        setIsSaving(true);

        try {
            await editSet.deleteSet(id, user);
            navigate("/");
        } catch (error) {
            console.error("Unable to delete set:", error);
            showError("Unable to delete this set. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleExport = async () => {
        try {
            await editSet.exportSet(id, user);
        } catch (error) {
            console.error("Unable to export set:", error);
            showError("Unable to export this set.");
        }
    };

    const handleCardChange = (cardNumber, inputType, value) => {
        setCardData(prevData => ({
            ...prevData,
            [cardNumber]: {
                ...prevData[cardNumber],
                [inputType]: value
            }
        }));
    };

    const addCard = (event) => {
        event.preventDefault();

        elementsAddedRef.current = true;

        const newId = ++lastId.current;

        setCards(prevArray => [...prevArray, newId]);

        setCardData(prevData => ({
            ...prevData,
            [newId]: {
                term: '',
                definition: '',
                mastery: 0
            }
        }));
    };

    const removeCard = (cardId) => {
        setCards(prevCards =>
            prevCards.filter(id => id !== cardId)
        );

        setCardData(prevData => {
            const newData = { ...prevData };
            delete newData[cardId];
            return newData;
        });
    };

    const complete = cards.filter(cardId =>
        cardData[cardId]?.term?.trim() && cardData[cardId]?.definition?.trim()
    ).length;

    return (
        <SetCreationLayout
            wide
            title={isEdit ? "Edit set" : "Create a set"}
            backTo={isEdit ? `/set/${encodeURIComponent(id)}` : "/add"}
            backLabel={isEdit ? "Back to set" : "Add a set"}
        >
            <dialog
                ref={modalRef}
                aria-labelledby="error-title"
                aria-describedby="error-message"
                className="m-auto w-[min(92%,26rem)] rounded-2xl border border-[#333] bg-white p-6 text-[#262626] shadow-deck backdrop:bg-black/40 night:bg-neutral-900 night:text-neutral-100 night:shadow-deck-dark"
                onClick={event => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
            >
                <div className="flex items-center justify-between">
                    <h2 id="error-title" className="text-xl font-semibold">Set error</h2>
                    <button type="button" aria-label="Close" className="p-2" onClick={() => modalRef.current.close()}>
                        <X size={20} />
                    </button>
                </div>
                <p id="error-message" className="mt-2 text-base">{errorMessage}</p>
            </dialog>

            {editLoaded && !isLoading && (
                <>
                    <fieldset disabled={isSaving} className="min-w-0">
                        <div className="mb-10 flex items-center gap-4 rounded-2xl border-[1.5px] border-[#333] bg-butter p-5 text-[#262626] shadow-mode sm:px-7">
                            <img src="/manualIcon.svg" alt="" className="hidden size-28 sm:block" />
                            <label className="min-w-0 flex-1 text-xl font-semibold">
                                Set name
                                <input
                                    type="text"
                                    autoComplete="off"
                                    className="mt-2 block w-full rounded-xl border border-black/30 bg-white px-4 py-3 text-base font-normal"
                                    id="setName"
                                    value={setName}
                                    onChange={event => setSetName(event.target.value)}
                                    maxLength={100}
                                    placeholder="e.g. Spanish food vocabulary"
                                />
                            </label>
                        </div>

                        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                            <h2 className="text-xl font-semibold">Cards <span className="ml-1 text-base font-normal opacity-75">{cards.length}</span></h2>
                            {isEdit && (
                                <div className="flex gap-4 text-sm font-medium">
                                    <button type="button" className="flex items-center gap-1.5 py-2 hover:underline" onClick={handleExport}>
                                        <Download size={16} /> Export CSV
                                    </button>
                                    <button type="button" className="flex items-center gap-1.5 py-2 text-red-700 hover:underline night:text-red-300" onClick={handleDelete}>
                                        <Trash2 size={16} /> Delete set
                                    </button>
                                </div>
                            )}
                        </div>
                        <div className="grid gap-4">
                            {cards.map((cardId, index) => (
                                <CardBuilder
                                    key={cardId}
                                    id={cardId}
                                    num={index + 1}
                                    cardData={cardData[cardId]}
                                    onChange={handleCardChange}
                                    removeCard={removeCard}
                                />
                            ))}
                        </div>
                    </fieldset>

                    <div className="sticky bottom-0 mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-black/15 bg-[#fbfbfa] py-4 night:border-white/20 night:bg-[#181a19]">
                        <button
                            type="button"
                            className="flex items-center gap-1 rounded-xl border border-current px-3 py-3 font-medium hover:bg-card"
                            onClick={addCard}
                            disabled={isSaving}
                        >
                            <Plus size={18} /> Add card
                        </button>
                        <span className="order-last w-full text-center text-sm opacity-75 sm:order-none sm:w-auto">
                            {complete} complete
                        </span>
                        <Button variant="mint" size="action" onClick={handleSubmit} disabled={isSaving}>
                            {isSaving ? "Saving…" : isEdit ? "Save changes" : "Create set"}
                        </Button>
                    </div>
                </>
            )}
        </SetCreationLayout>
    );
};

export default CreateSetPage;
