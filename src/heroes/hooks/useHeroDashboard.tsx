import { useQuery } from "@tanstack/react-query";
import { getDashboardInfomationAction } from "../actions/get-dashboard-information.action";

export const useHeroDashboard = () => {
    return useQuery({
        queryKey: ["dashboard-information"],
        queryFn: getDashboardInfomationAction,
        staleTime: 1000 * 60 * 5 // 5 min
    });
}
