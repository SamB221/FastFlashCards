import Button from '../components/Button';
import { useRef, useState } from 'react';
import { useNavigate } from "react-router-dom";
import SetCreationLayout from '../components/SetCreationLayout';
import { useAuth } from '../AuthContext';
import editSet from '../functions/editSet';

const UploadPage = () => {
    const fileInputRef = useRef(null);
    const navigate = useNavigate();
    const { user, isLoading } = useAuth();

    const [selectedFile, setSelectedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState("");

    function selectFile(file) {
        if (!file || isSaving) return;

        if (!/\.(csv|txt)$/i.test(file.name)) {
            setError("Please select a CSV or TXT file.");
            setSelectedFile(null);
            return;
        }

        setError("");
        setSelectedFile(file);
    }

    function handleDragOver(event) {
        event.preventDefault();

        if (!isSaving) {
            setIsDragging(true);
        }
    }

    function handleDragLeave(event) {
        event.preventDefault();

        if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsDragging(false);
        }
    }

    function handleDrop(event) {
        event.preventDefault();
        setIsDragging(false);

        if (!isSaving) {
            selectFile(event.dataTransfer.files[0]);
        }
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (isLoading || isSaving) return;

        if (!selectedFile) {
            setError("Please select a file first.");
            return;
        }

        await storeFile(selectedFile);
    }

    async function storeFile(inputFile) {
        setIsSaving(true);
        setError("");

        try {
            const contents = await inputFile.text();

            const input = contents
                .replace(/^\uFEFF/, "")
                .split(/\r?\n/)
                .filter(line => line.trim() !== "");

            const set = [];

            const fileName = inputFile.name
                .replace(/\.[^.]+$/, "")
                .trim();

            if (!fileName) {
                throw new Error("The file must have a valid name.");
            }

            for (let i = 0; i < input.length; i++) {
                const currentString = split(input[i]);

                if (currentString.length !== 2) {
                    throw new Error(
                        `Invalid CSV format on row ${i + 1}.`
                    );
                }

                const currentCard = {
                    Term: parseString(currentString[0]),
                    Definition: parseString(currentString[1]),
                    Mastery: 0
                };

                if (!currentCard.Term || !currentCard.Definition) {
                    throw new Error(
                        `Missing term or definition on row ${i + 1}.`
                    );
                }

                set.push(currentCard);
            }

            if (set.length === 0) {
                throw new Error("The selected file is empty.");
            }

            await editSet.createSet(fileName, set, user);

            navigate("/");
        } catch (error) {
            console.error("Upload failed:", error);

            setError(
                error.message || "Unable to save the flashcard set."
            );
        } finally {
            setIsSaving(false);
        }
    }

    function split(s) {
        const returnVal = [];
        let inQuotes = false;
        let startIndex = 0;

        for (let i = 0; i < s.length; i++) {
            if (s.charAt(i) === '"') {
                inQuotes = !inQuotes;
            }

            if (!inQuotes && s.charAt(i) === ',') {
                returnVal.push(s.substring(startIndex, i));
                startIndex = i + 1;
            }
        }

        if (inQuotes) {
            throw new Error("Unclosed quotation mark in CSV.");
        }

        returnVal.push(s.substring(startIndex));

        return returnVal;
    }

    function parseString(s) {
        s = s.trim();

        if (s.startsWith('"') && s.endsWith('"')) {
            return s.slice(1, -1).replace(/""/g, '"');
        }

        return s;
    }

    const prompt = isDragging ? "Drop your file here" : selectedFile?.name || "Choose a file";

    return (
        <SetCreationLayout title="Upload a CSV" backTo="/add" backLabel="Add a set">
            <form
                onSubmit={handleSubmit}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className="overflow-hidden rounded-2xl border-[1.5px] border-[#333] bg-white shadow-deck night:border-neutral-500 night:bg-neutral-900 night:shadow-deck-dark"
            >
                <div className="border-b border-black/15 night:border-white/20 p-5 sm:p-7">
                    <h2 className="text-xl font-semibold">File format</h2>
                    <p className="mt-2 text-base opacity-80">
                        Use one card per line, with the term first and no header row.
                        Put quotes around any field that contains a comma.
                    </p>
                    <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-[#f2f5f1] night:bg-neutral-800 p-4 text-sm [overflow-wrap:anywhere]">
                        {'Mercury,Closest planet to the Sun\nMars,"A cold, rocky planet"'}
                    </pre>
                    <p className="mt-3 text-sm opacity-80">The file name becomes your set title.</p>
                </div>

                <input
                    type="file"
                    accept=".csv,.txt"
                    ref={fileInputRef}
                    disabled={isSaving}
                    onChange={event => {
                        selectFile(event.target.files[0]);
                        event.target.value = "";
                    }}
                    hidden
                />

                <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => fileInputRef.current.click()}
                    data-dragging={isDragging}
                    className="flex w-full flex-col items-center bg-mint px-5 pt-1 pb-5 transition-colors hover:bg-[#c4f3df] focus-visible:-outline-offset-4 focus-visible:outline-current disabled:cursor-wait data-[dragging=true]:bg-[#adf0d1] night:bg-[#18382e] night:hover:bg-[#215040] night:data-[dragging=true]:bg-[#28684f]"
                >
                    <img src="/uploadIcon.svg" alt="" className="size-24 sm:size-32" />
                    <strong aria-live="polite" className="max-w-full text-xl font-semibold [overflow-wrap:anywhere]">
                        {prompt}
                    </strong>
                    <span className="mt-1 text-sm opacity-80 sm:text-base">
                        {selectedFile ? "Choose another file or drop one here to replace it." : "Or drag and drop a CSV or TXT file here."}
                    </span>
                </button>

                <div className="border-t border-black/15 p-5 sm:px-7 night:border-white/20">
                    {error && (
                        <p className="mb-3 text-base font-medium text-red-800 night:text-red-300" role="alert">
                            {error}
                        </p>
                    )}

                    <Button
                        type="submit"
                        variant="mint"
                        size="action"
                        className="w-full"
                        disabled={!selectedFile || isSaving || isLoading}
                    >
                        {isSaving ? "Uploading…" : "Upload"}
                    </Button>
                </div>
            </form>
        </SetCreationLayout>
    );
};

export default UploadPage;
