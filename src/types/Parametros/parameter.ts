export type PageSort = {
    field: string;
    direction: 'asc' | 'desc';
}

export type PageFilter = Record<string, any>

export type PaginatedQueryParams = {
    page:{
        size: number,
        number: number
    },
    sort?:PageSort,
    filter?:PageFilter,
    search?: string
}

export type PaginatedResponse<T> = {
    data:T[];
    total: number;
    pagina: number;
}