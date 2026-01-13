import { Navigate, useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { getHeroAction } from "@/heroes/actions/get-hero.action"
import { HeroDetail } from "@/heroes/components/HeroDetail"


export const HeroPage = () => {

  const { idSlug = "" } = useParams();
  const { data: superheroData, isError } = useQuery({
    queryKey: ["heroes", idSlug],
    queryFn: () => getHeroAction(idSlug),
    retry: false
  });

  if (isError) return <Navigate to="/" />
  if (!superheroData) return <div className="text-center py-8">
    <p className="text-gray-600">No hay información disponible.</p>
  </div>

  return (
    <HeroDetail hero={superheroData} />
  )
}
