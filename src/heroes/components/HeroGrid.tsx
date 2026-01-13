import { Card, CardContent } from "@/components/ui/card"
import type { Hero } from "../interfaces/hero.interface"
import { HeroGridCard } from "./HeroGridCard"
import { Heart, Users } from "lucide-react"

interface Props {
    heroes?: Hero[],
    tag?: string;
}

export const HeroGrid = ({ heroes, tag }: Props) => {
    return (
        <>
            {heroes && heroes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 mt-8">
                    {heroes.map(hero => (
                        <HeroGridCard key={hero.id} hero={hero} />
                    ))}
                </div>
            ) : (
                <div className="mb-8 mt-8">
                    <Card className="w-full">
                        <CardContent>
                            <div className="text-center py-8">
                                <div className="bg-gray-100 p-6 rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                                    {tag === "favorites" ? (
                                        <Heart className="w-12 h-12 text-gray-600" />
                                    ) : (
                                        <Users className="w-12 h-12 text-gray-600" />
                                    )}
                                </div>
                                {tag === "favorites" ? (
                                    <>
                                        <h3 className="text-2xl font-bold text-gray-700 mb-2">No tienes favoritos</h3>
                                        <p className="text-gray-600">
                                            Agrega héroes o villanos a tu lista de favoritos dando click en el ícono de corazón
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <h3 className="text-2xl font-bold text-gray-700 mb-2">No hay resultados</h3>
                                        <p className="text-gray-600">
                                            En este momento no hay información disponible.
                                        </p>
                                    </>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </>
    )
}

