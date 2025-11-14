const Footer = () => {
    return (
        <footer className="bg-black text-gray-400 text-center py-4 mt-10">
            <p className="text-sm max-w-4xl mx-auto px-4">
                Disclaimer: The information provided by <span className="font-bold">Profit Planet</span> consists solely of trading signals based on personal analysis and is not intended as financial advice. We are not a licensed financial advisor or broker, and the signals we offer are for educational purposes only. Trading involves substantial risk, and past performance is not indicative of future results. You should seek advice from a qualified financial professional before making any investment decisions.
            </p>
        </footer>
    );
};

// Add this at the bottom of your main page component
export default function MainComponent() {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Your main content */}
            <Contact />
            <Footer /> {/* Add the footer at the bottom */}
        </div>
    );
}
