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
import { Progress } from "@/components/ui/progress";
import { Trash2, Pencil } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type StudentStatus = "active" | "inactive" | "graduated";

type Student = {
    id: number;
    fullName: string;
    email: string;
    group: string;
    progress: number;
    status: StudentStatus;
};

/* ================= MOCK DATA ================= */

const initialStudents: Student[] = [
    {
        id: 1,
        fullName: "Ali Karimov",
        email: "ali@mail.com",
        group: "Frontend A",
        progress: 72,
        status: "active",
    },
    {
        id: 2,
        fullName: "Madina Rahmonova",
        email: "madina@mail.com",
        group: "Backend B",
        progress: 45,
        status: "inactive",
    },
    {
        id: 3,
        fullName: "John Smith",
        email: "john@mail.com",
        group: "CS-1",
        progress: 100,
        status: "graduated",
    },
];

const groups = ["Frontend A", "Backend B", "CS-1"];

/* ================= PAGE ================= */

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>(initialStudents);
    const [search, setSearch] = useState("");
    const [groupFilter, setGroupFilter] = useState<string | "all">("all");
    const [statusFilter, setStatusFilter] =
        useState<StudentStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Student | null>(null);

    const [form, setForm] = useState<Omit<Student, "id">>({
        fullName: "",
        email: "",
        group: "",
        progress: 0,
        status: "active",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            fullName: "",
            email: "",
            group: "",
            progress: 0,
            status: "active",
        });
        setOpen(true);
    };

    const openEdit = (student: Student) => {
        setEditing(student);
        setForm({
            fullName: student.fullName,
            email: student.email,
            group: student.group,
            progress: student.progress,
            status: student.status,
        });
        setOpen(true);
    };

    const saveStudent = () => {
        if (!form.fullName || !form.email || !form.group) return;

        if (editing) {
            setStudents((prev) =>
                prev.map((s) =>
                    s.id === editing.id ? { ...s, ...form } : s
                )
            );
        } else {
            setStudents((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteStudent = (id: number) => {
        if (!confirm("Studentni o‘chirishni xohlaysizmi?")) return;
        setStudents((prev) => prev.filter((s) => s.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return students.filter((s) => {
            const matchSearch =
                s.fullName.toLowerCase().includes(search.toLowerCase()) ||
                s.email.toLowerCase().includes(search.toLowerCase());

            const matchGroup = groupFilter === "all" || s.group === groupFilter;
            const matchStatus =
                statusFilter === "all" || s.status === statusFilter;

            return matchSearch && matchGroup && matchStatus;
        });
    }, [students, search, groupFilter, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Student>[]>(
        () => [
            {
                accessorKey: "fullName",
                header: "Student",
            },
            {
                accessorKey: "email",
                header: "Email",
            },
            {
                accessorKey: "group",
                header: "Group",
            },
            {
                accessorKey: "progress",
                header: "Progress",
                cell: ({ row }) => (
                    <div className="min-w-[120px]">
                        <Progress value={row.original.progress} />
                        <p className="text-xs text-muted-foreground mt-1">
                            {row.original.progress}%
                        </p>
                    </div>
                ),
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => {
                    const map = {
                        active: "default",
                        inactive: "secondary",
                        graduated: "outline",
                    } as const;

                    return (
                        <Badge variant={map[row.original.status]}>
                            {row.original.status}
                        </Badge>
                    );
                },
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
                            onClick={() => deleteStudent(row.original.id)}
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
                <h1 className="text-2xl font-semibold">Students</h1>
                <Button onClick={openCreate}>Add Student</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

                <AppSelect />
                <AppSelect />
            </div>

            {/* TABLE */}
            <AppTable
                title="Students list"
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
                            {editing ? "Edit Student" : "Add Student"}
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
                            <Label>Group</Label>
                            <AppSelect />
                        </div>

                        <div>
                            <Label>Status</Label>
                            <AppSelect />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={saveStudent}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
