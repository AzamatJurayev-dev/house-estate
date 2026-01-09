import { Card, Drawer, Select, Input, Divider, Tag } from "antd";
import { useState } from "react";
import dayjs from "dayjs";

type Status = "free" | "reserved" | "sold" | "inactive";

type Apartment = {
    id: number;
    floor: number;
    column: number;
    number: number;
    rooms: number;
    area: number;
    pricePerM2: number;
    status: Status;
    reservation?: {
        by: string;
        until: string;
    };
};

const apartmentsMock: Apartment[] = [
    ...Array.from({ length: 12 }, (_, i) => {
        const floor = 12 - i;
        return [1, 2, 3].map((col) => ({
            id: floor * 10 + col,
            floor,
            column: col,
            number: floor * 100 + col,
            rooms: 2,
            area: 60,
            pricePerM2: 9000000,
            status: "free" as Status,
        }));
    }).flat(),
];

const statusStyle: Record<Status, string> = {
    free: "border-green-400 bg-green-50 text-green-700",
    reserved: "border-yellow-400 bg-yellow-50 text-yellow-700",
    sold: "border-red-400 bg-red-50 text-red-700",
    inactive: "border-gray-300 bg-gray-100 text-gray-400",
};

const ApartmentsPage = () => {
    const [apartments, setApartments] = useState(apartmentsMock);
    const [selected, setSelected] = useState<Apartment | null>(null);

    const floors = Array.from(
        new Set(apartments.map((a) => a.floor))
    ).sort((a, b) => b - a);

    const columns = [1, 2, 3];

    const getApartment = (floor: number, col: number) =>
        apartments.find(
            (a) => a.floor === floor && a.column === col
        );

    return (
        <Card title="Uylar (Shaxmatka)">
            {/* ===== HEADER ===== */}
            <div className="mb-4 flex gap-4 text-sm">
                <Tag color="green">Bo‘sh</Tag>
                <Tag color="gold">Band</Tag>
                <Tag color="red">Sotilgan</Tag>
                <Tag>Faol emas</Tag>
            </div>

            {/* ===== SHAXMATKA GRID ===== */}
            <div className="grid grid-cols-[80px_repeat(3,1fr)] gap-3">
                <div />
                {columns.map((c) => (
                    <div
                        key={c}
                        className="text-center font-medium text-sm"
                    >
                        № {c}
                    </div>
                ))}

                {floors.map((floor) => (
                    <>
                        {/* FLOOR */}
                        <div className="flex items-center justify-center font-medium text-sm">
                            {floor}
                        </div>

                        {columns.map((col) => {
                            const apt = getApartment(floor, col);
                            if (!apt) return <div key={col} />;

                            return (
                                <div
                                    key={apt.id}
                                    onClick={() => setSelected(apt)}
                                    className={`cursor-pointer rounded-lg border p-3 text-xs transition hover:shadow ${statusStyle[apt.status]}`}
                                >
                                    <div className="text-sm font-semibold mb-1">
                                        {apt.number}
                                    </div>
                                    <div>{apt.rooms} xonali</div>
                                    <div>{apt.area} m²</div>
                                    <div className="font-medium mt-1">
                                        {(apt.area * apt.pricePerM2).toLocaleString()} so‘m
                                    </div>
                                </div>
                            );
                        })}
                    </>
                ))}
            </div>

            <Drawer
                open={!!selected}
                width={420}
                onClose={() => setSelected(null)}
                title={`Uy #${selected?.number}`}
            >
                {selected && (
                    <>
                        <p>
                            <b>Qavat:</b> {selected.floor}
                        </p>
                        <p>
                            <b>Maydon:</b> {selected.area} m²
                        </p>
                        <p>
                            <b>Narx (1 m²):</b>{" "}
                            {selected.pricePerM2.toLocaleString()} so‘m
                        </p>
                        <p>
                            <b>Jami:</b>{" "}
                            {(selected.area * selected.pricePerM2).toLocaleString()} so‘m
                        </p>

                        <Divider />

                        <label className="text-sm font-medium">
                            Holat
                        </label>
                        <Select
                            className="w-full mt-1"
                            value={selected.status}
                            onChange={(v) =>
                                setApartments((prev) =>
                                    prev.map((a) =>
                                        a.id === selected.id
                                            ? { ...a, status: v }
                                            : a
                                    )
                                )
                            }
                            options={[
                                { value: "free", label: "Bo‘sh" },
                                { value: "reserved", label: "Band" },
                                { value: "sold", label: "Sotilgan" },
                                { value: "inactive", label: "Faol emas" },
                            ]}
                        />

                        <Divider />

                        <label className="text-sm font-medium">
                            Bron qilish
                        </label>
                        <Input
                            placeholder="Kim uchun"
                            onPressEnter={(e) =>
                                setApartments((prev) =>
                                    prev.map((a) =>
                                        a.id === selected.id
                                            ? {
                                                ...a,
                                                status: "reserved",
                                                reservation: {
                                                    by: (e.target as any).value,
                                                    until: dayjs()
                                                        .add(2, "hour")
                                                        .toISOString(),
                                                },
                                            }
                                            : a
                                    )
                                )
                            }
                        />
                    </>
                )}
            </Drawer>
        </Card>
    );
};

export default ApartmentsPage;
