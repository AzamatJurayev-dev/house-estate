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
import { Trash2, Pencil, Layers } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type CourseStatus = "draft" | "active" | "archived";

type Course = {
    id: number;
    title: string;
    category: string;
    modulesCount: number;
    lessonsCount: number;
    status: CourseStatus;
};

/* ================= MOCK DATA ================= */

const initialCourses: Course[] = [
    {
        id: 1,
        title: "React Fundamentals",
        category: "Frontend",
        modulesCount: 6,
        lessonsCount: 24,
        status: "active",
    },
    {
        id: 2,
        title: "Node.js Backend",
        category: "Backend",
        modulesCount: 5,
        lessonsCount: 20,
        status: "draft",
    },
    {
        id: 3,
        title: "Algorithms & Data Structures",
        category: "Computer Science",
        modulesCount: 8,
        lessonsCount: 32,
        status: "archived",
    },
];

const categories = ["Frontend", "Backend", "Computer Science", "DevOps"];

/* ================= PAGE ================= */

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>(initialCourses);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState<CourseStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Course | null>(null);

    const [form, setForm] = useState<Omit<Course, "id" | "modulesCount" | "lessonsCount">>({
        title: "",
        category: "",
        status: "draft",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            title: "",
            category: "",
            status: "draft",
        });
        setOpen(true);
    };

    const openEdit = (course: Course) => {
        setEditing(course);
        setForm({
            title: course.title,
            category: course.category,
            status: course.status,
        });
        setOpen(true);
    };

    const saveCourse = () => {
        if (!form.title || !form.category) return;

        if (editing) {
            setCourses((prev) =>
                prev.map((c) =>
                    c.id === editing.id ? { ...c, ...form } : c
                )
            );
        } else {
            setCourses((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    modulesCount: 0,
                    lessonsCount: 0,
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteCourse = (id: number) => {
        if (!confirm("Course’ni o‘chirishni xohlaysizmi?")) return;
        setCourses((prev) => prev.filter((c) => c.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return courses.filter((c) => {
            const matchSearch =
                c.title.toLowerCase().includes(search.toLowerCase()) ||
                c.category.toLowerCase().includes(search.toLowerCase());

            const matchStatus =
                statusFilter === "all" || c.status === statusFilter;

            return matchSearch && matchStatus;
        });
    }, [courses, search, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Course>[]>(
        () => [
            {
                accessorKey: "title",
                header: "Course",
            },
            {
                accessorKey: "category",
                header: "Category",
            },
            {
                accessorKey: "modulesCount",
                header: "Modules",
                cell: ({ row }) => (
                    <div className="flex items-center gap-1">
                        <Layers size={14} />
                        {row.original.modulesCount}
                    </div>
                ),
            },
            {
                accessorKey: "lessonsCount",
                header: "Lessons",
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => {
                    const map = {
                        draft: "secondary",
                        active: "default",
                        archived: "outline",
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
                            onClick={() => deleteCourse(row.original.id)}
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
                <h1 className="text-2xl font-semibold">Courses</h1>
                <Button onClick={openCreate}>Add Course</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search by title or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

               <AppSelect/>
            </div>

            {/* TABLE */}
            <AppTable
                title="Courses list"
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
                            {editing ? "Edit Course" : "Add Course"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label>Course title</Label>
                            <Input
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Category</Label>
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
                        <Button onClick={saveCourse}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
