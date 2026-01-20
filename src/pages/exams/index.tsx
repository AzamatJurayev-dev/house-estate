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
import { Trash2, Pencil, Timer, BarChart3 } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type ExamStatus = "scheduled" | "ongoing" | "completed";

type Exam = {
    id: number;
    title: string;
    course: string;
    group: string;
    timeLimit: number; // minutes
    status: ExamStatus;
    results: {
        avgScore: number;
        passed: number;
        failed: number;
    };
};

/* ================= MOCK DATA ================= */

const initialExams: Exam[] = [
    {
        id: 1,
        title: "React Final Exam",
        course: "React Fundamentals",
        group: "Frontend A",
        timeLimit: 90,
        status: "completed",
        results: {
            avgScore: 82,
            passed: 15,
            failed: 3,
        },
    },
    {
        id: 2,
        title: "Node.js Mid Exam",
        course: "Node.js Backend",
        group: "Backend B",
        timeLimit: 60,
        status: "scheduled",
        results: {
            avgScore: 0,
            passed: 0,
            failed: 0,
        },
    },
    {
        id: 3,
        title: "Algorithms Exam",
        course: "Algorithms & Data Structures",
        group: "CS-1",
        timeLimit: 120,
        status: "ongoing",
        results: {
            avgScore: 0,
            passed: 0,
            failed: 0,
        },
    },
];

const courses = [
    "React Fundamentals",
    "Node.js Backend",
    "Algorithms & Data Structures",
];

const groups = ["Frontend A", "Backend B", "CS-1"];

/* ================= PAGE ================= */

export default function ExamsPage() {
    const [exams, setExams] = useState<Exam[]>(initialExams);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState<ExamStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Exam | null>(null);

    const [form, setForm] = useState<Omit<Exam, "id" | "results">>({
        title: "",
        course: "",
        group: "",
        timeLimit: 60,
        status: "scheduled",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            title: "",
            course: "",
            group: "",
            timeLimit: 60,
            status: "scheduled",
        });
        setOpen(true);
    };

    const openEdit = (exam: Exam) => {
        setEditing(exam);
        setForm({
            title: exam.title,
            course: exam.course,
            group: exam.group,
            timeLimit: exam.timeLimit,
            status: exam.status,
        });
        setOpen(true);
    };

    const saveExam = () => {
        if (!form.title || !form.course || !form.group) return;

        if (editing) {
            setExams((prev) =>
                prev.map((e) =>
                    e.id === editing.id ? { ...e, ...form } : e
                )
            );
        } else {
            setExams((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    results: { avgScore: 0, passed: 0, failed: 0 },
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteExam = (id: number) => {
        if (!confirm("Exam’ni o‘chirishni xohlaysizmi?")) return;
        setExams((prev) => prev.filter((e) => e.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return exams.filter((e) => {
            const matchSearch =
                e.title.toLowerCase().includes(search.toLowerCase()) ||
                e.course.toLowerCase().includes(search.toLowerCase());

            const matchStatus =
                statusFilter === "all" || e.status === statusFilter;

            return matchSearch && matchStatus;
        });
    }, [exams, search, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Exam>[]>(
        () => [
            {
                accessorKey: "title",
                header: "Exam",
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
                accessorKey: "timeLimit",
                header: "Time limit",
                cell: ({ row }) => (
                    <div className="flex items-center gap-1">
                        <Timer size={14} />
                        {row.original.timeLimit} min
                    </div>
                ),
            },
            {
                accessorKey: "results",
                header: "Results",
                cell: ({ row }) => {
                    const r = row.original.results;
                    return row.original.status === "completed" ? (
                        <div className="text-sm">
                            <div className="flex items-center gap-1">
                                <BarChart3 size={14} />
                                Avg: {r.avgScore}%
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Passed: {r.passed} / Failed: {r.failed}
                            </p>
                        </div>
                    ) : (
                        <span className="text-xs text-muted-foreground">
              Not available
            </span>
                    );
                },
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({ row }) => {
                    const map = {
                        scheduled: "secondary",
                        ongoing: "default",
                        completed: "outline",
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
                            onClick={() => deleteExam(row.original.id)}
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
                <h1 className="text-2xl font-semibold">Exams</h1>
                <Button onClick={openCreate}>Add Exam</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search by exam or course..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

               <AppSelect/>
            </div>

            {/* TABLE */}
            <AppTable
                title="Exams list"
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
                            {editing ? "Edit Exam" : "Add Exam"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label>Exam title</Label>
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
                            <Label>Time limit (minutes)</Label>
                            <Input
                                type="number"
                                value={form.timeLimit}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        timeLimit: Number(e.target.value),
                                    })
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
                        <Button onClick={saveExam}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
