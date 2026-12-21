import React, { useState } from 'react';
import editSet from '../functions/editSet';

const ImportSetsModal = ({ user, sets, onClose }) => {
    const [remainingSets, setRemainingSets] = useState(sets);

    const [selected, setSelected] = useState(
        () => new Set(sets.map(set => set.id))
    );

    const [isImporting, setIsImporting] = useState(false);
    const [error, setError] = useState("");

    const allSelected =
        remainingSets.length > 0 &&
        selected.size === remainingSets.length;

    function toggleSet(id) {
        setSelected(previous => {
            const updated = new Set(previous);

            if (updated.has(id)) {
                updated.delete(id);
            } else {
                updated.add(id);
            }

            return updated;
        });
    }

    function toggleAll() {
        if (allSelected) {
            setSelected(new Set());
        } else {
            setSelected(
                new Set(remainingSets.map(set => set.id))
            );
        }
    }

    async function handleImport() {
        if (isImporting || selected.size === 0) return;

        setIsImporting(true);
        setError("");

        try {
            const result = await editSet.migrateLocalSets(
                [...selected],
                user
            );

            if (result.failed.length === 0) {
                onClose();
                return;
            }

            // Remove successful imports from the popup.
            setRemainingSets(previous =>
                previous.filter(
                    set => !result.imported.includes(set.id)
                )
            );

            // Keep failed sets selected so they can be retried.
            setSelected(new Set(result.failed));

            setError(
                `${result.failed.length} ${
                    result.failed.length === 1 ? "set" : "sets"
                } could not be imported. Please try again.`
            );

        } catch (error) {
            console.error("Import failed:", error);

            setError(
                "Unable to import your sets. Please try again."
            );
        } finally {
            setIsImporting(false);
        }
    }

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/55 p-4 backdrop-blur-[3px]"
            onClick={event => {
                if (
                    event.target === event.currentTarget &&
                    !isImporting
                ) {
                    onClose();
                }
            }}
        >
            <div
                className="relative max-h-[90vh] w-full max-w-[460px] overflow-y-auto rounded-[1.25rem] bg-page p-8 text-ink shadow-xl max-sm:p-6"
                role="dialog"
                aria-modal="true"
                aria-labelledby="importModalTitle"
            >
                <button
                    className="absolute top-3 right-4 text-[28px] leading-none opacity-60 hover:opacity-100"
                    onClick={onClose}
                    disabled={isImporting}
                    aria-label="Close import dialog"
                    type="button"
                >
                    &times;
                </button>

                <h1 id="importModalTitle" className="mb-3 pr-6 text-2xl font-semibold max-sm:text-xl">
                    Bring your sets with you!
                </h1>

                <p className="mb-6 text-[0.95rem] opacity-80">
                    We found {remainingSets.length} flashcard {
                        remainingSets.length === 1 ? "set" : "sets"
                    } saved on this device. Would you like to
                    transfer them to your account?
                </p>

                <div className="mb-3 flex items-center justify-between text-sm">
                    <label className="flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox" className="size-[17px] shrink-0 cursor-pointer appearance-auto accent-brand"
                            checked={allSelected}
                            onChange={toggleAll}
                            disabled={isImporting}
                        />
                        Select all
                    </label>

                    <span className="opacity-65">
                        {selected.size} selected
                    </span>
                </div>

                <div className="flex max-h-[280px] flex-col gap-2 overflow-y-auto p-0.5 max-sm:max-h-[35vh]">
                    {remainingSets.map(set => (
                        <label
                            key={set.id}
                            className={`flex cursor-pointer items-center gap-3.5 rounded-xl border bg-card p-3.5 transition-colors hover:border-brand ${
                                selected.has(set.id)
                                    ? "border-brand"
                                    : "border-transparent"
                            }`}
                        >
                            <input
                                type="checkbox" className="size-[17px] shrink-0 cursor-pointer appearance-auto accent-brand"
                                checked={selected.has(set.id)}
                                onChange={() => toggleSet(set.id)}
                                disabled={isImporting}
                            />

                            <div className="flex min-w-0 flex-col gap-1 text-left">
                                <strong className="text-[0.95rem] font-medium [overflow-wrap:anywhere]">{set.name}</strong>

                                <span className="text-xs opacity-65">
                                    {set.length} {
                                        set.length === 1
                                            ? "card"
                                            : "cards"
                                    }
                                </span>
                            </div>
                        </label>
                    ))}
                </div>

                <p className="mt-4 text-[0.8rem] opacity-65">
                    Imported sets will be moved to your account.
                    Unselected sets will remain on this device.
                </p>

                {error && (
                    <p className="mt-4 text-sm text-[#e54848]" role="alert">
                        {error}
                    </p>
                )}

                <div className="mt-6 flex gap-3">
                    <button
                        type="button"
                        className="flex-1 rounded-xl px-2 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-45 border opacity-70 hover:opacity-100"
                        onClick={onClose}
                        disabled={isImporting}
                    >
                        Not now
                    </button>

                    <button
                        type="button"
                        className="flex-1 rounded-xl px-2 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-45 bg-brand text-white hover:opacity-85"
                        onClick={handleImport}
                        disabled={
                            isImporting || selected.size === 0
                        }
                    >
                        {isImporting
                            ? "Importing..."
                            : `Import ${selected.size} ${
                                selected.size === 1
                                    ? "set"
                                    : "sets"
                            }`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ImportSetsModal;
