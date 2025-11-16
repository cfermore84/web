import type {Category} from "@/modules/shared/models/Category.ts";

// Models de domini
export interface Product {
    id: number;
    name: string;
    description: string;
    brand: string;
    model: string;
    pricePerDay: number;
    category: Category;
    subcategory: Category | null;
    units: any[] | null; // TBD, not important right now
}

export interface CreateProduct {
    name: string;
    description: string;
    brand: string;
    model: string;
    pricePerDay: number;
    category: Category;
}

// Models de data (DTO)
export interface ProductDto {
    id: number;
    name: string;
    description: string;
    brand: string;
    model: string;
    dailyPrice: number;
    categoryId: number;
}

export interface CreateProductDto {
    name: string;
    description: string;
    brand: string;
    model: string;
    dailyPrice: number;
    categoryId: number;
}

// Mappers
export function mapCreateProductDomainToDto(product: CreateProduct): CreateProductDto {
    return {
        name: product.name,
        description: product.description,
        brand: product.brand,
        model: product.model,
        dailyPrice: product.pricePerDay,
        categoryId: product.category.id,
    }
}