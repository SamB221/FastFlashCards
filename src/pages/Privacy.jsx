import React from "react";
import Title from "../components/Title";

const PolicyHeading = ({ children }) => (
    <h2 className="mt-8 mb-4 border-t border-card-hover pt-6 text-[22px] font-medium max-sm:text-xl">{children}</h2>
);

const Paragraph = ({ children }) => (
    <p className="mb-4 text-base leading-[1.7]">{children}</p>
);

const PolicyList = ({ children }) => (
    <ul className="mb-4 list-disc space-y-1.5 pl-6">{children}</ul>
);

const Privacy = () => {
    return (
        <>
            <Title title="Privacy Policy" back="true" />

            <main className="mx-auto max-w-[850px] px-8 pt-8 pb-20 text-left font-rubik leading-[1.7] text-ink max-sm:px-6 max-sm:pt-6 max-sm:pb-12">
                <p className="mb-6 text-sm opacity-60">
                    Last updated: November 26, 2026
                </p>

                <Paragraph>
                    FastFlashcards is an independent educational website
                    that helps users create, generate, and study flashcards.
                    This policy explains what information we collect and
                    how we use it.
                </Paragraph>

                <PolicyHeading>Information We Collect</PolicyHeading>

                <Paragraph>
                    When you sign in with Google, FastFlashcards receives
                    basic account information, including your name, email
                    address, profile picture, and a unique account identifier.
                    This information is used to authenticate your account
                    and associate your saved flashcards with it.
                </Paragraph>

                <Paragraph>
                    We also store flashcard sets and associated study data
                    that you save to your account.
                </Paragraph>

                <Paragraph>
                    FastFlashcards does not access your Google Drive,
                    Gmail, contacts, or other unrelated Google account data.
                </Paragraph>

                <PolicyHeading>How We Use Your Information</PolicyHeading>

                <Paragraph>
                    We use your information to provide and maintain
                    FastFlashcards, including:
                </Paragraph>

                <PolicyList>
                    <li>Authenticating and managing your account.</li>
                    <li>Saving and retrieving your flashcard sets.</li>
                    <li>Remembering your website preferences.</li>
                    <li>Maintaining and improving website functionality.</li>
                </PolicyList>

                <Paragraph>
                    We do not sell your personal information or use your
                    Google account information for advertising.
                </Paragraph>

                <PolicyHeading>AI-Generated Flashcards</PolicyHeading>

                <Paragraph>
                    When you use the AI flashcard generation feature,
                    your submitted prompt is sent to OpenAI to generate
                    flashcard content.
                </Paragraph>

                <Paragraph>
                    Submitted prompts and generated content may be retained
                    or used by OpenAI to improve its models, depending on
                    applicable data-sharing settings.
                </Paragraph>

                <Paragraph>
                    Your Google account information is not intentionally
                    included in these requests. Please avoid submitting
                    sensitive, confidential, or personally identifiable
                    information through the AI generation feature.
                </Paragraph>

                <PolicyHeading>Third-Party Services</PolicyHeading>

                <Paragraph>
                    FastFlashcards relies on the following third-party
                    services to operate:
                </Paragraph>

                <PolicyList>
                    <li>
                        <strong>Google Firebase:</strong> Authentication
                        and database storage.
                    </li>
                    <li>
                        <strong>OpenAI:</strong> AI-powered flashcard
                        generation.
                    </li>
                    <li>
                        <strong>Netlify:</strong> Website hosting and
                        backend functionality.
                    </li>
                </PolicyList>

                <Paragraph>
                    These services process information necessary to provide
                    their respective functionality and are subject to
                    their own privacy policies.
                </Paragraph>

                <PolicyHeading>Browser Storage</PolicyHeading>

                <Paragraph>
                    FastFlashcards uses browser storage to remember
                    preferences, such as your selected website theme,
                    and to maintain your authentication session.
                </Paragraph>

                <PolicyHeading>Data Retention and Deletion</PolicyHeading>

                <Paragraph>
                    Account information and saved flashcards are retained
                    while your account remains active, unless deleted
                    earlier.
                </Paragraph>

                <Paragraph>
                    You may request access to or deletion of your account
                    and associated information by contacting us at the
                    email address below.
                </Paragraph>

                <PolicyHeading>Data Security</PolicyHeading>

                <Paragraph>
                    FastFlashcards uses authentication and access controls
                    intended to protect your account and stored information.
                    However, no method of electronic storage or transmission
                    can be guaranteed to be completely secure.
                </Paragraph>

                <PolicyHeading>Changes to This Policy</PolicyHeading>

                <Paragraph>
                    This privacy policy may be updated as FastFlashcards
                    evolves. Changes will be reflected on this page,
                    along with the updated revision date.
                </Paragraph>
            </main>
        </>
    );
};

export default Privacy;
