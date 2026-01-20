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
import { Trash2, Pencil, CheckCircle2, XCircle } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type LessonStatus = "scheduled" | "completed" | "cancelled";

type Lesson = {
    id: number;
    title: string;
    course: string;
    group: string;
    teacher: string;
    date: string;
    attendance: {
        present: number;
        total: number;
    };
    status: LessonStatus;
};

/* ================= MOCK DATA ================= */

const initialLessons: Lesson[] = [
    {
        id: 1,
        title: "React Hooks",
        course: "React Fundamentals",
        group: "Frontend A",
        teacher: "Azamat Jurayev",
        date: "2026-01-10 09:00",
        attendance: { present: 16, total: 18 },
        status: "completed",
    },
    {
        id: 2,
        title: "Node.js Intro",
        course: "Node.js Backend",
        group: "Backend B",
        teacher: "John Doe",
        date: "2026-01-11 11:00",
        attendance: { present: 0, total: 14 },
        status: "scheduled",
    },
    {
        id: 3,
        title: "Algorithms – Sorting",
        course: "Algorithms & Data Structures",
        group: "CS-1",
        teacher: "Jane Smith",
        date: "2026-01-12 14:00",
        attendance: { present: 0, total: 22 },
        status: "cancelled",
    },
];

const courses = [
    "React Fundamentals",
    "Node.js Backend",
    "Algorithms & Data Structures",
];

const groups = ["Frontend A", "Backend B", "CS-1"];

/* ================= PAGE ================= */

export default function LessonsPage() {
    const [lessons, setLessons] = useState<Lesson[]>(initialLessons);
    const [search, setSearch] = useState("");
    const [courseFilter, setCourseFilter] = useState<string | "all">("all");
    const [groupFilter, setGroupFilter] = useState<string | "all">("all");
    const [statusFilter, setStatusFilter] =
        useState<LessonStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Lesson | null>(null);

    const [form, setForm] = useState<Omit<Lesson, "id" | "attendance">>({
        title: "",
        course: "",
        group: "",
        teacher: "",
        date: "",
        status: "scheduled",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            title: "",
            course: "",
            group: "",
            teacher: "",
            date: "",
            status: "scheduled",
        });
        setOpen(true);
    };

    const openEdit = (lesson: Lesson) => {
        setEditing(lesson);
        setForm({
            title: lesson.title,
            course: lesson.course,
            group: lesson.group,
            teacher: lesson.teacher,
            date: lesson.date,
            status: lesson.status,
        });
        setOpen(true);
    };

    const saveLesson = () => {
        if (!form.title || !form.course || !form.group || !form.teacher) return;

        if (editing) {
            setLessons((prev) =>
                prev.map((l) =>
                    l.id === editing.id
                        ? { ...l, ...form }
                        : l
                )
            );
        } else {
            setLessons((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    attendance: { present: 0, total: 0 },
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteLesson = (id: number) => {
        if (!confirm("Lesson’ni o‘chirishni xohlaysizmi?")) return;
        setLessons((prev) => prev.filter((l) => l.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return lessons.filter((l) => {
            const matchSearch =
                l.title.toLowerCase().includes(search.toLowerCase()) ||
                l.teacher.toLowerCase().includes(search.toLowerCase());

            const matchCourse =
                courseFilter === "all" || l.course === courseFilter;
            const matchGroup =
                groupFilter === "all" || l.group === groupFilter;
            const matchStatus =
                statusFilter === "all" || l.status === statusFilter;

            return matchSearch && matchCourse && matchGroup && matchStatus;
        });
    }, [lessons, search, courseFilter, groupFilter, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Lesson>[]>(
        () => [
            {
                accessorKey: "title",
                header: "Lesson",
            },
            {
                accessorKey: "course",
                header: "Course",
            },
            {
                accessorKey: "group",
                header: "Group",
            },
            {
                accessorKey: "teacher",
                header: "Teacher",
            },
            {
                accessorKey: "date",
                header: "Date & Time",
            },
            {
                id: "attendance",
                header: "Attendance",
                cell: ({ row }) => {
                    const { present, total } = row.original.attendance;
                    return (
                        <span className="text-sm">
              {present}/{total}
            </span>
                    );
                },
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => {
                    const status = row.original.status;
                    const map = {
                        scheduled: "secondary",
                        completed: "default",
                        cancelled: "destructive",
                    } as const;

                    return (
                        <div className="flex items-center gap-1">
                            {status === "completed" && <CheckCircle2 size={14} />}
                            {status === "cancelled" && <XCircle size={14} />}
                            <Badge variant={map[status]}>{status}</Badge>
                        </div>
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
                            onClick={() => deleteLesson(row.original.id)}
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
                <h1 className="text-2xl font-semibold">Lessons</h1>
                <Button onClick={openCreate}>Add Lesson</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search by title or teacher..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

               <AppSelect/>

                <AppSelect/>

                <AppSelect/>
            </div>

            {/* TABLE */}
            <AppTable
                title="Lessons list"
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
                            {editing ? "Edit Lesson" : "Add Lesson"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label>Lesson title</Label>
                            <Input
                                value={form.title}
                                onChange={(e) =>
                                    setForm({ ...form, title: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Course</Label>
                            <AppSelect/>
                        </div>

                        <div>
                            <Label>Group</Label>
                            <AppSelect/>
                        </div>

                        <div>
                            <Label>Teacher</Label>
                            <Input
                                value={form.teacher}
                                onChange={(e) =>
                                    setForm({ ...form, teacher: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Date & Time</Label>
                            <Input
                                type="datetime-local"
                                value={form.date}
                                onChange={(e) =>
                                    setForm({ ...form, date: e.target.value })
                                }
                            />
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
                        <Button onClick={saveLesson}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
