import { heroApi } from "../api/hero.api";
import type { DashboardInformationResponse } from "../interfaces/dashboard-information.response";

export const getDashboardInfomationAction = async (): Promise<DashboardInformationResponse> => {
    const { data } = await heroApi.get<DashboardInformationResponse>("/summary");
    return data;
}