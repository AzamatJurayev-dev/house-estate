"use client";

import {useMemo, useState} from "react";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Input} from "@/components/ui/input";
import {Download, BarChart3} from "lucide-react";
import AppSelect from "@/components/AppSelect";


type AttendanceReport = {
    group: string;
    attendanceRate: number;
};

type ExamReport = {
    exam: string;
    avgScore: number;
    passed: number;
    failed: number;
};

const attendanceData: AttendanceReport[] = [
    {group: "Frontend A", attendanceRate: 92},
    {group: "Backend B", attendanceRate: 85},
    {group: "CS-1", attendanceRate: 88},
];

const examData: ExamReport[] = [
    {exam: "React Final Exam", avgScore: 82, passed: 15, failed: 3},
    {exam: "Node.js Mid Exam", avgScore: 76, passed: 10, failed: 4},
];

/* ================= PAGE ================= */

export default function ReportsPage() {
    const [period, setPeriod] = useState("monthly");

    const summary = useMemo(() => {
        return {
            avgAttendance:
                attendanceData.reduce((a, b) => a + b.attendanceRate, 0) /
                attendanceData.length,
            avgExamScore:
                examData.reduce((a, b) => a + b.avgScore, 0) / examData.length,
        };
    }, []);

    const exportReport = (type: string) => {
        alert(`Export ${type} report (mock)`);
    };

    return (
        <div className="space-y-6">
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Reports</h1>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => exportReport("PDF")}>
                        <Download size={16} className="mr-2"/> PDF
                    </Button>
                    <Button variant="outline" onClick={() => exportReport("Excel")}>
                        <Download size={16} className="mr-2"/> Excel
                    </Button>
                </div>
            </div>

            {/* FILTER */}
            <div className="flex gap-3">
                <AppSelect />
                <Input type="date"/>
                <Input type="date"/>
            </div>

            {/* SUMMARY */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="rounded-2xl">
                    <CardHeader>
                        <CardTitle>Average Attendance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">
                            {summary.avgAttendance.toFixed(1)}%
                        </p>
                    </CardContent>
                </Card>

                <Card className="rounded-2xl">
                    <CardHeader>
                        <CardTitle>Average Exam Score</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-3xl font-bold">
                            {summary.avgExamScore.toFixed(1)}%
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* ATTENDANCE */}
            <Card className="rounded-2xl">
                <CardHeader>
                    <CardTitle>Attendance by Group</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    {attendanceData.map((a) => (
                        <div
                            key={a.group}
                            className="flex items-center justify-between"
                        >
                            <span>{a.group}</span>
                            <Badge variant="outline">{a.attendanceRate}%</Badge>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* EXAMS */}
            <Card className="rounded-2xl">
                <CardHeader>
                    <CardTitle>Exam Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {examData.map((e) => (
                        <div
                            key={e.exam}
                            className="flex items-center justify-between"
                        >
                            <div>
                                <p className="font-medium">{e.exam}</p>
                                <p className="text-xs text-muted-foreground">
                                    Passed: {e.passed}, Failed: {e.failed}
                                </p>
                            </div>
                            <div className="flex items-center gap-1">
                                <BarChart3 size={14}/>
                                <span>{e.avgScore}%</span>
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
