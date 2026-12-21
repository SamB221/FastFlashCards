import GuestNotice from '../components/GuestNotice';
import SetChoices from '../components/SetChoices';

export default function LandingPage() {
    return (
        <main className="mx-auto max-w-2xl pt-8 pb-28 sm:pt-12">
            <h1 className="text-2xl font-semibold sm:text-3xl">Welcome to Fast FlashCards!</h1>
            <p className="mt-2 mb-7 text-base opacity-75">Let's create your first set.</p>
            <SetChoices />
            <GuestNotice />
        </main>
    );
}
