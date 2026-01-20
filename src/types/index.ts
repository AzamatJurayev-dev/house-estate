export interface IResponse<T> {
    count: number;
    next: string;
    previous: string;
    results: T[]
}

export interface IUser{
    id: number,
    username:string,
    first_name: string,
    last_name: string
}