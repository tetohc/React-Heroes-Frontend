import { Badge } from "@/components/ui/badge"
import { Heart, Trophy, Users, Zap } from "lucide-react"
import { HeroStatCard } from './HeroStatCard';
import { useHeroDashboard } from "../hooks/useHeroDashboard";
import { use } from "react";
import { HeroFavoritesContext } from "../context/HeroFavoritesContext";

export const HeroStats = () => {
    const { data: dashboardInformation } = useHeroDashboard();
    const { favoriteCount } = use(HeroFavoritesContext);

    if (!dashboardInformation) {
        return <p>Cargando...</p>
    }

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <HeroStatCard
                title="Personajes"
                icon={<Users className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-2xl font-bold">{dashboardInformation?.totalHeroes}</div>
                <div className="flex gap-1 mt-2">
                    <Badge variant="secondary" className="text-xs">
                        {dashboardInformation?.heroCount} Héroes
                    </Badge>
                    <Badge variant="destructive" className="text-xs">
                        {dashboardInformation?.villainCount} Villanos
                    </Badge>
                </div>
            </HeroStatCard>

            <HeroStatCard
                title="Favoritos"
                icon={<Heart className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-2xl font-bold text-red-600">{favoriteCount}</div>
                <p className="text-xs text-muted-foreground">
                    {((favoriteCount / dashboardInformation?.totalHeroes) * 100).toFixed(2)}% del total
                </p>
            </HeroStatCard>

            <HeroStatCard
                title="Más fuerte"
                icon={<Zap className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-lg font-bold">{dashboardInformation?.strongestHero.alias}</div>
                <p className="text-xs text-muted-foreground">Fuerza: {dashboardInformation?.strongestHero.strength}/10</p>
            </HeroStatCard>

            <HeroStatCard
                title="Más inteligente"
                icon={<Trophy className="h-4 w-4 text-muted-foreground" />}
            >
                <div className="text-lg font-bold">{dashboardInformation?.smartestHero?.alias}</div>
                <p className="text-xs text-muted-foreground">Inteligencia: {dashboardInformation?.smartestHero.intelligence}/10</p>
            </HeroStatCard>
        </div>
    )
}
