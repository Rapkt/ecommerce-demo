const API_BASE_URL:string|undefined =
    process.env.NEXT_PUBLIC_API_BASE_URL;

export class ApiError extends Error {
    readonly status: number;
    readonly details?:unknown;

    constructor(message:string,status:number,details?:unknown) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.details = details;
    }
}

export interface RequestOptions extends Omit<RequestInit,"method"|"body">{
    params?:Record<string,string|number|boolean|undefined>;
    timeoutMs?:number;
}

function buildUrl(
    path:string,
    params?:RequestOptions["params"],
): string{
    const normalizedPath = path.startsWith("/") ? path: `/${path}`;
    const url = new URL(`${API_BASE_URL}${normalizedPath}`);

    if(params){
        for(const [key,value] of Object.entries(params)){
            if(value !== undefined && value != ""){
                url.searchParams.set(key,String(value));
            }
        }
    }

    return url.toString();
}

async function request<T>(
    method:"GET" | "POST" | "PUT" | "PATCH" | "DELETE",
    path:string,
    body?:unknown,
    options:RequestOptions = {}
): Promise<T> {
    const {params,timeoutMs = 10_000,headers,signal,...fetchOptions} = options;

    const timeoutSignal = AbortSignal.timeout(timeoutMs);
    const combineSignal = signal ? AbortSignal.any([signal,timeoutSignal]) : timeoutSignal;
    const response = await fetch(buildUrl(path,params), {
        ...fetchOptions,
        method,
        signal: combineSignal,
        headers:{
            Accept: "application/json",
            ...(body !== undefined ? { "Content-Type": "application/json" }: {}),
            ...headers,
        },
        body:body !== undefined ? JSON.stringify(body) : undefined,
    });

    if(!response.ok){
        let errorBody:unknown;
        try{
            errorBody = await response.json();
        }
        catch{
            errorBody = await response.text().catch(() => undefined);
        }

        const message =
            typeof errorBody === "object" &&
            errorBody !== null &&
            "message" in errorBody &&
            typeof (errorBody as {message:unknown}).message === "string"
            ? (errorBody as {message:string}).message
                :`Request failed with status ${response.status}`;
        throw new ApiError(message,response.status,errorBody);
    }

    if(response.status === 204){
        return undefined as T;
    }
    return (await response.json()) as T;
}

export const apiClient = {
    get:<T>(path:string,options?:RequestOptions) =>
        request<T>("GET",path,undefined,options),
    post:<T>(path:string,body?:unknown,options?:RequestOptions) =>
        request<T>("POST",path,body,options),
    put:<T>(path:string,body?:unknown,options?:RequestOptions) =>
        request<T>("PUT",path,body,options),
    patch:<T>(path:string,body?:unknown,options?:RequestOptions) =>
        request<T>("PATCH",path,body,options),
    delete:<T>(path:string,options?:RequestOptions) =>
        request<T>("DELETE",path,undefined,options),
}