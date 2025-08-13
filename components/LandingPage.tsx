import React from 'react';
import { Header } from './Header';

interface LandingPageProps {
    onStartApp: () => void;
}

const FeatureCard: React.FC<{ icon: JSX.Element; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-gray-900/50 p-6 rounded-xl border border-gray-800 transition-all duration-300 hover:border-emerald-500/50 hover:bg-gray-900 transform hover:-translate-y-1">
        <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-emerald-500 text-black mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-100 mb-2">{title}</h3>
        <p className="text-gray-400">{children}</p>
    </div>
);

const Step: React.FC<{ num: string; title: string; children: React.ReactNode }> = ({ num, title, children }) => (
    <div className="flex">
        <div className="flex flex-col items-center mr-6">
            <div>
                <div className="flex items-center justify-center w-12 h-12 border-2 border-emerald-500 rounded-full text-emerald-500 font-bold text-xl">
                    {num}
                </div>
            </div>
            <div className="w-px h-full bg-gray-700"></div>
        </div>
        <div className="pb-10 pt-1">
            <p className="mb-2 text-xl font-bold text-emerald-400">{title}</p>
            <p className="text-gray-400">{children}</p>
        </div>
    </div>
);


export const LandingPage: React.FC<LandingPageProps> = ({ onStartApp }) => {
    return (
        <div className="bg-[#0A0A0A] text-gray-200 overflow-x-hidden">
            <Header onStartApp={onStartApp} isAppView={false} />
            <main className="isolate">
                {/* Animated background blobs */}
                <div className="absolute inset-x-0 top-0 -z-10 transform-gpu overflow-hidden blur-3xl" aria-hidden="true" style={{clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)'}}>
                    <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#2dd4bf] to-[#34d399] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
                </div>

                {/* Section 1: Hero */}
                <section id="hero" className="mx-auto max-w-4xl px-6 lg:px-8 pt-32 pb-24 sm:pt-48 sm:pb-32 text-center">
                    <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl md:text-7xl">
                        Unleash Your Creativity. <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">Instantly.</span>
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-400 max-w-2xl mx-auto">
                        Transform spoken ideas into powerful transcriptions and AI-generated creative prompts in seconds. Go from voice note to viral script without missing a beat.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <button onClick={onStartApp} className="rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-black shadow-sm hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 transition-all duration-300 transform hover:scale-105">
                            Launch App &rarr;
                        </button>
                    </div>
                </section>

                {/* Section 2: Features */}
                <section id="features" className="mx-auto max-w-6xl px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20">
                    <div className="text-center mb-16">
                         <h2 className="text-base font-semibold leading-7 text-emerald-400">Features</h2>
                         <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">Why You'll Love It</p>
                         <p className="mt-6 text-lg leading-8 text-gray-400">Everything you need to supercharge your creative workflow.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard title="Instant Recording" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>}>
                            Capture your thoughts on the fly with a simple, one-tap recording interface. No fuss, just pure audio capture.
                        </FeatureCard>
                        <FeatureCard title="AI Transcription" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>}>
                            Leverage Google's Gemini AI for fast and highly accurate transcriptions. Turn your audio into editable text in seconds.
                        </FeatureCard>
                        <FeatureCard title="Creative Prompt Generation" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>}>
                            Don't just transcribe—inspire. Generate imaginative prompts from your text for stories, scripts, or marketing copy.
                        </FeatureCard>
                    </div>
                </section>

                {/* Section 3: How It Works */}
                <section id="workflow" className="mx-auto max-w-3xl px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20">
                     <div className="text-center mb-16">
                         <h2 className="text-base font-semibold leading-7 text-emerald-400">Workflow</h2>
                         <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">A Simple Three-Step Process</p>
                         <p className="mt-6 text-lg leading-8 text-gray-400">From voice to vision in just a few clicks.</p>
                    </div>
                    <div>
                        <Step num="1" title="Record Your Idea">
                            Hit the record button and speak your mind. Brainstorm sessions, quick notes, or full monologues—capture it all effortlessly.
                        </Step>
                        <Step num="2" title="Transcribe with AI">
                            With your recording saved, click 'Transcribe Audio'. Our Gemini-powered backend will convert your speech to text with impressive accuracy.
                        </Step>
                        <div className="flex"> {/* Final step doesn't need a line after it */}
                            <div className="flex flex-col items-center mr-6">
                                <div>
                                    <div className="flex items-center justify-center w-12 h-12 border-2 border-emerald-500 rounded-full text-emerald-500 font-bold text-xl">
                                        3
                                    </div>
                                </div>
                            </div>
                            <div className="pb-10 pt-1">
                                <p className="mb-2 text-xl font-bold text-emerald-400">Generate Creative Prompt</p>
                                <p className="text-gray-400">Click 'Generate Creative Prompt' to have AI analyze your text and craft a unique, inspiring prompt for your next project.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: Use Cases */}
                <section id="use-cases" className="mx-auto max-w-6xl px-6 lg:px-8 py-24 sm:py-32 scroll-mt-20">
                    <div className="text-center mb-16">
                         <h2 className="text-base font-semibold leading-7 text-emerald-400">Use Cases</h2>
                         <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">For Every Kind of Creator</p>
                         <p className="mt-6 text-lg leading-8 text-gray-400">No matter your field, our tool can spark your next big idea.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="p-8 bg-gray-900/50 rounded-xl border border-gray-800">
                            <h3 className="text-xl font-bold text-white mb-2">Content Creators</h3>
                            <p className="text-gray-400">Quickly draft video scripts, podcast outlines, or blog posts from spoken ideas. Never lose a fleeting thought again.</p>
                        </div>
                        <div className="p-8 bg-gray-900/50 rounded-xl border border-gray-800">
                            <h3 className="text-xl font-bold text-white mb-2">Marketers & Advertisers</h3>
                            <p className="text-gray-400">Brainstorm ad copy, social media campaigns, and promotional taglines. Generate creative angles from meeting notes.</p>
                        </div>
                         <div className="p-8 bg-gray-900/50 rounded-xl border border-gray-800">
                            <h3 className="text-xl font-bold text-white mb-2">Writers & Storytellers</h3>
                            <p className="text-gray-400">Overcome writer's block by dictating scenes or dialogue and letting our AI suggest inspiring story prompts.</p>
                        </div>
                    </div>
                </section>
                
                {/* Section 5: Technology */}
                <section id="technology" className="py-24 sm:py-32">
                    <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                        <h2 className="text-base font-semibold leading-7 text-emerald-400">Powered by Gemini</h2>
                        <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">Cutting-Edge AI</p>
                        <p className="mt-6 text-lg leading-8 text-gray-400">
                           We use Google's advanced Gemini model to provide state-of-the-art audio transcription and creative text generation. This ensures your results are not only fast but also contextually aware, nuanced, and incredibly accurate.
                        </p>
                        <div className="mt-8">
                           <svg className="h-12 w-auto text-white mx-auto" viewBox="0 0 106 28" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.68333 27.0399C3.13333 27.0399 1.83333 26.5499 0.783333 25.5699C-0.266667 24.5899 -0.116667 23.0699 1.28333 22.0699L10.3833 13.5L1.28333 4.92993C-0.116667 3.92993 -0.266667 2.40993 0.783333 1.42993C1.83333 0.449928 3.13333 -0.0300718 4.68333 0.00992824L18.4333 0.239928C19.2333 0.249928 19.95 0.549928 20.5833 1.13993C21.2167 1.72993 21.5 2.44993 21.5 3.29993V23.7099C21.5 24.5599 21.2167 25.2799 20.5833 25.8699C19.95 26.4599 19.2333 26.7599 18.4333 26.7699L4.68333 27.0399ZM6.16667 22.9599L17.5 22.7499V4.25993L6.16667 4.04993L14.75 13.5L6.16667 22.9599Z"/>
                                <path d="M26.2333 26.7999V3.29993C26.2333 2.44993 26.5167 1.72993 27.0833 1.13993C27.65 0.549928 28.3167 0.259928 29.0833 0.299928H37.5667C39.5167 0.299928 41.15 0.819928 42.4667 1.85993C43.7833 2.89993 44.45 4.25993 44.45 5.93993C44.45 7.15993 44.0333 8.24993 43.2 9.19993C42.3667 10.1499 41.2667 10.7999 39.9 11.1399L45.4333 25.6899C45.8833 26.6699 45.3667 27.0599 43.8833 26.8299L42.1167 26.5299C41.2167 26.3699 40.6167 25.9999 40.3167 25.4199L35.9 15.1599H30.2333V26.7999H26.2333ZM30.2333 11.8599H37.5667C38.5667 11.8599 39.3833 11.5399 40 10.8999C40.6167 10.2599 40.9333 9.45993 40.9333 8.49993C40.9333 7.53993 40.6167 6.74993 40 6.12993C39.3833 5.50993 38.5667 5.19993 37.5667 5.19993H30.2333V11.8599Z"/>
                                <path d="M60.1833 27.0399C58.6333 27.0399 57.3333 26.5499 56.2833 25.5699C55.2333 24.5899 55.3833 23.0699 57.7833 22.0699L63.2667 19.9599C64.0667 19.6599 64.4667 19.1199 64.4667 18.3399V7.61993C64.4667 6.76993 64.1833 6.04993 63.6167 5.45993C63.05 4.86993 62.3833 4.57993 61.6167 4.53993H51.2333V26.7999H47.2333V3.29993C47.2333 2.44993 47.5167 1.72993 48.0833 1.13993C48.65 0.549928 49.3167 0.259928 50.0833 0.299928H61.6167C63.5667 0.299928 65.2 0.819928 66.5167 1.85993C67.8333 2.89993 68.5 4.25993 68.5 5.93993V18.3399C68.5 20.0199 67.8333 21.3799 66.5167 22.4199C65.2 23.4599 63.5667 23.9799 61.6167 23.9799L58.5333 24.7899L60.1833 27.0399Z"/>
                                <path d="M73.2333 26.7999V0.599928H77.2333V26.7999H73.2333Z"/>
                                <path d="M82.2333 26.7999V3.29993C82.2333 2.44993 82.5167 1.72993 83.0833 1.13993C83.65 0.549928 84.3167 0.259928 85.0833 0.299928H93.5667C95.5167 0.299928 97.15 0.819928 98.4667 1.85993C99.7833 2.89993 100.45 4.25993 100.45 5.93993C100.45 7.15993 100.033 8.24993 99.2 9.19993C98.3667 10.1499 97.2667 10.7999 95.9 11.1399L101.433 25.6899C101.883 26.6699 101.367 27.0599 99.8833 26.8299L98.1167 26.5299C97.2167 26.3699 96.6167 25.9999 96.3167 25.4199L91.9 15.1599H86.2333V26.7999H82.2333ZM86.2333 11.8599H93.5667C94.5667 11.8599 95.3833 11.5399 96 10.8999C96.6167 10.2599 96.9333 9.45993 96.9333 8.49993C96.9333 7.53993 96.6167 6.74993 96 6.12993C95.3833 5.50993 94.5667 5.19993 93.5667 5.19993H86.2333V11.8599Z"/>
                            </svg>
                        </div>
                    </div>
                </section>

                {/* Section 6: Final CTA */}
                <section id="cta" className="relative py-24 sm:py-32">
                    <div className="absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 transform-gpu overflow-hidden blur-3xl" aria-hidden="true">
                        <div className="relative left-[calc(50%)] aspect-[1155/678] w-[72.1875rem] -translate-x-1/2 bg-gradient-to-tr from-[#10b981] to-[#84cc16] opacity-25"></div>
                    </div>
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to Start Creating?</h2>
                        <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-300">
                           Stop typing, start creating. Your next great idea is just a conversation away.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <button onClick={onStartApp} className="rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-black shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 transition-all duration-300 transform hover:scale-105">
                                Get Started for Free
                            </button>
                        </div>
                    </div>
                </section>

            </main>
            {/* Section 7: Footer */}
            <footer className="mx-auto max-w-7xl overflow-hidden px-6 pb-8 lg:px-8">
                    <p className="mt-10 text-center text-xs leading-5 text-gray-500">
                    &copy; {new Date().getFullYear()} AI Audio Hub. All rights reserved.
                </p>
            </footer>
        </div>
    );
};