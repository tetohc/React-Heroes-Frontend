import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../interfaces/hero.interface";

interface HeroFavoritesContext {
    favorites: Hero[];
    favoriteCount: number;
    isFavorite: (hero: Hero) => boolean;
    toggleFavorite: (hero: Hero) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const HeroFavoritesContext = createContext({} as HeroFavoritesContext);

const getFavoritesFromLocalStorage = (): Hero[] => {
    const favorites = localStorage.getItem("favorites");
    return favorites ? JSON.parse(favorites) : [];
}

export const HeroFavoritesProvider = ({ children }: PropsWithChildren) => {
    const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());



    const toggleFavorite = (hero: Hero) => {
        const isExist = favorites.find(x => x.id === hero.id);
        if (isExist) {
            setFavorites(favorites.filter(x => x.id !== hero.id));
            return;
        }
        setFavorites([...favorites, hero]);
    }

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const isFavorite = (hero: Hero) => favorites.some((x) => x.id === hero.id);

    return (
        <HeroFavoritesContext value={{
            favoriteCount: favorites.length,
            favorites: favorites,
            isFavorite: isFavorite,
            toggleFavorite: toggleFavorite
        }}>
            {children}
        </HeroFavoritesContext>
    )
}