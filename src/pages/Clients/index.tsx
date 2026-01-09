import {
    Card,
    Table,
    Button,
    Modal,
    Form,
    Input,
    Drawer,
    Select,
    Tag,
    Divider,
} from "antd";
import { useState } from "react";
import dayjs from "dayjs";

/* ================= TYPES ================= */

type ClientStatus =
    | "lead"
    | "reserved"
    | "contracted"
    | "completed"
    | "archived";

type ClientSource =
    | "instagram"
    | "telegram"
    | "referral"
    | "other";

type Client = {
    id: number;
    firstName: string;
    lastName: string;
    phones: string[];
    passport: string;
    pinfl: string;
    address: {
        region: string;
        city: string;
        street: string;
    };
    status: ClientStatus;
    source: ClientSource;
    note?: string;
    lastContactAt?: string;
    history: {
        date: string;
        action: string;
    }[];
};

/* ================= MOCK ================= */

const initialClients: Client[] = [
    {
        id: 1,
        firstName: "Jahongir",
        lastName: "Aliyev",
        phones: ["+998901234567"],
        passport: "AA1234567",
        pinfl: "12345678901234",
        address: {
            region: "Toshkent",
            city: "Toshkent",
            street: "Yunusobod",
        },
        status: "lead",
        source: "instagram",
        note: "Kredit bilan qiziqmoqda",
        lastContactAt: dayjs().subtract(1, "day").toISOString(),
        history: [
            {
                date: dayjs().subtract(2, "day").toISOString(),
                action: "Klient tizimga qo‘shildi",
            },
        ],
    },
];

/* ================= HELPERS ================= */

const statusColor: Record<ClientStatus, string> = {
    lead: "blue",
    reserved: "gold",
    contracted: "purple",
    completed: "green",
    archived: "red",
};

/* ================= PAGE ================= */

const ClientsPage = () => {
    const [clients, setClients] = useState<Client[]>(initialClients);
    const [selected, setSelected] = useState<Client | null>(null);
    const [openModal, setOpenModal] = useState(false);

    const [statusFilter, setStatusFilter] =
        useState<ClientStatus | null>(null);
    const [sourceFilter, setSourceFilter] =
        useState<ClientSource | null>(null);

    const [form] = Form.useForm();

    /* ===== ADD CLIENT ===== */
    const addClient = () => {
        const v = form.getFieldsValue();

        const newClient: Client = {
            id: Date.now(),
            firstName: v.firstName,
            lastName: v.lastName,
            phones: [v.phone],
            passport: v.passport,
            pinfl: v.pinfl,
            address: {
                region: v.region,
                city: v.city,
                street: v.street,
            },
            status: "lead",
            source: v.source,
            note: v.note,
            history: [
                {
                    date: dayjs().toISOString(),
                    action: "Klient qo‘shildi",
                },
            ],
        };

        setClients([...clients, newClient]);
        form.resetFields();
        setOpenModal(false);
    };

    /* ===== FILTER ===== */
    const filteredClients = clients.filter((c) => {
        if (statusFilter && c.status !== statusFilter) return false;
        if (sourceFilter && c.source !== sourceFilter) return false;
        return true;
    });

    return (
        <Card
            title="Klientlar"
            extra={
                <Button type="primary" onClick={() => setOpenModal(true)}>
                    + Klient qo‘shish
                </Button>
            }
        >
            {/* ================= FILTERS ================= */}
            <div className="flex gap-4 mb-4">
                <Select
                    placeholder="Status"
                    allowClear
                    onChange={(v) => setStatusFilter(v)}
                    style={{ width: 180 }}
                    options={[
                        { value: "lead", label: "Lead" },
                        { value: "reserved", label: "Bron qilingan" },
                        { value: "contracted", label: "Shartnoma" },
                        { value: "completed", label: "Yakunlangan" },
                        { value: "archived", label: "Arxiv" },
                    ]}
                />

                <Select
                    placeholder="Manba"
                    allowClear
                    onChange={(v) => setSourceFilter(v)}
                    style={{ width: 180 }}
                    options={[
                        { value: "instagram", label: "Instagram" },
                        { value: "telegram", label: "Telegram" },
                        { value: "referral", label: "Tavsiya" },
                        { value: "other", label: "Boshqa" },
                    ]}
                />
            </div>

            {/* ================= TABLE ================= */}
            <Table
                rowKey="id"
                dataSource={filteredClients}
                onRow={(r) => ({
                    onClick: () => setSelected(r),
                })}
                columns={[
                    {
                        title: "F.I.Sh",
                        render: (_, r) => `${r.lastName} ${r.firstName}`,
                    },
                    {
                        title: "Telefon",
                        render: (_, r) => r.phones.join(", "),
                    },
                    {
                        title: "Status",
                        render: (_, r) => (
                            <Tag color={statusColor[r.status]}>
                                {r.status}
                            </Tag>
                        ),
                    },
                    {
                        title: "Manba",
                        dataIndex: "source",
                    },
                    {
                        title: "Oxirgi aloqa",
                        render: (_, r) =>
                            r.lastContactAt
                                ? dayjs(r.lastContactAt).format("DD.MM.YYYY")
                                : "-",
                    },
                ]}
            />

            {/* ================= CREATE MODAL ================= */}
            <Modal
                title="Yangi klient"
                open={openModal}
                onOk={addClient}
                onCancel={() => setOpenModal(false)}
            >
                <Form layout="vertical" form={form}>
                    <Form.Item name="firstName" label="Ism">
                        <Input />
                    </Form.Item>
                    <Form.Item name="lastName" label="Familiya">
                        <Input />
                    </Form.Item>
                    <Form.Item name="phone" label="Telefon">
                        <Input />
                    </Form.Item>
                    <Form.Item name="passport" label="Passport">
                        <Input />
                    </Form.Item>
                    <Form.Item name="pinfl" label="PINFL">
                        <Input />
                    </Form.Item>

                    <Divider />

                    <Form.Item name="region" label="Viloyat">
                        <Input />
                    </Form.Item>
                    <Form.Item name="city" label="Shahar">
                        <Input />
                    </Form.Item>
                    <Form.Item name="street" label="Manzil">
                        <Input />
                    </Form.Item>

                    <Divider />

                    <Form.Item name="source" label="Manba">
                        <Select
                            options={[
                                { value: "instagram", label: "Instagram" },
                                { value: "telegram", label: "Telegram" },
                                { value: "referral", label: "Tavsiya" },
                                { value: "other", label: "Boshqa" },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item name="note" label="Izoh">
                        <Input.TextArea />
                    </Form.Item>
                </Form>
            </Modal>

            {/* ================= DETAIL DRAWER ================= */}
            <Drawer
                title="Klient ma’lumotlari"
                width={480}
                open={!!selected}
                onClose={() => setSelected(null)}
            >
                {selected && (
                    <>
                        <p>
                            <b>Ism:</b> {selected.firstName}
                        </p>
                        <p>
                            <b>Familiya:</b> {selected.lastName}
                        </p>
                        <p>
                            <b>Telefon:</b> {selected.phones.join(", ")}
                        </p>
                        <p>
                            <b>Manzil:</b>{" "}
                            {`${selected.address.region}, ${selected.address.city}, ${selected.address.street}`}
                        </p>

                        <Divider />

                        <b>Tarix</b>
                        {selected.history.map((h, i) => (
                            <p key={i}>
                                {dayjs(h.date).format("DD.MM.YYYY")} – {h.action}
                            </p>
                        ))}
                    </>
                )}
            </Drawer>
        </Card>
    );
};

export default ClientsPage;
