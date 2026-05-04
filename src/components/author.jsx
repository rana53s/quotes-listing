const Author = ({ author, selectedAuthor, setSelectedAuthor }) => {
    const isActive = selectedAuthor === author;

    return (
        <div
            onClick={() => setSelectedAuthor(author)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium backdrop-blur-sm transition-all duration-300
                ${
                    isActive
                        ? 'border-indigo-500/70 bg-indigo-500/20 text-indigo-200 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-500/30'
                        : 'border-zinc-700/50 bg-zinc-800/60 text-zinc-300 hover:border-indigo-500/50 hover:bg-indigo-500/10 hover:text-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10'
                }`}
        >
            {author}
        </div>
    );
};

export default Author;
