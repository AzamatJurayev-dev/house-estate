import {useMemo, useState} from "react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {AppTable} from "@/components/AppTable";
import type {ColumnDef} from "@tanstack/react-table";
import {Badge} from "@/components/ui/badge";
import type {Lesson, Role} from "@/pages/dashboard/types";


export default function DashboardPage() {
    // mock role (keyin authdan keladi)
    const [role] = useState<Role>("admin");

    /* ---------------- MOCK DATA ---------------- */

    const stats = {
        admin: [
            {title: "Students", value: 320},
            {title: "Teachers", value: 18},
            {title: "Groups", value: 24},
            {title: "Courses", value: 12},
        ],
        teacher: [
            {title: "My Groups", value: 4},
            {title: "Students", value: 68},
            {title: "Today Lessons", value: 3},
            {title: "Pending Exams", value: 2},
        ],
        student: [
            {title: "My Courses", value: 3},
            {title: "Lessons Today", value: 2},
            {title: "Completed Tests", value: 14},
            {title: "Average Score", value: "86%"},
        ],
    };

    const lessons: Lesson[] = [
        {
            id: 1,
            title: "React Basics",
            group: "Frontend A",
            teacher: "Azamat J.",
            time: "09:00 - 10:30",
            status: "upcoming",
        },
        {
            id: 2,
            title: "TypeScript",
            group: "Frontend B",
            teacher: "Azamat J.",
            time: "11:00 - 12:30",
            status: "completed",
        },
        {
            id: 3,
            title: "Algorithms",
            group: "CS-1",
            teacher: "John Doe",
            time: "14:00 - 15:30",
            status: "cancelled",
        },
    ];

    /* ---------------- TABLE ---------------- */

    const columns = useMemo<ColumnDef<Lesson>[]>(
        () => [
            {
                accessorKey: "title",
                header: "Lesson",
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
                accessorKey: "time",
                header: "Time",
            },
            {
                accessorKey: "status",
                header: "Status",
                cell: ({row}) => {
                    const status = row.original.status;
                    const map = {
                        upcoming: "secondary",
                        completed: "default",
                        cancelled: "destructive",
                    } as const;

                    return <Badge variant={map[status]}>{status}</Badge>;
                },
            },
        ],
        []
    );

    /* ---------------- UI ---------------- */

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <Button variant="outline">Today</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {stats[role].map((item) => (
                    <Card key={item.title} className="rounded-2xl">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm text-muted-foreground">
                                {item.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-2xl font-bold">{item.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <AppTable
                        title="Today Lessons"
                        data={lessons}
                        columns={columns}
                        pagination={{
                            currentPage: 1,
                            pageSize: 5,
                            total: lessons.length,
                            onPageChange: () => {
                            },
                            onPageSizeChange: () => {
                            },
                        }}
                    />
                </div>

                {/* SIDE PANEL */}
                <Card className="rounded-2xl">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {role === "admin" && (
                            <>
                                <Button className="w-full">Add Student</Button>
                                <Button variant="outline" className="w-full">
                                    Create Group
                                </Button>
                                <Button variant="secondary" className="w-full">
                                    Add Course
                                </Button>
                            </>
                        )}

                        {role === "teacher" && (
                            <>
                                <Button className="w-full">Add Lesson</Button>
                                <Button variant="outline" className="w-full">
                                    Create Test
                                </Button>
                            </>
                        )}

                        {role === "student" && (
                            <>
                                <Button className="w-full">Join Lesson</Button>
                                <Button variant="outline" className="w-full">
                                    View Results
                                </Button>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
