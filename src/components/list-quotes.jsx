import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import QuoteCard from './quote-card';
import Author from './author';

function ListQuotes() {
    const [quotes, setQuotes] = useState([]);
    const [authors, setAuthors] = useState([]);
    const [selectedAuthor, setSelectedAuthor] = useState('');
    const [authorBasedQuotes, setAuthorBasedQuotes] = useState([]);

    async function fetchQuotes() {
        try {
            const res = await fetch(
                `https://api.freeapi.app/api/v1/public/quotes`,
                {
                    method: 'GET',
                },
            );
            const data = await res.json();
            const quotesLists = data.data.data;
            setQuotes(quotesLists);

            const uniqueAuthors = [];
            quotesLists.forEach((quote) => {
                if (!uniqueAuthors.includes(quote.author)) {
                    uniqueAuthors.push(quote.author);
                }
            });
            setAuthors(uniqueAuthors);
        } catch (error) {
            console.error(
                `Fetching of quotes has been failed with error: `,
                error,
            );
        }
    }

    function clearAuthor() {
        setSelectedAuthor('');
        setAuthorBasedQuotes([]);
    }

    useEffect(() => {
        if (selectedAuthor === '') {
            setAuthorBasedQuotes([]);
            return;
        }
        const filteredQuotes = quotes.filter(
            (quote) => quote.author === selectedAuthor,
        );
        setAuthorBasedQuotes(filteredQuotes);
    }, [selectedAuthor, quotes]);

    useEffect(() => {
        fetchQuotes();
    }, []);

    const displayQuotes =
        authorBasedQuotes.length > 0 ? authorBasedQuotes : quotes;

    return (
        <div>
            <div className='mb-10'>
                <h3 className='mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500'>
                    Authors
                </h3>

                <div className='mb-4 flex items-center gap-3'>
                    {selectedAuthor === '' ? (
                        <span className='inline-flex items-center gap-2 rounded-full border border-zinc-700/50 bg-zinc-800/40 px-4 py-2 text-sm text-zinc-500'>
                            <svg
                                xmlns='http://www.w3.org/2000/svg'
                                className='h-4 w-4'
                                fill='none'
                                viewBox='0 0 24 24'
                                stroke='currentColor'
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap='round'
                                    strokeLinejoin='round'
                                    d='M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z'
                                />
                            </svg>
                            Select an author to filter
                        </span>
                    ) : (
                        <span className='group inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/15 px-4 py-2 text-sm font-medium text-indigo-300 shadow-lg shadow-indigo-500/10 backdrop-blur-sm transition-all duration-300'>
                            <span className='h-2 w-2 rounded-full bg-indigo-400 shadow-sm shadow-indigo-400/50 animate-pulse'></span>
                            {selectedAuthor}
                            <button
                                onClick={clearAuthor}
                                className='ml-1 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 transition-all duration-200 hover:bg-red-500/30 hover:text-red-300 hover:scale-110'
                                aria-label='Clear author filter'
                            >
                                <svg
                                    xmlns='http://www.w3.org/2000/svg'
                                    className='h-3 w-3'
                                    fill='none'
                                    viewBox='0 0 24 24'
                                    stroke='currentColor'
                                    strokeWidth={3}
                                >
                                    <path
                                        strokeLinecap='round'
                                        strokeLinejoin='round'
                                        d='M6 18L18 6M6 6l12 12'
                                    />
                                </svg>
                            </button>
                        </span>
                    )}
                </div>

                <div className='flex flex-wrap gap-2'>
                    {authors.map((author, index) => (
                        <div key={index}>
                            <Author
                                author={author}
                                selectedAuthor={selectedAuthor}
                                setSelectedAuthor={setSelectedAuthor}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className='mb-8 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent'></div>

            <div className='flex flex-col gap-3'>
                <h3 className='text-sm font-medium text-zinc-400'>
                    Showing{' '}
                    <span className='text-white font-semibold'>
                        {displayQuotes.length}
                    </span>{' '}
                    {displayQuotes.length === 1 ? 'quote' : 'quotes'}
                </h3>
                {displayQuotes.map((quote) => (
                    <div key={quote.id}>
                        <QuoteCard {...quote} />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListQuotes;
