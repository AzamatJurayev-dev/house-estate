import {
    Card,
    Table,
    Button,
    Modal,
    Form,
    InputNumber,
    Select,
    DatePicker,
    Tag,
    Divider,
} from "antd";
import { useState } from "react";
import dayjs from "dayjs";
import {
    Document,
    Page,
    Text,
    PDFDownloadLink,
} from "@react-pdf/renderer";

/* ================= TYPES ================= */

type PaymentType = "cash" | "card" | "bank";
type Currency = "UZS" | "USD";

type Payment = {
    id: number;
    client: string;
    contract: string;
    amount: number;
    currency: Currency;
    type: PaymentType;
    date: string;
    comment?: string;
};

/* ================= MOCK DATA ================= */

const initialPayments: Payment[] = [
    {
        id: 1,
        client: "Aliyev Jahongir",
        contract: "NRG A / 3-qavat / 12-uy",
        amount: 10000000,
        currency: "UZS",
        type: "cash",
        date: dayjs().subtract(1, "day").toISOString(),
    },
];

/* ================= HELPERS ================= */

const typeLabel: Record<PaymentType, string> = {
    cash: "Naqd",
    card: "Karta",
    bank: "Bank",
};

const typeColor: Record<PaymentType, string> = {
    cash: "green",
    card: "blue",
    bank: "gold",
};

/* ================= PDF ================= */

const ReceiptPDF = ({ p }: { p: Payment }) => (
    <Document>
        <Page style={{ padding: 40 }}>
            <Text>TO‘LOV KVITANSIYASI</Text>

            <Text>Klient: {p.client}</Text>
            <Text>Shartnoma: {p.contract}</Text>
            <Text>
                Summa: {p.amount.toLocaleString()} {p.currency}
            </Text>
            <Text>To‘lov turi: {typeLabel[p.type]}</Text>
            <Text>
                Sana: {dayjs(p.date).format("DD.MM.YYYY")}
            </Text>
        </Page>
    </Document>
);

/* ================= PAGE ================= */

const PaymentsPage = () => {
    const [payments, setPayments] =
        useState<Payment[]>(initialPayments);

    const [open, setOpen] = useState(false);
    const [lastPayment, setLastPayment] =
        useState<Payment | null>(null);

    const [form] = Form.useForm();

    /* ===== ADD PAYMENT ===== */
    const addPayment = () => {
        const v = form.getFieldsValue();

        const newPayment: Payment = {
            id: Date.now(),
            client: v.client,
            contract: v.contract,
            amount: v.amount,
            currency: v.currency,
            type: v.type,
            date: v.date.toISOString(),
            comment: v.comment,
        };

        setPayments([newPayment, ...payments]);
        setLastPayment(newPayment);
        setOpen(false);
        form.resetFields();
    };

    return (
        <Card
            title="To‘lovlar"
            extra={
                <Button type="primary" onClick={() => setOpen(true)}>
                    + To‘lov qabul qilish
                </Button>
            }
        >
            {/* ================= TABLE ================= */}
            <Table
                rowKey="id"
                dataSource={payments}
                columns={[
                    {
                        title: "Klient",
                        dataIndex: "client",
                    },
                    {
                        title: "Shartnoma",
                        dataIndex: "contract",
                    },
                    {
                        title: "Summa",
                        render: (_, r) =>
                            `${r.amount.toLocaleString()} ${r.currency}`,
                    },
                    {
                        title: "To‘lov turi",
                        render: (_, r) => (
                            <Tag color={typeColor[r.type]}>
                                {typeLabel[r.type]}
                            </Tag>
                        ),
                    },
                    {
                        title: "Sana",
                        render: (_, r) =>
                            dayjs(r.date).format("DD.MM.YYYY"),
                    },
                ]}
            />

            {/* ================= CREATE MODAL ================= */}
            <Modal
                title="To‘lov qabul qilish"
                open={open}
                onOk={addPayment}
                onCancel={() => setOpen(false)}
            >
                <Form layout="vertical" form={form}>
                    <Form.Item name="client" label="Klient">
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

                    <Form.Item name="contract" label="Shartnoma">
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

                    <Form.Item name="amount" label="Summa">
                        <InputNumber
                            className="w-full"
                            min={0}
                            formatter={(v) =>
                                `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
                            }
                        />
                    </Form.Item>

                    <Form.Item name="currency" label="Valyuta">
                        <Select
                            options={[
                                { value: "UZS", label: "UZS" },
                                { value: "USD", label: "USD" },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item name="type" label="To‘lov turi">
                        <Select
                            options={[
                                { value: "cash", label: "Naqd" },
                                { value: "card", label: "Karta" },
                                { value: "bank", label: "Bank" },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item name="date" label="Sana">
                        <DatePicker className="w-full" />
                    </Form.Item>

                    <Form.Item name="comment" label="Izoh">
                        <InputNumber.TextArea />
                    </Form.Item>
                </Form>
            </Modal>

            {/* ================= RECEIPT ================= */}
            {lastPayment && (
                <div className="mt-4">
                    <PDFDownloadLink
                        document={<ReceiptPDF p={lastPayment} />}
                        fileName="kvitansiya.pdf"
                    >
                        PDF kvitansiyani yuklab olish
                    </PDFDownloadLink>
                </div>
            )}
        </Card>
    );
};

export default PaymentsPage;
