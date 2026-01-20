import {Controller, useFormContext} from "react-hook-form";
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {Checkbox} from "@/components/ui/checkbox";
import {useState, useEffect} from "react";
import {Label} from "@/components/ui/label";
import type {PermissionNode} from "@/pages/administration/roles/types";
import ArrowDown from "@/shared/icons/arrow-down.tsx";
// import {Switch} from "@/components/ui/switch.tsx";

export const collectChecked = (nodes: PermissionNode[]): number[] => {
    return nodes.flatMap((n) =>
        n.is_checked ? [n.id, ...collectChecked(n.children)] : collectChecked(n.children)
    );
};

export const collectIds = (node: PermissionNode): number[] => [
    node.id,
    ...node.children.flatMap((c) => collectIds(c)),
];

const togglePermission = (checked: boolean, node: PermissionNode, selected: number[]): number[] => {
    const subtree = collectIds(node);

    if (checked) {
        const set = new Set([...selected, ...subtree]);
        return [...set];
    }

    return selected.filter((id) => !subtree.includes(id));
};

const isNodeChecked = (node: PermissionNode, selected: number[]) =>
    selected.includes(node?.id);

const hasChildChecked = (node: PermissionNode, selected: number[]): boolean =>
    node.children.some((c) => isNodeChecked(c, selected) || hasChildChecked(c, selected));

export function PermissionsTree({
                                    tree,
                                    name,
                                }: {
    tree: PermissionNode[];
    name: string;
}) {
    if (!tree) return null;
    const {control} = useFormContext();

    return (
        <Controller
            name={name}
            control={control}
            render={({field}) => (
                <div className="space-y-3">
                    {tree.map((node) => (
                        <TreeItem
                            key={node.id}
                            node={node}
                            selected={field.value}
                            onToggle={(checked) => {
                                const updated = togglePermission(checked, node, field.value);
                                field.onChange(updated);
                            }}
                            control={control}
                            name={name}
                        />
                    ))}
                </div>
            )}
        />
    );
}

function TreeItem({
                      node,
                      selected,
                      onToggle,
                      control,
                      name,
                  }: {
    node: PermissionNode;
    selected: number[];
    onToggle: (checked: boolean) => void;
    control: any;
    name: string;
}) {
    const checked = isNodeChecked(node, selected);
    const anyChild = hasChildChecked(node, selected);

    const [open, setOpen] = useState(false);

    useEffect(() => {
        if ((checked || anyChild) && !open && node.children.length > 0) {
            setOpen(true);
        }
    }, [checked, anyChild, open, node.children.length]);

    return (
        <div className="ml-2">
            <Collapsible open={open} onOpenChange={setOpen}>
                <div className="flex items-center gap-2 mb-3 border-b py-6">
                    {node.children.length > 0 && (
                        <CollapsibleTrigger asChild>
                            <button type="button">
                                <ArrowDown
                                    className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`}
                                />
                            </button>
                        </CollapsibleTrigger>
                    )}

                    <Checkbox
                        id={String(node.id)}
                        className="border-input data-[state=checked]:bg-[#3276FF] data-[state=checked]:border-[#3276FF] size-4"
                        checked={checked || anyChild}
                        onCheckedChange={(value) => onToggle(Boolean(value))}
                    />

                    <Label htmlFor={String(node.id)}>{node.name}</Label>
                    {/*<Switch id={String(node.id)}*/}
                    {/*        checked={checked || anyChild}*/}
                    {/*        onCheckedChange={(value) => onToggle(Boolean(value))}/>*/}
                </div>

                {node.children.length > 0 && (
                    <CollapsibleContent>
                        <div className="ml-6 pl-4 space-y-2">
                            {node.children.map((child) => (
                                <Controller
                                    key={child.id}
                                    name={name}
                                    control={control}
                                    render={({field}) => (
                                        <TreeItem
                                            node={child}
                                            selected={field.value}
                                            onToggle={(checked) => {
                                                const updated = togglePermission(
                                                    checked,
                                                    child,
                                                    field.value
                                                );
                                                field.onChange(updated);
                                            }}
                                            control={control}
                                            name={name}
                                        />
                                    )}
                                />
                            ))}
                        </div>
                    </CollapsibleContent>
                )}
            </Collapsible>
        </div>
    );
}
