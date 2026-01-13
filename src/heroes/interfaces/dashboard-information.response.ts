import type { Hero } from "./hero.interface";

export interface DashboardInformationResponse {
    totalHeroes: number;
    strongestHero: Hero;
    smartestHero: Hero;
    heroCount: number;
    villainCount: number;
}
