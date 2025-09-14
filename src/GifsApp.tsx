// import { useState } from 'react';

import { useGifs } from "./gifs/hooks/useGifs";

import { GifList } from './gifs/components /GifList';
import { PreviousSearches } from './gifs/components /PreviousSearches';
// import { mockGifs } from './mock-data/gifs.mock';
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
// import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.action';
// import type { Gif } from './gifs/interfaces/gif.interface';



export const GifsApp = () => {

    const { gifs, previousTerms, handleSearch, handleTermClicked } = useGifs();


    return (
        <>
            {/* Header */}
            <CustomHeader
                title="Buscador de Gifs"
                description="Descubre y comparte el Gif perfecto"
            />

            {/* SearchBar */}
            <SearchBar placeholder="Buscar gifs" onQuery={handleSearch} />

            {/* PreviousSearches */}
            <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked} />

            {/* Gifs */}
            <GifList gifs={gifs} />
        </>

    );
};
