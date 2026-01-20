export  type Role = "admin" | "teacher" | "student";

export type Lesson = {
    id: number;
    title: string;
    group: string;
    teacher: string;
    time: string;
    status: "upcoming" | "completed" | "cancelled";
};