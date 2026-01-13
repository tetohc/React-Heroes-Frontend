import { Heart } from "lucide-react"
import { useSearchParams } from "react-router"
import { use, useMemo } from "react"

import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { HeroStats } from "@/heroes/components/HeroStats"
import { useHeroDashboard } from "@/heroes/hooks/useHeroDashboard"
import { useHeroPaginationData } from "@/heroes/hooks/useHeroPaginationData"
import { HeroFavoritesContext } from "@/heroes/context/HeroFavoritesContext"

export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favoriteCount, favorites } = use(HeroFavoritesContext)
  
  const activeTab = searchParams.get("tab") ?? "all";
  const page = searchParams.get("page") ?? "1";
  const limit = searchParams.get("limit") ?? "6";
  const category = searchParams.get("category") ?? "all";

  const selectedTab = useMemo(() => {
    const validTab = ["all", "favorites", "heroes", "villains"];
    return validTab.includes(activeTab) ? activeTab : "all";
  }, [activeTab]);

  const { data: heroesResponse } = useHeroPaginationData(+page, +limit, category);
  const { data: dashboardInformation } = useHeroDashboard();

  return (
    <>
      {/* header */}
      <CustomJumbotron
        title="Universo de Superhéroes"
        description="Sumérgete en el mundo de superhéroes y villanos. Descubre, explora y gestiona tus favoritos"
      />

      {/* breadcrumbd */}
      <CustomBreadcrumbs currentPage="Superhéroes y Villanos" />

      {/* dashboard */}
      <HeroStats />

      {/* tags de categorías */}
      <Tabs value={selectedTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger
            value="all" className="cursor-pointer"
            onClick={() => setSearchParams((previousValue) => {
              previousValue.set("tab", "all");
              previousValue.set("category", "all");
              previousValue.set("page", "1");
              return previousValue;
            })}
          >
            Todos los Personajes ({dashboardInformation?.totalHeroes})
          </TabsTrigger>

          <TabsTrigger
            value="favorites" className="flex items-center gap-2 cursor-pointer"
            onClick={() => setSearchParams((previousValue) => {
              previousValue.set("tab", "favorites");
              return previousValue;
            })}
          >
            <Heart className="h-4 w-4" />
            Favoritos ({favoriteCount})
          </TabsTrigger>

          <TabsTrigger value="heroes" className="cursor-pointer"
            onClick={() => setSearchParams((previousValue) => {
              previousValue.set("tab", "heroes");
              previousValue.set("category", "hero");
              previousValue.set("page", "1");
              return previousValue;
            })}
          >
            Héroes ({dashboardInformation?.heroCount})
          </TabsTrigger>

          <TabsTrigger
            value="villains" className="cursor-pointer"
            onClick={() => setSearchParams((previousValue) => {
              previousValue.set("tab", "villains");
              previousValue.set("category", "villain");
              previousValue.set("page", "1");
              return previousValue;
            })}
          >
            Villanos ({dashboardInformation?.villainCount})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <h1>Todos los personajes</h1>
          <HeroGrid heroes={heroesResponse?.heroes ?? []} />
        </TabsContent>

        <TabsContent value="favorites">
          <h1>Favoritos</h1>
          <HeroGrid heroes={favorites} tag="favorites" />
        </TabsContent>

        <TabsContent value="heroes">
          <h1>Héroes</h1>
          <HeroGrid heroes={heroesResponse?.heroes ?? []} />
        </TabsContent>

        <TabsContent value="villains">
          <h1>Villanos</h1>
          <HeroGrid heroes={heroesResponse?.heroes ?? []} />
        </TabsContent>
      </Tabs>

      {/* paginacion */}
      {
        selectedTab !== "favorites" && (<CustomPagination totalPages={heroesResponse?.pages ?? 1} />)
      }
    </>
  )
}