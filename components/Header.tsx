import React from 'react';

interface HeaderProps {
    onStartApp?: () => void;
    onGoHome?: () => void;
    isAppView: boolean;
}

const NavLink: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="text-sm font-semibold leading-6 text-gray-300 hover:text-emerald-400 transition-colors duration-200">
        {children}
    </a>
);

const HomeIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
);


export const Header: React.FC<HeaderProps> = ({ onStartApp, onGoHome, isAppView }) => {
    return (
        <header className="fixed inset-x-0 top-0 z-50 bg-gray-900/50 backdrop-blur-md border-b border-gray-800/80">
            <nav className="flex items-center justify-between p-4 lg:px-8 max-w-7xl mx-auto" aria-label="Global">
                <div className="flex lg:flex-1">
                    <a href="#" className="-m-1.5 p-1.5 flex items-center gap-2 text-white font-bold text-lg hover:opacity-80 transition-opacity">
                         <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">AI Audio Hub</span>
                    </a>
                </div>
                {!isAppView && (
                    <div className="hidden lg:flex lg:gap-x-12">
                        <NavLink href="#features">Features</NavLink>
                        <NavLink href="#workflow">Workflow</NavLink>
                        <NavLink href="#use-cases">Use Cases</NavLink>
                    </div>
                )}
                <div className="flex flex-1 justify-end">
                    {isAppView ? (
                         <button onClick={onGoHome} className="p-2 text-gray-300 hover:text-emerald-400 transition-colors rounded-full hover:bg-gray-800">
                             <HomeIcon />
                             <span className="sr-only">Go to Homepage</span>
                         </button>
                    ) : (
                        <button onClick={onStartApp} className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-black shadow-sm hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 transition-all duration-300 transform hover:scale-105">
                            Launch App
                        </button>
                    )}
                </div>
            </nav>
        </header>
    );
};
