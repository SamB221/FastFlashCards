import { TextForm, TextInput } from '../components/TextForm';
import Button from '../components/Button';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Title from '../components/Title';
import Spinner from '../components/BoltSpinner';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';

const GeneratePage = () => {
    const { user, isLoading } = useAuth();

    const [status, setStatus] = useState("");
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
            setStatus("complete");
        } catch (error) {
            console.error("Generation failed:", error);

            setStatus("");
            setError(
                "Unable to generate flashcards. Please try again."
            );
        }
    }

    function goBack() {
        setSet([]);
        setStatus("");
        setError("");
    }

    function approveSet() {
        setError("");
        setStatus("naming");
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

    if (status === "awaiting") {
        return (
            <>
                <Title title="Generate" back="true" />
                <Spinner />
            </>
        );
    }

    if (status === "naming") {
        return (
            <>
                <Title title="Generate" back="true" />

                <TextForm
                    onSubmit={nameSet}
                >
                    <label htmlFor="setName">
                        <p>
                            One more step! Let's give it a name
                        </p>
                    </label>

                    <TextInput
                        id="setName"
                        name="setName"
                        placeholder="Enter a name..."
                        value={setName}
                        onChange={event =>
                            setSetName(event.target.value)
                        }
                        maxLength={100}
                        disabled={isSaving}
                    />

                    {error && (
                        <p
                            role="alert"
                            style={{
                                color: "#e54848",
                                fontSize: "16px"
                            }}
                        >
                            {error}
                        </p>
                    )}

                    <Button variant="ai" size="submit" type="submit" disabled={isLoading || isSaving}>
                        {isSaving ? "Saving..." : "All done!"}
                    </Button>
                </TextForm>
            </>
        );
    }

    if (set.length > 0) {
        return (
            <>
                <Title title="Generate" back="true" />

                <h1 className="text-center text-ink">
                    How does this look?
                </h1>

                <p className="text-center text-ink">
                    You can edit individual terms after saving
                </p>

                <section className="py-4">
                    <div className="mx-auto w-full px-4">
                        <div className="grid grid-cols-2 p-4 gap-5 min-[651px]:grid-cols-3 min-[901px]:grid-cols-4">
                            {set.map((item, index) => (
                                <div
                                    key={index}
                                    className="rounded-2xl bg-card p-6 text-ink [overflow-wrap:anywhere] drop-shadow-[3px_3px_2px_var(--purplePrimary)] animateCard"
                                    style={{
                                        animationDelay: `${index * 0.04}s`
                                    }}
                                >
                                    <h2
                                        id="term"
                                        className="float-left font-bold"
                                    >
                                        {item.Term}
                                    </h2>

                                    <br />

                                    <p className="my-4">
                                        {item.Definition}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <div className="flex w-full justify-center gap-4 p-4">
                    <Button
                        variant="danger" className="w-60"
                        onClick={goBack}
                    >
                        No, go back
                    </Button>

                    <Button
                        variant="ai" className="w-60"
                        onClick={approveSet}
                    >
                        Looks good
                    </Button>
                </div>
            </>
        );
    }

    return (
        <>
            <Title title="Generate" back="true" />

            <TextForm
                onSubmit={handleTextForm}
            >
                <label htmlFor="prompt">
                    <p>
                        Describe the set you would like me to create
                    </p>
                </label>

                <TextInput
                    id="prompt"
                    name="prompt"
                    placeholder="Enter a prompt..."
                    value={prompt}
                    onChange={event =>
                        setPrompt(event.target.value)
                    }
                />

                {error && (
                    <p
                        role="alert"
                        style={{
                            color: "#e54848",
                            fontSize: "16px"
                        }}
                    >
                        {error}
                    </p>
                )}

                <Button variant="ai" size="submit" type="submit">Generate!</Button>

                <img
                    className="absolute right-0 bottom-0 origin-bottom-right scale-50 max-[1001px]:scale-45"
                    src="../../../mascot.svg"
                />
            </TextForm>
        </>
    );
};

export default GeneratePage;
