export function TextForm({ onSubmit, children }) {
    return (
        <form
            className="mx-auto mt-[3%] w-3/4 rounded-2xl bg-card p-5 text-xl text-ink"
            autoComplete="off"
            name="textForm"
            onSubmit={onSubmit}
        >
            {children}
        </form>
    );
}

export function TextInput(props) {
    return (
        <input
            type="text"
            className="my-2 inline-block w-full rounded-2xl border border-[#ccc] px-5 py-3"
            {...props}
        />
    );
}
