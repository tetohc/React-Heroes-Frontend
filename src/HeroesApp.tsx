import { RouterProvider } from "react-router"
import { appRoutes } from "./router/app.routes"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { HeroFavoritesProvider } from "./heroes/context/HeroFavoritesContext";

const queryClient = new QueryClient();

export const HeroesApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <HeroFavoritesProvider>
        <RouterProvider router={appRoutes} />
        <ReactQueryDevtools initialIsOpen={false} />
      </HeroFavoritesProvider>
    </QueryClientProvider>
  )
}
