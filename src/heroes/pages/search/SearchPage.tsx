import { useSearchParams } from 'react-router';
import { useQuery } from '@tanstack/react-query';

import { CustomJumbotron } from "@/components/custom/CustomJumbotron";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SearchControls } from "./ui/SearchControls";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";
import { searchHeroesAction } from '@/heroes/actions/search-heroes.action';
import { HeroGrid } from '@/heroes/components/HeroGrid';

export const SearchPage = () => {

  const [searchParams] = useSearchParams();
  const name = searchParams.get("name") ?? undefined;
  const category = searchParams.get("category") ?? undefined;
  const universe = searchParams.get("universe") ?? undefined;
  const team = searchParams.get("team") ?? undefined;
  const strength = searchParams.get("strength") ?? undefined;
  const status = searchParams.get("status") ?? undefined;

  const { data = [] } = useQuery({
    queryKey: ["search", {
      name, category, universe, team, strength, status
    }],
    queryFn: () => searchHeroesAction({ name, category, universe, team, strength, status }),
    staleTime: 1000 * 60 * 5 // 5 min
  });

  return (
    <>
      {/* header */}
      <CustomJumbotron
        title="Búsqueda de Superhéroes"
        description="Sumérgete en el mundo de superhéroes y villanos. Descubre, explora y gestiona tus favoritos"
      />

      <CustomBreadcrumbs currentPage="Búsqueda de Personajes" />

      {/* dashboard */}
      <HeroStats />

      {/* búsqueda */}
      <SearchControls />

      {/* resultados */}
      <HeroGrid heroes={data} />
    </>
  )
}

export default SearchPage;
