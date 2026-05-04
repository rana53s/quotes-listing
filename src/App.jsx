import ListQuotes from './components/list-quotes';

function App() {
    return (
        <div className="min-h-screen bg-[#0f0f0f] px-4 py-12 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl">
                <div className="mb-12 text-center">
                    <h2 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                        Find Quotes of the Decades
                    </h2>
                    <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
                    <p className="mt-4 text-lg text-zinc-400">
                        Curated words from the greatest minds
                    </p>
                </div>
                <ListQuotes />
            </div>
        </div>
    );
}

export default App;
