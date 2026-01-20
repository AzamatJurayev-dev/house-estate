import type {Payment} from "@/components/AppTable";

export const payments: Payment[] = Array.from({length: 10}, (_, i) => ({
    id: i + 1,
    amount: 1 + 1000,
    email: `rundemail.com${i + 1}`,
    status: "pending",
}));

export const options = [
    {value: "all", label: "Все"},
    {value: "Выезд", label: "Выезд"},
    {value: "Заезд", label: "Заезд"},
];