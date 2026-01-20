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
import { Trash2, Pencil, ClipboardList } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type TestStatus = "draft" | "active" | "archived";

type Test = {
    id: number;
    title: string;
    course: string;
    questionsCount: number;
    assignedGroup?: string;
    status: TestStatus;
};

/* ================= MOCK DATA ================= */

const initialTests: Test[] = [
    {
        id: 1,
        title: "React Basics Test",
        course: "React Fundamentals",
        questionsCount: 20,
        assignedGroup: "Frontend A",
        statusखन: "active",
    },
    {
        id: 2,
        title: "Node.js Intro Quiz",
        course: "Node.js Backend",
        questionsCount: 15,
        assignedGroup: undefined,
        status: "draft",
    },
    {
        id: 3,
        title: "Algorithms Mid Test",
        course: "Algorithms & Data Structures",
        questionsCount: 30,
        assignedGroup: "CS-1",
        status: "archived",
    },
];

const courses = [
    "React Fundamentals",
    "Node.js Backend",
    "Algorithms & Data Structures",
];

const groups = ["Frontend A", "Backend B", "CS-1"];

/* ================= PAGE ================= */

export default function TestsPage() {
    const [tests, setTests] = useState<Test[]>(initialTests);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState<TestStatus | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<Test | null>(null);

    const [form, setForm] = useState<Omit<Test, "id" | "questionsCount">>({
        title: "",
        course: "",
        assignedGroup: undefined,
        status: "draft",
    });

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setForm({
            title: "",
            course: "",
            assignedGroup: undefined,
            status: "draft",
        });
        setOpen(true);
    };

    const openEdit = (test: Test) => {
        setEditing(test);
        setForm({
            title: test.title,
            course: test.course,
            assignedGroup: test.assignedGroup,
            status: test.status,
        });
        setOpen(true);
    };

    const saveTest = () => {
        if (!form.title || !form.course) return;

        if (editing) {
            setTests((prev) =>
                prev.map((t) =>
                    t.id === editing.id ? { ...t, ...form } : t
                )
            );
        } else {
            setTests((prev) => [
                ...prev,
                {
                    id: Date.now(),
                    questionsCount: Math.floor(Math.random() * 30) + 5,
                    ...form,
                },
            ]);
        }

        setOpen(false);
    };

    const deleteTest = (id: number) => {
        if (!confirm("Test’ni o‘chirishni xohlaysizmi?")) return;
        setTests((prev) => prev.filter((t) => t.id !== id));
    };

    /* ================= FILTER ================= */

    const filteredData = useMemo(() => {
        return tests.filter((t) => {
            const matchSearch =
                t.title.toLowerCase().includes(search.toLowerCase()) ||
                t.course.toLowerCase().includes(search.toLowerCase());

            const matchStatus =
                statusFilter === "all" || t.status === statusFilter;

            return matchSearch && matchStatus;
        });
    }, [tests, search, statusFilter]);

    /* ================= TABLE ================= */

    const columns = useMemo<ColumnDef<Test>[]>(
        () => [
            {
                accessorKey: "title",
                header: "Test",
            },
            {
                accessorKey: "course",
                header: "Course",
            },
            {
                accessorKey: "questionsCount",
                header: "Questions",
                cell: ({ row }) => (
                    <div className="flex items-center gap-1">
                        <ClipboardList size={14} />
                        {row.original.questionsCount}
                    </div>
                ),
            },
            {
                accessorKey: "assignedGroup",
                header: "Assigned Group",
                cell: ({ row }) =>
                    row.original.assignedGroup ? (
                        <Badge variant="outline">
                            {row.original.assignedGroup}
                        </Badge>
                    ) : (
                        <span className="text-xs text-muted-foreground">
              Not assigned
            </span>
                    ),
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
                            onClick={() => deleteTest(row.original.id)}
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
                <h1 className="text-2xl font-semibold">Tests</h1>
                <Button onClick={openCreate}>Add Test</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
                <Input
                    placeholder="Search by test or course..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-xs"
                />

                <AppSelect/>
            </div>

            {/* TABLE */}
            <AppTable
                title="Tests list"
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
                            {editing ? "Edit Test" : "Add Test"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        <div>
                            <Label>Test title</Label>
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
                            <Label>Assign to group</Label>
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
                        <Button onClick={saveTest}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
