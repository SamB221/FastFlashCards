import Button from '../components/Button';
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Title from '../components/Title';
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
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: 'smooth'
            });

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
            showError("You must enter a set name to create a set");
            return;
        }

        if (set.length < 4) {
            showError("You need at least 4 complete cards to create a set");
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

    return (
        <>
            <dialog
                ref={modalRef}
                aria-labelledby="error-title"
                className="m-auto w-4/5 rounded-[2rem] bg-page text-ink shadow-xl backdrop:bg-black/40 motion-safe:open:animate-[animatetop_0.4s]"
                onClick={event => {
                    if (event.target === event.currentTarget) event.currentTarget.close();
                }}
            >
                <div className="bg-[#f00] px-8 py-4 text-white">
                    <button
                        type="button"
                        aria-label="Close"
                        className="float-right text-[28px] font-bold hover:text-black"
                        onClick={() => modalRef.current.close()}
                    >
                        &times;
                    </button>
                    <h1 id="error-title">Can't save set</h1>
                </div>
                <h2 className="p-8">{errorMessage}</h2>
            </dialog>

            <Title
                title={isEdit ? "Edit " + setName : "Create Set"}
                back="true"
            />

            {editLoaded && !isLoading ? (
                <>
                    <div className="px-20 pt-4 pb-[100px] text-ink max-sm:px-6">
                        <input
                            type="text"
                            autoComplete="off"
                            className="my-2 w-full border-b-4 border-ink px-2.5 py-1.5"
                            id="setName"
                            name="firstname"
                            value={setName}
                            onChange={event =>
                                setSetName(event.target.value)
                            }
                            maxLength={100}
                            placeholder="Set name..."
                        />

                        <label htmlFor="setName">
                            <p>
                                {isEdit
                                    ? "Edit set name"
                                    : "Enter the set name"}
                            </p>
                        </label>

                        <div id="cardBuilders">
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

                            <form
                                className="mt-8 flex flex-col justify-evenly rounded-[2rem] bg-card"
                                onClick={addCard}
                            >
                                <div className="m-8">
                                    <h1 className="text-center text-ink select-none">
                                        +
                                    </h1>
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="pointer-events-none fixed inset-x-5 bottom-5 z-10 flex items-center justify-between gap-3 max-[601px]:inset-x-2.5 max-[601px]:bottom-2.5 max-[601px]:gap-2">
                        <div className="flex items-center gap-2.5 max-[601px]:gap-1.5">
                            {isEdit && (
                                <>
                                    <Button
                                        size="toolbar" variant="danger"
                                        type="button"
                                        onClick={handleDelete}
                                        disabled={isSaving}
                                    >
                                        Delete Set
                                    </Button>

                                    <Button
                                        size="toolbar"
                                        type="button"
                                        onClick={handleExport}
                                        disabled={isSaving}
                                    >
                                        Export CSV
                                    </Button>
                                </>
                            )}
                        </div>

                        <Button
                            size="toolbar"
                            type="button"
                            onClick={handleSubmit}
                            disabled={isSaving}
                        >
                            {isSaving ? "Saving..." : isEdit ? "Save Changes" : "Done"}
                        </Button>
                    </div>
                </>
            ) : (
                <p className="text-center text-ink">Loading...</p>
            )}
        </>
    );
};

export default CreateSetPage;
