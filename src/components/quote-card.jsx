const QuoteCard = ({ author, content, dateAdded, dateModified }) => {
    return (
        <div className='parchment-card transition-transform duration-300 hover:scale-[1.01]'>
            <div className='scroll-edge rounded-t-md'></div>

            <div className='px-8 py-6 sm:px-10 sm:py-8'>
                <p className='font-serif text-lg leading-relaxed tracking-wide text-amber-950 italic sm:text-xl'>
                    &ldquo;{content}&rdquo;
                </p>

                <div className='mt-4 flex items-center justify-between border-t border-amber-800/20 pt-3'>
                    <h4 className='text-sm font-bold tracking-wide text-amber-900'>
                        — {author}
                    </h4>
                    <p className='text-xs text-amber-700/60'>{dateAdded}</p>
                </div>
            </div>

            <div className='scroll-edge rounded-b-md'></div>
        </div>
    );
};

export default QuoteCard;
