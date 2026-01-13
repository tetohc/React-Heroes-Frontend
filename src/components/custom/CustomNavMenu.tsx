import { Link, useLocation } from "react-router"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "../ui/navigation-menu"
import { cn } from "@/lib/utils";
import { Home, SearchIcon } from "lucide-react";

export const CustomNavMenu = () => {

    const { pathname } = useLocation();
    const isActive = (path: string) => pathname === path;


    return (
        <NavigationMenu className="py-5">
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuLink asChild
                        className={cn(isActive("/") && "bg-slate-200", "rounded-md p-2")}
                    >
                        <Link to="/" className="flex-row items-center gap-2.5">
                            <Home className="h-5 w-5 shrink-0" />
                            Inicio
                        </Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                    <NavigationMenuLink asChild
                        className={cn(isActive("/search") && "bg-slate-200", "rounded-md p-2")}
                    >
                        <Link to="/search" className="flex-row items-center gap-2.5">
                            <SearchIcon className="h-5 w-5 shrink-0" />
                            Búsqueda
                        </Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    )
}
