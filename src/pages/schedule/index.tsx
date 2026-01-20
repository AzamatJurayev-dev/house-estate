import { useMemo, useState } from "react";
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
import { Trash2, Pencil, AlertTriangle } from "lucide-react";
import AppSelect from "@/components/AppSelect";

/* ================= TYPES ================= */

type WeekDay =
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday";

type ScheduleItem = {
    id: number;
    day: WeekDay;
    time: string; // 09:00 - 10:30
    lesson: string;
    group: string;
    teacher: string;
};

/* ================= MOCK DATA ================= */

const days: WeekDay[] = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];

const timeSlots = [
    "08:00 - 09:30",
    "09:45 - 11:15",
    "11:30 - 13:00",
    "14:00 - 15:30",
    "15:45 - 17:15",
];

const groups = ["Frontend A", "Backend B", "CS-1"];
const teachers = ["Azamat Jurayev", "John Doe", "Jane Smith"];

const initialSchedule: ScheduleItem[] = [
    {
        id: 1,
        day: "Monday",
        time: "09:45 - 11:15",
        lesson: "React Hooks",
        group: "Frontend A",
        teacher: "Azamat Jurayev",
    },
    {
        id: 2,
        day: "Wednesday",
        time: "11:30 - 13:00",
        lesson: "Node.js Intro",
        group: "Backend B",
        teacher: "John Doe",
    },
];

/* ================= PAGE ================= */

export default function SchedulePage() {
    const [schedule, setSchedule] =
        useState<ScheduleItem[]>(initialSchedule);

    const [groupFilter, setGroupFilter] = useState<string | "all">(
        "all"
    );
    const [teacherFilter, setTeacherFilter] =
        useState<string | "all">("all");

    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<ScheduleItem | null>(null);
    const [conflict, setConflict] = useState(false);

    const [form, setForm] = useState<Omit<ScheduleItem, "id">>({
        day: "Monday",
        time: "",
        lesson: "",
        group: "",
        teacher: "",
    });

    /* ================= HELPERS ================= */

    const checkConflict = (
        item: Omit<ScheduleItem, "id">,
        excludeId?: number
    ) => {
        return schedule.some(
            (s) =>
                s.id !== excludeId &&
                s.day === item.day &&
                s.time === item.time &&
                (s.teacher === item.teacher || s.group === item.group)
        );
    };

    /* ================= HANDLERS ================= */

    const openCreate = () => {
        setEditing(null);
        setConflict(false);
        setForm({
            day: "Monday",
            time: "",
            lesson: "",
            group: "",
            teacher: "",
        });
        setOpen(true);
    };

    const openEdit = (item: ScheduleItem) => {
        setEditing(item);
        setConflict(false);
        setForm({
            day: item.day,
            time: item.time,
            lesson: item.lesson,
            group: item.group,
            teacher: item.teacher,
        });
        setOpen(true);
    };

    const saveSchedule = () => {
        if (!form.lesson || !form.time || !form.group || !form.teacher)
            return;

        const hasConflict = checkConflict(form, editing?.id);
        setConflict(hasConflict);

        if (hasConflict) return;

        if (editing) {
            setSchedule((prev) =>
                prev.map((s) =>
                    s.id === editing.id ? { ...s, ...form } : s
                )
            );
        } else {
            setSchedule((prev) => [
                ...prev,
                { id: Date.now(), ...form },
            ]);
        }

        setOpen(false);
    };

    const deleteSchedule = (id: number) => {
        if (!confirm("Darsni jadvaldan o‘chirishni xohlaysizmi?"))
            return;
        setSchedule((prev) => prev.filter((s) => s.id !== id));
    };

    /* ================= FILTERED VIEW ================= */

    const filteredSchedule = useMemo(() => {
        return schedule.filter((s) => {
            const matchGroup =
                groupFilter === "all" || s.group === groupFilter;
            const matchTeacher =
                teacherFilter === "all" || s.teacher === teacherFilter;
            return matchGroup && matchTeacher;
        });
    }, [schedule, groupFilter, teacherFilter]);

    /* ================= UI ================= */

    return (
        <div className="space-y-6">
            {/* HEADER */}
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Schedule</h1>
                <Button onClick={openCreate}>Add Lesson</Button>
            </div>

            {/* FILTERS */}
            <div className="flex flex-wrap gap-3">
               <AppSelect />

                <AppSelect />
            </div>

            {/* WEEK GRID */}
            <div className="grid grid-cols-6 gap-4">
                {days.map((day) => (
                    <div key={day} className="space-y-3">
                        <h3 className="font-medium">{day}</h3>

                        {timeSlots.map((time) => {
                            const item = filteredSchedule.find(
                                (s) => s.day === day && s.time === time
                            );

                            return (
                                <div
                                    key={time}
                                    className="border rounded-lg p-3 min-h-[90px] bg-background"
                                >
                                    <p className="text-xs text-muted-foreground">
                                        {time}
                                    </p>

                                    {item ? (
                                        <div className="mt-2 space-y-1">
                                            <p className="font-medium text-sm">
                                                {item.lesson}
                                            </p>
                                            <Badge variant="outline">{item.group}</Badge>
                                            <p className="text-xs text-muted-foreground">
                                                {item.teacher}
                                            </p>

                                            <div className="flex gap-2 mt-2">
                                                <Button
                                                    size="icon"
                                                    variant="outline"
                                                    onClick={() => openEdit(item)}
                                                >
                                                    <Pencil size={14} />
                                                </Button>
                                                <Button
                                                    size="icon"
                                                    variant="destructive"
                                                    onClick={() => deleteSchedule(item.id)}
                                                >
                                                    <Trash2 size={14} />
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-xs text-muted-foreground mt-2">
                                            Empty
                                        </p>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>

            {/* MODAL */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {editing ? "Edit Schedule" : "Add Lesson to Schedule"}
                        </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-4">
                        {conflict && (
                            <div className="flex items-center gap-2 text-sm text-red-500">
                                <AlertTriangle size={16} />
                                Teacher yoki group bu vaqtda band
                            </div>
                        )}

                        <div>
                            <Label>Day</Label>
                            <AppSelect />
                        </div>

                        <div>
                            <Label>Time</Label>
                            <AppSelect />
                        </div>

                        <div>
                            <Label>Lesson title</Label>
                            <Input
                                value={form.lesson}
                                onChange={(e) =>
                                    setForm({ ...form, lesson: e.target.value })
                                }
                            />
                        </div>

                        <div>
                            <Label>Group</Label>
                            <AppSelect />
                        </div>

                        <div>
                            <Label>Teacher</Label>
                            <AppSelect />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button onClick={saveSchedule}>
                            {editing ? "Save" : "Create"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
