export interface IRoles{
    id: number,
    name: string,
    permissions: PermissionNode[],
}

export type PermissionNode = {
    id: number;
    codename: string;
    name:string;
    children: PermissionNode[];
    is_checked: boolean;
};