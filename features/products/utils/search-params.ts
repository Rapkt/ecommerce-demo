import type{
    ProductQueryParams,
    ProductSortField,
    SortOrder
} from "../types";

export type RawSearchParams = Record<string,string|string[]|undefined>;

const VALID_SORT_FILEDS: ProductSortField[] = ["title","price","rating"];
const VALID_ORDERS: SortOrder[] = ["asc","desc"];

function firstParam(value:string|string[]|undefined):string|undefined{
    return Array.isArray(value) ? value[0] : value;
}

export function parseProductSearchParams(
    raw:RawSearchParams
): ProductQueryParams{
    const q = firstParam(raw.q)?.trim() || undefined;
    const category = firstParam(raw.category)?.trim() || undefined;

    const rawSort = firstParam(raw.sortBy);
    const sortBy = VALID_SORT_FILEDS.includes(rawSort as ProductSortField)
        ? (rawSort as ProductSortField)
        : undefined;

    const rawOrder = firstParam(raw.order);
    const order = VALID_ORDERS.includes(rawOrder as SortOrder)
        ? (rawOrder as SortOrder)
        : "asc";

    const parsePage = Number(firstParam(raw.page));
    const page =
        Number.isInteger(parsePage) && parsePage>0 ? parsePage : 1;

    return {q,category,sortBy,order,page}
}

export function buildProductsUrl(
    current:ProductQueryParams,
    updates:Partial<ProductQueryParams>
):string{
    const next:ProductQueryParams = {...current,...updates}
    const params = new URLSearchParams();

    if(next.q) params.set("q",next.q);
    if(next.category) params.set("category",next.category);
    if(next.sortBy){
        params.set("sortBy",next.sortBy);
        if(next.order) params.set("order",next.order);
    }

    if(next.page && next.page > 1){
        params.set("page",String(next.page));
    }

    const qs = params.toString();
    return qs ? `/products?${qs}` : "/products";
}
