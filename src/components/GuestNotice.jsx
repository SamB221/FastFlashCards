import { useAuth } from "../AuthContext";
import { Info } from "lucide-react";

export default function GuestNotice() {
    const { user, isLoading, login } = useAuth();

    if (user || isLoading) return null;

    return (
        <div className="fixed inset-x-0 bottom-0 z-10 flex items-center justify-center gap-2 bg-page px-5 py-3 text-center text-[0.8rem] text-ink max-sm:items-start max-sm:text-xs">
            <Info className="shrink-0 opacity-70" size={16} />

            <span>
                Your sets are saved on this device only.
                Clearing your browser data may erase them.{" "}
                <button
                    type="button" className="font-medium text-brand hover:underline"
                    onClick={() => login().catch(console.error)}
                >
                    Sign in to keep your sets safe.
                </button>
            </span>
        </div>
    );
}
