import { useRef } from "react"
import { useSearchParams } from "react-router"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { BrushCleaning, Filter, Search } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem } from "@/components/ui/accordion"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export const SearchControls = () => {
    const [searchParams, setSetSearchParams] = useSearchParams();
    const inputRef = useRef<HTMLInputElement>(null);
    const accordionItemName = "advance-filters";
    const activeAccordionName = "active-accordion";
    const activeAccordion = searchParams.get(activeAccordionName) ?? "";

    const sliderNameParams = "strength";
    const sliderStrengthValue = Number(searchParams.get(sliderNameParams) ?? "0");

    const teamParam = "team";
    const categoryParam = "category";
    const universeParam = "universe";
    const statusParam = "status";

    const setQueryParams = (name: string, value: string) => {
        setSetSearchParams(prev => {
            prev.set(name, value);
            return prev;
        });
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            const value = inputRef.current?.value ?? "";
            setQueryParams("name", value);
        }
    }

    const toggleFilter = () => {
        if (activeAccordion === accordionItemName) {
            setQueryParams(activeAccordionName, "");
            return;
        }
        setQueryParams(activeAccordionName, accordionItemName);
    }

    const resetFilters = () => {
        setSetSearchParams(prev => {
            prev.delete(teamParam);
            prev.delete(categoryParam);
            prev.delete(universeParam);
            prev.delete(statusParam);
            prev.delete(sliderNameParams);
            return prev;
        });
    };


    return (
        <>
            <div className="flex flex-col lg:flex-row gap-4 mb-8">
                {/* Búsqueda */}
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <Input
                        placeholder="Buscar héroes, villanos, poderes, equipos..."
                        className="pl-12 h-12 text-lg bg-white"
                        ref={inputRef}
                        defaultValue={searchParams.get("name") ?? ""}
                        onKeyDown={handleKeyDown}
                    />
                </div>

                {/* Botones de acción */}
                <div className="flex gap-2">
                    <Button
                        variant={
                            activeAccordion === accordionItemName ? "default" : "outline"
                        }
                        className="h-12"
                        onClick={() => toggleFilter()}
                    >
                        <Filter className="h-4 w-4 mr-2" />
                        Filtros
                    </Button>
                </div>
            </div>

            {/* Búsqueda avanzada */}
            <Accordion type="single" collapsible value={activeAccordion}>
                <AccordionItem value={accordionItemName}>
                    <AccordionContent>
                        <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold">Filtros Avanzados</h3>
                                <Button variant="ghost" onClick={resetFilters}>
                                    <BrushCleaning />
                                    Reestablecer
                                </Button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Afiliación de Equipo</label>
                                    <Select
                                        value={searchParams.get(teamParam) ?? ""}
                                        onValueChange={value => setQueryParams(teamParam, value)}
                                    >
                                        <SelectTrigger className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                            <SelectValue placeholder="Seleccione un equipo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Bat-Familia">Bat-Familia</SelectItem>
                                            <SelectItem value="Jóvenes Titanes">Jóvenes Titanes</SelectItem>
                                            <SelectItem value="Liga de la Justicia">Liga de la Justicia</SelectItem>
                                            <SelectItem value="Solo">Sin equipo</SelectItem>
                                            <SelectItem value="Suicide Squad">Suicide Squad</SelectItem>
                                            <SelectItem value="Vengadores">Vengadores</SelectItem>
                                            <SelectItem value="X-Men">X-Men</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Categoría</label>
                                    <Select
                                        value={searchParams.get(categoryParam) ?? ""}
                                        onValueChange={value => setQueryParams(categoryParam, value)}
                                    >
                                        <SelectTrigger className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                            <SelectValue placeholder="Seleccione categoría" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Héroe">Héroe</SelectItem>
                                            <SelectItem value="Villano">Villano</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Universo</label>
                                    <Select
                                        value={searchParams.get(universeParam) ?? ""}
                                        onValueChange={value => setQueryParams(universeParam, value)}
                                    >
                                        <SelectTrigger className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                            <SelectValue placeholder="Seleccione un universo" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="DC">DC</SelectItem>
                                            <SelectItem value="Marvel">Marvel</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Estado</label>
                                    <Select
                                        value={searchParams.get(statusParam) ?? ""}
                                        onValueChange={value => setQueryParams(statusParam, value)}
                                    >
                                        <SelectTrigger className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                                            <SelectValue placeholder="Seleccione un estado" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Activo">Activo</SelectItem>
                                            <SelectItem value="Inactivo">Inactivo</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="mt-4">
                                <label className="text-sm font-medium">Fuerza Mínima: {sliderStrengthValue}/10</label>
                                <Slider
                                    defaultValue={[sliderStrengthValue]}
                                    max={10} step={1}
                                    className="cursor-pointer"
                                    onValueChange={value => setQueryParams(sliderNameParams, value[0].toString())}
                                />
                            </div>
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </>
    )
}
