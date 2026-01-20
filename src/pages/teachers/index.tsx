"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { AppTable } from "@/components/AppTable";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Trash2, Pencil } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type TeacherStatus = "active" | "inactive";

type Teacher = {
    id: number;
    fullName: string;
    email: string;
    specialty: string;
    groups: string[];
    workloadHours: number; // hours per week
    status: TeacherStatus;
};

/* ================= MOCK DATA ================= */

const initialTeachers: Teacher[] = [
    {
        id: 1,
        fullName: "Azamat Jurayev",
        email: "azamat@lms.uz",
        specialty: "Frontend (React)",
        groups: ["Frontend A", "Frontend B"],
        workloadHours: 12,
        status: "active",
    },
    {
        id: 2,
        fullName: "John Doe",
        email: "john@lms.uz",
        specialty: "Backend (Node.js)",
        groups: ["Backend B"],
        workloadHours: 8,
        status: "inactive",
    },
    {
        id: 3,
        fullName: "Jane Smith",
        email: "jane@lms.uz",
        specialty: "Computer Science",
        groups: ["CS-1", "CS-2"],
        workloadHours: 16,
        status: "active",
    },
];

const allGroups = ["Frontend A", "Frontend B", "Backend B", "CS-1", "CS-2"];

/* ================= PAGE ================= */

export default function TeachersPage() {
    const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState<TeacherStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Teacher | null>(null);

    const [form, setForm] = useState<Omit<Teacher, "id">>({
        fullName: "",
        email: "",
        specialty: "",
        groups: [],
        workloadHours: 0,
        status: "active",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            fullName: "",
            email: "",
            specialty: "",
            groups: [],
            workloadHours: 0,
            status: "active",
        });
        setOpen(true);
    };

    const openEdit = (teacher: Teacher) => {
        setEditing(teacher);
        setForm({
            fullName: teacher.fullName,
            email: teacher.email,
            specialty: teacher.specialty,
            groups: teacher.groups,
            workloadHours: teacher.workloadHours,
            status: teacher.status,
        });
        setOpen(true);
    };

    const saveTeacher = () => {
        if (!form.fullName || !form.email || !form.specialty) return;

        if (editing) {
            setTeachers((prev) =>
                prev.map((t) =>
                    t.id === editing.id ? { ...t, ...form } : t
                )
            );
        } else {
            setTeachers((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteTeacher = (id: number) => {
        if (!confirm("Teacher’ni o‘chirishni xohlaysizmi?")) return;
        setTeachers((prev) => prev.filter((t) => t.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return teachers.filter((t) => {
            const matchSearch =
                t.fullName.toLowerCase().includes(search.toLowerCase()) ||
                t.email.toLowerCase().includes(search.toLowerCase());

            const matchStatus =
                statusFilter === "all" || t.status === statusFilter;

            return matchSearch && matchStatus;
        });
    }, [teachers, search, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Teacher>[]>(
        () => [
            {
                accessorKey: "fullName",
                header: "Teacher",
            },
            {
                accessorKey: "email",
                header: "Email",
            },
            {
                accessorKey: "specialty",
                header: "Specialty",
            },
            {
                accessorKey: "groups",
                header: "Groups",
                cell: ({ row }) => (
                    <div className="flex flex-wrap gap-1">
                        {row.original.groups.map((g) => (
                            <Badge key={g} variant="outline">
                                {g}
                            </Badge>
                        ))}
                    </div>
                ),
            },
            {
                accessorKey: "workloadHours",
                header: "Workload (h/w)",
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => (
                    <Badge
                        variant={
                            row.original.status === "active"
                                ? "default"
                                : "secondary"
                        }
                    >
                        {row.original.status}
                    </Badge>
                ),
            },
            {
                id: "actions",
                header: "",
                cell: ({ row }) => (
                    <div className="flex gap-2">
                        <Button
                            size="icon"
                            variant="outline"
                            onClick={() => openEdit(row.original)}
                        >
                            <Pencil size={16} />
                        </Button>
                        <Button
                            size="icon"
                            variant="destructive"
                            onClick={() => deleteTeacher(row.original.id)}
                        >
                            <Trash2 size={16} />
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
                <h1 className="text-2xl font-semibold">Teachers</h1>
                <Button onClick={openCreate}>Add Teacher</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

               <AppSelect/>
            </div>

            {/* TABLE */}
            <AppTable
                title="Teachers list"
                data={filteredData}
                columns={columns}
                pagination={{
                    currentPage: 1,
                    pageSize: 10,
                    total: filteredData.length,
                    onPageChange: () => {},
                    onPageSizeChange: () => {},
                }}
            />

            {/* MODAL */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {editing ? "Edit Teacher" : "Add Teacher"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label>Full name</Label>
                            <Input
                                value={form.fullName}
                                onChange={(e) =>
                                    setForm({ ...form, fullName: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Email</Label>
                            <Input
                                value={form.email}
                                onChange={(e) =>
                                    setForm({ ...form, email: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Specialty</Label>
                            <Input
                                value={form.specialty}
                                onChange={(e) =>
                                    setForm({ ...form, specialty: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Groups</Label>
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
                        <Button onClick={saveTeacher}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
