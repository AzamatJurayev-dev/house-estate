import {
    Card,
    Form,
    Input,
    InputNumber,
    Switch,
    Select,
    Button,
    Divider,
} from "antd";
import { useThemeStore } from "../../store/theme.store";
import { useState } from "react";

/* ================= PAGE ================= */

const SettingsPage = () => {
    const { dark, toggle } = useThemeStore();

    const [company, setCompany] = useState({
        name: "NRG Development",
        currency: "UZS",
        defaultPrice: 900,
    });

    const [contract, setContract] = useState({
        downPaymentPercent: 20,
        maxMonths: 24,
        penaltyPercent: 0.1,
    });

    const [payment, setPayment] = useState({
        allowedTypes: ["cash", "card", "bank"],
        usdRate: 12500,
    });

    return (
        <div className="space-y-6">
            {/* ================= COMPANY ================= */}
            <Card title="Umumiy sozlamalar">
                <Form layout="vertical">
                    <Form.Item label="Kompaniya nomi">
                        <Input
                            value={company.name}
                            onChange={(e) =>
                                setCompany({ ...company, name: e.target.value })
                            }
                        />
                    </Form.Item>

                    <Form.Item label="Default valyuta">
                        <Select
                            value={company.currency}
                            onChange={(v) =>
                                setCompany({ ...company, currency: v })
                            }
                            options={[
                                { value: "UZS", label: "UZS" },
                                { value: "USD", label: "USD" },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item label="1 m² default narx">
                        <InputNumber
                            className="w-full"
                            value={company.defaultPrice}
                            onChange={(v) =>
                                setCompany({
                                    ...company,
                                    defaultPrice: v || 0,
                                })
                            }
                        />
                    </Form.Item>

                    <Divider />

                    <Form.Item label="Dark mode">
                        <Switch checked={dark} onChange={toggle} />
                    </Form.Item>
                </Form>
            </Card>

            {/* ================= CONTRACT ================= */}
            <Card title="Shartnoma sozlamalari">
                <Form layout="vertical">
                    <Form.Item label="Boshlang‘ich to‘lov (%)">
                        <InputNumber
                            className="w-full"
                            value={contract.downPaymentPercent}
                            onChange={(v) =>
                                setContract({
                                    ...contract,
                                    downPaymentPercent: v || 0,
                                })
                            }
                        />
                    </Form.Item>

                    <Form.Item label="Maksimal bo‘lib to‘lash (oy)">
                        <InputNumber
                            className="w-full"
                            value={contract.maxMonths}
                            onChange={(v) =>
                                setContract({
                                    ...contract,
                                    maxMonths: v || 0,
                                })
                            }
                        />
                    </Form.Item>

                    <Form.Item label="Penya (%) / kun">
                        <InputNumber
                            className="w-full"
                            value={contract.penaltyPercent}
                            step={0.01}
                            onChange={(v) =>
                                setContract({
                                    ...contract,
                                    penaltyPercent: v || 0,
                                })
                            }
                        />
                    </Form.Item>
                </Form>
            </Card>

            {/* ================= PAYMENT ================= */}
            <Card title="To‘lov sozlamalari">
                <Form layout="vertical">
                    <Form.Item label="Ruxsat etilgan to‘lov turlari">
                        <Select
                            mode="multiple"
                            value={payment.allowedTypes}
                            onChange={(v) =>
                                setPayment({ ...payment, allowedTypes: v })
                            }
                            options={[
                                { value: "cash", label: "Naqd" },
                                { value: "card", label: "Karta" },
                                { value: "bank", label: "Bank" },
                            ]}
                        />
                    </Form.Item>

                    <Form.Item label="USD kursi (mock)">
                        <InputNumber
                            className="w-full"
                            value={payment.usdRate}
                            onChange={(v) =>
                                setPayment({
                                    ...payment,
                                    usdRate: v || 0,
                                })
                            }
                        />
                    </Form.Item>
                </Form>
            </Card>

            {/* ================= PROFILE ================= */}
            <Card title="Admin profili">
                <Form layout="vertical">
                    <Form.Item label="Ism">
                        <Input defaultValue="Admin" />
                    </Form.Item>

                    <Form.Item label="Login">
                        <Input defaultValue="admin" />
                    </Form.Item>

                    <Form.Item label="Yangi parol">
                        <Input.Password />
                    </Form.Item>

                    <Button type="primary">Saqlash</Button>
                </Form>
            </Card>
        </div>
    );
};

export default SettingsPage;
