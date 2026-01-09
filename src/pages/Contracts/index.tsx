import {
    Card,
    Table,
    Button,
    Modal,
    Form,
    InputNumber,
    Select,
    Divider,
    Tag,
} from "antd";
import { useState } from "react";
import dayjs from "dayjs";

/* ================= TYPES ================= */

type Currency = "UZS" | "USD";

type ContractStatus =
    | "draft"
    | "active"
    | "completed"
    | "cancelled";

type Contract = {
    id: number;
    clientName: string;
    apartment: string;
    totalPrice: number;
    downPayment: number;
    months: number;
    currency: Currency;
    status: ContractStatus;
    createdAt: string;
    schedule: {
        month: number;
        amount: number;
    }[];
};

/* ================= MOCK DATA ================= */

const initialContracts: Contract[] = [
    {
        id: 1,
        clientName: "Aliyev Jahongir",
        apartment: "NRG A / 3-qavat / 12-uy",
        totalPrice: 120000000,
        downPayment: 20000000,
        months: 12,
        currency: "UZS",
        status: "active",
        createdAt: dayjs().toISOString(),
        schedule: [],
    },
];

/* ================= HELPERS ================= */

const generateSchedule = (
    total: number,
    down: number,
    months: number
) => {
    const rest = total - down;
    const perMonth = Math.round(rest / months);

    return Array.from({ length: months }).map((_, i) => ({
        month: i + 1,
        amount: perMonth,
    }));
};

const statusColor: Record<ContractStatus, string> = {
    draft: "blue",
    active: "green",
    completed: "gold",
    cancelled: "red",
};

/* ================= PAGE ================= */

const ContractsPage = () => {
    const [contracts, setContracts] =
        useState<Contract[]>(initialContracts);

    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();

    /* ===== CREATE CONTRACT ===== */
    const createContract = () => {
        const v = form.getFieldsValue();

        const schedule = generateSchedule(
            v.totalPrice,
            v.downPayment,
            v.months
        );

        const newContract: Contract = {
            id: Date.now(),
            clientName: v.clientName,
            apartment: v.apartment,
            totalPrice: v.totalPrice,
            downPayment: v.downPayment,
            months: v.months,
            currency: v.currency,
            status: "active",
            createdAt: dayjs().toISOString(),
            schedule,
        };

        setContracts([...contracts, newContract]);
        setOpen(false);
        form.resetFields();
    };

    return (
        <Card
            title="Shartnomalar"
            extra={
                <Button type="primary" onClick={() => setOpen(true)}>
                    + Shartnoma tuzish
                </Button>
            }
        >
            {/* ================= TABLE ================= */}
            <Table
                rowKey="id"
                dataSource={contracts}
                columns={[
                    {
                        title: "Klient",
                        dataIndex: "clientName",
                    },
                    {
                        title: "Uy",
                        dataIndex: "apartment",
                    },
                    {
                        title: "Umumiy summa",
                        render: (_, r) =>
                            `${r.totalPrice.toLocaleString()} ${r.currency}`,
                    },
                    {
                        title: "Holat",
                        render: (_, r) => (
                            <Tag color={statusColor[r.status]}>
                                {r.status}
                            </Tag>
                        ),
                    },
                    {
                        title: "Sana",
                        render: (_, r) =>
                            dayjs(r.createdAt).format("DD.MM.YYYY"),
                    },
                ]}
            />

            {/* ================= CREATE MODAL ================= */}
            <Modal
                title="Yangi shartnoma"
                open={open}
                onOk={createContract}
                onCancel={() => setOpen(false)}
            >
                <Form layout="vertical" form={form}>
                    <Form.Item name="clientName" label="Klient">
                        <Select
                            options={[
                                {
                                    value: "Aliyev Jahongir",
                                    label: "Aliyev Jahongir",
                                },
                                {
                                    value: "Karimova Dilnoza",
                                    label: "Karimova Dilnoza",
                                },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item name="apartment" label="Uy">
                        <Select
                            options={[
                                {
                                    value: "NRG A / 3-qavat / 12-uy",
                                    label: "NRG A / 3-qavat / 12-uy",
                                },
                                {
                                    value: "NRG B / 5-qavat / 21-uy",
                                    label: "NRG B / 5-qavat / 21-uy",
                                },
                            ]}
                        />
                    </Form.Item>

                    <Divider />

                    <Form.Item name="totalPrice" label="Umumiy narx">
                        <InputNumber
                            className="w-full"
                            min={0}
                            formatter={(v) =>
                                `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
                            }
                        />
                    </Form.Item>

                    <Form.Item
                        name="downPayment"
                        label="Boshlang‘ich to‘lov"
                    >
                        <InputNumber className="w-full" min={0} />
                    </Form.Item>

                    <Form.Item name="months" label="Bo‘lib to‘lash (oy)">
                        <InputNumber className="w-full" min={1} />
                    </Form.Item>

                    <Form.Item name="currency" label="Valyuta">
                        <Select
                            options={[
                                { value: "UZS", label: "UZS" },
                                { value: "USD", label: "USD" },
                            ]}
                        />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    );
};

export default ContractsPage;
