import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import Button from '../components/Button';
import SetCreationLayout from '../components/SetCreationLayout';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';

const fieldStyle = 'mt-2 w-full rounded-xl border border-[#c7cdc7] bg-[#fbfbfa] night:border-neutral-600 night:bg-neutral-800 px-4 py-3 text-base placeholder:text-ink/60';

const GeneratePage = () => {
    const { user, isLoading } = useAuth();

    const [status, setStatus] = useState("prompt");
    const [set, setSet] = useState([]);
    const [prompt, setPrompt] = useState("");
    const [setName, setSetName] = useState("");
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    const navigate = useNavigate();

    async function generate(prompt) {
        const res = await fetch(
            "/.netlify/functions/generateSet",
            {
                method: "POST",
                body: JSON.stringify(prompt),
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        if (!res.ok) {
            const errorBody = await res.text();

            console.error("API status:", res.status);
            console.error("API response:", errorBody);

            throw new Error("Unable to generate flashcards.");
        }

        const data = await res.json();

        if (!Array.isArray(data.set) || data.set.length === 0) {
            throw new Error("No flashcards were generated.");
        }

        return data.set.map(card => ({
            Term: card.Term,
            Definition: card.Definition,
            Mastery: 0
        }));
    }

    async function handleTextForm(event) {
        event.preventDefault();

        if (!prompt.trim() || status === "awaiting") return;

        setError("");
        setStatus("awaiting");

        try {
            const result = await generate(prompt.trim());

            setSet(result);
            setStatus("review");
        } catch (error) {
            console.error("Generation failed:", error);

            setStatus("prompt");
            setError(
                "Unable to generate flashcards. Please try again."
            );
        }
    }

    function goBack() {
        if (isSaving) return;
        setError("");
        if (status === "naming") {
            setStatus("review");
        } else {
            setSet([]);
            setStatus("prompt");
        }
    }

    async function nameSet(event) {
        event.preventDefault();

        if (isLoading || isSaving) return;

        const name = setName.trim();

        if (!name) {
            setError("Please enter a name for your set.");
            return;
        }

        setError("");
        setIsSaving(true);

        try {
            await editSet.createSet(name, set, user);

            navigate("/");
        } catch (error) {
            console.error("Unable to save set:", error);

            setError("Unable to save your set. Please try again.");
        } finally {
            setIsSaving(false);
        }
    }

    const generating = status === "awaiting";
    const reviewing = status === "review";
    const naming = status === "naming";
    const count = `${set.length} ${set.length === 1 ? "card" : "cards"}`;

    return (
        <SetCreationLayout
            title="Generate with AI"
            backTo="/add"
            backLabel={naming ? "Review cards" : reviewing ? "Edit prompt" : "Add a set"}
            onBack={reviewing || naming ? goBack : undefined}
        >
            <section className="overflow-hidden rounded-2xl border-[1.5px] border-[#333] bg-white shadow-deck night:border-neutral-500 night:bg-neutral-900 night:shadow-deck-dark">
                <header className="flex items-center justify-between gap-2 border-b border-black/15 bg-lavender night:border-white/20 pl-5 sm:pl-7 night:bg-[#35284a]">
                    <div className="py-5">
                        <h2 className="text-xl font-semibold">
                            {naming ? "Name your set" : reviewing ? `Review ${count}` : "What are you studying?"}
                        </h2>
                        <p className="mt-2 text-sm opacity-80 sm:text-base">
                            {naming && `Choose a title for your ${count} so you can find this set later.`}
                            {reviewing && "Check the answers for accuracy. You can edit individual cards after saving."}
                            {!naming && !reviewing && "Include a topic, difficulty level and how many cards you want."}
                        </p>
                    </div>
                    <img src="/mascot.svg" alt="" className="w-1/3 max-w-44 shrink-0 self-end" />
                </header>

                {reviewing ? (
                    <>
                        <dl
                            aria-label="Generated flashcards"
                            tabIndex={0}
                            className="max-h-[50dvh] divide-y divide-black/10 overflow-y-auto night:divide-white/15 focus-visible:-outline-offset-4"
                        >
                            {set.map(({ Term, Definition }, index) => (
                                <div key={index} className="grid gap-1 px-5 py-4 [overflow-wrap:anywhere] sm:grid-cols-[2fr_3fr] sm:gap-5 sm:px-7">
                                    <dt className="font-semibold">{Term}</dt>
                                    <dd>{Definition}</dd>
                                </div>
                            ))}
                        </dl>
                        <div className="flex items-center justify-between gap-3 border-t border-black/15 night:border-white/20 p-5 sm:px-7">
                            <button type="button" onClick={goBack} className="font-medium underline underline-offset-4">
                                Edit prompt
                            </button>
                            <Button variant="ai" size="action" onClick={() => setStatus("naming")}>
                                Name set
                            </Button>
                        </div>
                    </>
                ) : (
                    <form
                        key={naming ? "name" : "prompt"}
                        onSubmit={naming ? nameSet : handleTextForm}
                        className="p-5 sm:p-7"
                    >
                        {naming ? (
                            <>
                                <label htmlFor="setName" className="text-lg font-semibold">Set name</label>
                                <input
                                    className={fieldStyle}
                                    id="setName"
                                    name="setName"
                                    placeholder="e.g. Spanish food vocabulary"
                                    value={setName}
                                    onChange={event => setSetName(event.target.value)}
                                    maxLength={100}
                                    disabled={isSaving}
                                    required
                                />
                            </>
                        ) : (
                            <>
                                <label htmlFor="prompt" className="text-lg font-semibold">Your prompt</label>
                                <textarea
                                    className={fieldStyle}
                                    id="prompt"
                                    name="prompt"
                                    placeholder="Create 20 beginner Spanish flashcards about food, with English translations."
                                    value={prompt}
                                    onChange={event => setPrompt(event.target.value)}
                                    rows={4}
                                    disabled={generating}
                                    required
                                />
                            </>
                        )}

                        {error && (
                            <p role="alert" className="mt-3 text-base font-medium text-red-800 night:text-red-300">
                                {error}
                            </p>
                        )}

                        <Button
                            variant="ai"
                            size="action"
                            type="submit"
                            className="mt-5 flex w-full items-center justify-center gap-2"
                            disabled={naming ? isLoading || isSaving : generating || !prompt.trim()}
                        >
                            {(generating || isSaving) && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />}
                            <span aria-live="polite">
                                {naming
                                    ? (isSaving ? "Saving…" : "Save set")
                                    : (generating ? "Generating cards…" : "Generate cards")}
                            </span>
                        </Button>
                    </form>
                )}
            </section>
        </SetCreationLayout>
    );
};

export default GeneratePage;
