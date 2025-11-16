import axiosClient from "@/api/axiosClient.ts";
import type {CategoryDto} from "@/modules/shared/models/Category.ts";
import type {AxiosResponse} from "axios";

export const categoryApi = {
    getAll: async (): Promise<AxiosResponse<CategoryDto[]>> =>
        axiosClient.get('/categories'),
};