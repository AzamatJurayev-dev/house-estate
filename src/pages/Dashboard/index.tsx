import {
    Card,
    Row,
    Col,
    Table,
    Tag,
    Statistic,
    Progress,
} from "antd";
import {
    HomeOutlined,
    DollarOutlined,
    CheckCircleOutlined,
    ClockCircleOutlined,
} from "@ant-design/icons";

/* ================= MOCK DATA ================= */

const stats = [
    {
        title: "Jami obyektlar",
        value: 6,
        icon: <HomeOutlined/>,
    },
    {
        title: "Jami uylar",
        value: 1240,
        icon: <HomeOutlined/>,
    },
    {
        title: "Sotilgan uylar",
        value: 820,
        icon: <CheckCircleOutlined/>,
    },
    {
        title: "Qolgan qarzdorlik",
        value: "18.4 mlrd so‘m",
        icon: <DollarOutlined/>,
    },
];

const payments = [
    {
        key: 1,
        client: "Aliyev Jahongir",
        apartment: "NRG A / 3-qavat / 12-uy",
        amount: "10 000 000",
        status: "paid",
        date: "04.01.2026",
    },
    {
        key: 2,
        client: "Karimova Dilnoza",
        apartment: "NRG B / 5-qavat / 21-uy",
        amount: "7 500 000",
        status: "pending",
        date: "05.01.2026",
    },
    {
        key: 3,
        client: "Ismoilov Bekzod",
        apartment: "NRG A / 2-qavat / 7-uy",
        amount: "12 000 000",
        status: "late",
        date: "02.01.2026",
    },
];

const apartmentStats = [
    {label: "Bo‘sh", value: 420, color: "default"},
    {label: "Band qilingan", value: 180, color: "processing"},
    {label: "Sotilgan", value: 820, color: "success"},
];

/* ================= PAGE ================= */

const DashboardPage = () => {
    return (
        <div className="space-y-6">
            <Row gutter={16}>
                {stats.map((item) => (
                    <Col span={6} key={item.title}>
                        <Card className="rounded-lg" >
                            <Statistic
                                title={item.title}
                                value={item.value}
                                prefix={item.icon}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* ===== MIDDLE ROW ===== */}
            <Row gutter={16}>
                {/* Payments summary */}
                <Col span={12}>
                    <Card
                        title="To‘lovlar holati"
                        className="rounded-lg bg-card h-full"
                    >
                        <div className="space-y-4">
                            <Statistic
                                title="Bugun tushgan"
                                value="28 500 000 so‘m"
                                prefix={<DollarOutlined/>}
                            />
                            <Statistic
                                title="Shu oy tushgan"
                                value="1 240 000 000 so‘m"
                                prefix={<DollarOutlined/>}
                            />
                            <Statistic
                                title="Kechikkan to‘lovlar"
                                value={14}
                                prefix={<ClockCircleOutlined/>}
                            />
                        </div>
                    </Card>
                </Col>

                {/* Apartment status */}
                <Col span={12}>
                    <Card
                        title="Uylar holati"
                        className="rounded-lg bg-card h-full"
                    >
                        <div className="space-y-4">
                            {apartmentStats.map((item) => (
                                <div key={item.label}>
                                    <div className="flex justify-between mb-1">
                                        <span>{item.label}</span>
                                        <span>{item.value}</span>
                                    </div>
                                    <Progress
                                        percent={Math.round(
                                            (item.value / 1240) * 100
                                        )}
                                        status={item.color as any}
                                    />
                                </div>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>

            <Card
                title="Oxirgi to‘lovlar"
                className="rounded-lg bg-background"
            >
                <Table
                    pagination={false}
                    dataSource={payments}
                    columns={[
                        {
                            title: "Klient",
                            dataIndex: "client",
                        },
                        {
                            title: "Uy",
                            dataIndex: "apartment",
                        },
                        {
                            title: "Summa",
                            dataIndex: "amount",
                        },
                        {
                            title: "Sana",
                            dataIndex: "date",
                        },
                        {
                            title: "Holat",
                            dataIndex: "status",
                            render: (status) => {
                                if (status === "paid")
                                    return <Tag color="green">To‘langan</Tag>;
                                if (status === "pending")
                                    return <Tag color="blue">Kutilmoqda</Tag>;
                                return <Tag color="red">Kechikkan</Tag>;
                            },
                        },
                    ]}
                />
            </Card>
        </div>
    );
};

export default DashboardPage;
