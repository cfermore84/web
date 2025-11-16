import {type Category, mapCategoriesDtoToDomain} from "@/modules/shared/models/Category.ts";
import {categoryApi} from "@/modules/shared/api/categoryApi.ts";

export class CategoryService {

    async getCategories(): Promise<Category[]> {
        const response = await categoryApi.getAll()
        if (response.status === 200) {
            return mapCategoriesDtoToDomain(response.data)
        } else {
            // Not working yet but, should redirect to error page
            throw Error(`Categories request failed: ${response.status}`);
        }
    }
}

export const categoryService = new CategoryService()