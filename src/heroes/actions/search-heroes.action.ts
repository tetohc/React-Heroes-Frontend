import { heroApi } from "../api/hero.api";
import type { Hero } from "../interfaces/hero.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

interface Options {
    name?: string;
    category?: string;
    universe?: string;
    team?: string;
    strength?: string;
    status?: string;
}

export const searchHeroesAction = async (options: Options = {}) => {
    const { name, category, universe, team, strength, status } = options;

    if (!name && !category && !universe && !team && !strength && !status)
        return [];

    const { data } = await heroApi.get<Hero[]>("/search", {
        params: {
            name,
            category,
            universe,
            team,
            strength,
            status
        }
    });

    return data.map(hero => ({
        ...hero,
        image: `${BASE_URL}/images/${hero.image}`
    }));
}