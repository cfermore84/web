import axiosClient from "@/api/axiosClient.ts";
import type {CreateProductDto} from "@/modules/shared/models/Product.ts";
import type {AxiosResponse} from "axios";


export const productApi = {
    create: (product: CreateProductDto): Promise<AxiosResponse<number>> =>
        axiosClient.post("/products/", product)
}