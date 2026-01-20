"use client";

import {useMemo, useState} from "react";
import type {ColumnDef} from "@tanstack/react-table";
import {AppTable} from "@/components/AppTable";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Trash2, Pencil} from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type GroupStatus = "active" | "inactive" | "completed";

type Group = {
    id: number;
    name: string;
    course: string;
    teacher: string;
    studentsCount: number;
    status: GroupStatus;
};

/* ================= MOCK DATA ================= */

const initialGroups: Group[] = [
    {
        id: 1,
        name: "Frontend A",
        course: "React",
        teacher: "Azamat J.",
        studentsCount: 18,
        status: "active",
    },
    {
        id: 2,
        name: "Backend B",
        course: "Node.js",
        teacher: "John Doe",
        studentsCount: 14,
        status: "inactive",
    },
    {
        id: 3,
        name: "CS-1",
        course: "Algorithms",
        teacher: "Jane Smith",
        studentsCount: 22,
        status: "completed",
    },
];

const teachers = ["Azamat J.", "John Doe", "Jane Smith"];

/* ================= PAGE ================= */

export default function GroupsPage() {
    const [groups, setGroups] = useState<Group[]>(initialGroups);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<GroupStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Group | null>(null);

    const [form, setForm] = useState<Omit<Group, "id" | "studentsCount">>({
        name: "",
        course: "",
        teacher: "",
        status: "active",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            name: "",
            course: "",
            teacher: "",
            status: "active",
        });
        setOpen(true);
    };

    const openEdit = (group: Group) => {
        setEditing(group);
        setForm({
            name: group.name,
            course: group.course,
            teacher: group.teacher,
            status: group.status,
        });
        setOpen(true);
    };

    const saveGroup = () => {
        if (!form.name || !form.course || !form.teacher) return;

        if (editing) {
            setGroups((prev) =>
                prev.map((g) =>
                    g.id === editing.id ? {...g, ...form} : g
                )
            );
        } else {
            setGroups((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    studentsCount: 0,
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteGroup = (id: number) => {
        if (!confirm("Groupni o‘chirishni xohlaysizmi?")) return;
        setGroups((prev) => prev.filter((g) => g.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return groups.filter((g) => {
            const matchSearch =
                g.name.toLowerCase().includes(search.toLowerCase()) ||
                g.course.toLowerCase().includes(search.toLowerCase());

            const matchStatus =
                statusFilter === "all" || g.status === statusFilter;

            return matchSearch && matchStatus;
        });
    }, [groups, search, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Group>[]>(
        () => [
            {
                accessorKey: "name",
                header: "Group",
            },
            {
                accessorKey: "course",
                header: "Course",
            },
            {
                accessorKey: "teacher",
                header: "Teacher",
            },
            {
                accessorKey: "studentsCount",
                header: "Students",
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({row}) => {
                    const status = row.original.status;
                    const map = {
                        active: "default",
                        inactive: "secondary",
                        completed: "outline",
                    } as const;

                    return <Badge variant={map[status]}>{status}</Badge>;
                },
            },
            {
                id: "actions",
                header: "",
                cell: ({row}) => (
                    <div className="flex gap-2">
                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => openEdit(row.original)}
                        >
                            <Pencil size={16}/>
                        </Button>
                        <Button
                            size="icon"
                            variant="destructive"
                            onClick={() => deleteGroup(row.original.id)}
                        >
                            <Trash2 size={16}/>
                        </Button>
                    </div>
                ),
            },
        ],
        []
    );

    /* ================= UI ================= */

    return (
        <div className="space-y-6">
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Groups</h1>
                <Button onClick={openCreate}>Create Group</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search group or course..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

                <AppSelect/>
            </div>

            {/* TABLE */}
            <AppTable
                title="Groups list"
                data={filteredData}
                columns={columns}
                pagination={{
                    currentPage: 1,
                    pageSize: 10,
                    total: filteredData.length,
                    onPageChange: () => {
                    },
                    onPageSizeChange: () => {
                    },
                }}
            />

            {/* MODAL */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {editing ? "Edit Group" : "Create Group"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label>Group name</Label>
                            <Input
                                value={form.name}
                                onChange={(e) =>
                                    setForm({...form, name: e.target.value})
                                }
                            />
                        </div>

                        <div>
                            <Label>Course</Label>
                            <Input
                                value={form.course}
                                onChange={(e) =>
                                    setForm({...form, course: e.target.value})
                                }
                            />
                        </div>

                        <div>
                            <Label>Teacher</Label>
                            <AppSelect/>
                        </div>

                        <div>
                            <Label>Status</Label>
                            <AppSelect/>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={saveGroup}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
