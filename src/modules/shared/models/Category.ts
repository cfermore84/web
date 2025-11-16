// Models de domini
export interface Category {
    id: number;
    name: string;
    description: string;
    subcategories: Category[];
}

// Models de data (DTO)
export interface CategoryDto {
    id: number;
    parentId: number | null;
    name: string;
    description: string;
}

// Mapper: DTO - domini
export function mapCategoriesDtoToDomain(response: CategoryDto[]): Category[] {
    const categories: Category[] = [];
    const parentCategories = response.filter(cat => (cat.parentId === null))
    const subcategories = response.filter(cat => (cat.parentId !== null))

    parentCategories.forEach((category: CategoryDto) => {
        categories.push(
            {
                id: category.id,
                name: category.name,
                description: category.description,
                subcategories: []
            }
        )
    })

    subcategories.forEach((category: CategoryDto) => {
        const parent = categories.find((parent => parent.id === category.parentId))
        if (parent) {
            parent.subcategories.push({
                id: category.id,
                name: category.name,
                description: category.description,
                subcategories: []
            })
        }
    })

    return categories
}