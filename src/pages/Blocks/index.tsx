import { Card, Form, InputNumber, Button, Divider, Tag } from "antd";
import { useState } from "react";

type Apartment = {
    id: number;
    floor: number;
    number: number;
    status: "free" | "reserved" | "sold";
};

const statusColor = {
    free: "green",
    reserved: "gold",
    sold: "red",
};

const BlocksPage = () => {
    const [apartments, setApartments] = useState<Apartment[]>([]);

    const generate = (values: any) => {
        const result: Apartment[] = [];
        let id = 1;

        for (let f = 1; f <= values.floors; f++) {
            for (let n = 1; n <= values.perFloor; n++) {
                result.push({
                    id: id++,
                    floor: f,
                    number: n,
                    status: "free",
                });
            }
        }

        setApartments(result);
    };

    const floors = [...new Set(apartments.map((a) => a.floor))].sort(
        (a, b) => b - a
    );

    return (
        <Card title="Blok yaratish (uy generatsiyasi)">
            {/* FORM */}
            <Form layout="inline" onFinish={generate}>
                <Form.Item
                    name="floors"
                    label="Qavatlar"
                    rules={[{ required: true }]}
                >
                    <InputNumber min={1} />
                </Form.Item>

                <Form.Item
                    name="perFloor"
                    label="Har qavatda uylar"
                    rules={[{ required: true }]}
                >
                    <InputNumber min={1} />
                </Form.Item>

                <Button type="primary" htmlType="submit">
                    Generatsiya
                </Button>
            </Form>

            {/* PREVIEW */}
            {apartments.length > 0 && (
                <>
                    <Divider />

                    <h3 className="mb-3 font-semibold">
                        Generatsiya qilingan qavatlar
                    </h3>

                    <div className="space-y-4">
                        {floors.map((floor) => (
                            <div key={floor}>
                                <div className="mb-2 font-medium">
                                    {floor}-qavat
                                </div>

                                <div className="grid grid-cols-8 gap-2">
                                    {apartments
                                        .filter((a) => a.floor === floor)
                                        .map((apt) => (
                                            <Tag
                                                key={apt.id}
                                                color={statusColor[apt.status]}
                                                className="text-center py-1"
                                            >
                                                {apt.number}
                                            </Tag>
                                        ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </Card>
    );
};

export default BlocksPage;
