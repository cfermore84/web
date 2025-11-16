import {productApi} from "@/modules/shared/api/productApi.ts";
import {type CreateProduct, mapCreateProductDomainToDto} from "@/modules/shared/models/Product.ts";


export class AdminProductService {

    async createProduct(product: CreateProduct): Promise<boolean> {
        const dto = mapCreateProductDomainToDto(product)
        const response = await productApi.create(dto)
        return response.status === 200 || response.status === 201;
    }
}

export const adminProductService = new AdminProductService();