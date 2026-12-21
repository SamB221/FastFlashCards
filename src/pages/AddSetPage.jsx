import SetChoices from '../components/SetChoices';
import SetCreationLayout from '../components/SetCreationLayout';

export default function AddSetPage() {
    return (
        <SetCreationLayout title="Add a set" backTo="/" backLabel="Your sets">
            <SetChoices />
        </SetCreationLayout>
    );
}
