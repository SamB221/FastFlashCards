import GuestNotice from '../components/GuestNotice';
import SetChoices from '../components/SetChoices';

export default function LandingPage() {
    return (
        <main className="mx-auto max-w-2xl px-4 pt-8 pb-28 text-center text-ink sm:pt-12">
            <h1>Welcome to Fast FlashCards!</h1>
            <p className="mt-1 mb-7">Let's create your first set.</p>
            <SetChoices />
            <GuestNotice />
        </main>
    );
}
