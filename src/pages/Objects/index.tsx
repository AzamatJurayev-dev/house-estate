import { Button, Card, Modal, Form, Input, Table } from "antd";
import { useState } from "react";

type ObjectItem = {
    id: number;
    name: string;
    city: string;
    address: string;
};

const ObjectsPage = () => {
    const [data, setData] = useState<ObjectItem[]>([
        {
            id: 1,
            name: "NRG Residence",
            city: "Toshkent",
            address: "Yunusobod",
        },
    ]);

    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();

    const addObject = () => {
        const values = form.getFieldsValue();
        setData([
            ...data,
            { id: Date.now(), ...values },
        ]);
        setOpen(false);
        form.resetFields();
    };

    return (
        <Card
            title="Obyektlar"
            extra={
                <Button type="primary" onClick={() => setOpen(true)}>
                    + Obyekt qo‘shish
                </Button>
            }
        >
            <Table
                dataSource={data}
                rowKey="id"
                columns={[
                    { title: "Nomi", dataIndex: "name" },
                    { title: "Shahar", dataIndex: "city" },
                    { title: "Manzil", dataIndex: "address" },
                ]}
            />

            <Modal
                title="Yangi obyekt"
                open={open}
                onOk={addObject}
                onCancel={() => setOpen(false)}
            >
                <Form form={form} layout="vertical">
                    <Form.Item name="name" label="Nomi">
                        <Input />
                    </Form.Item>
                    <Form.Item name="city" label="Shahar">
                        <Input />
                    </Form.Item>
                    <Form.Item name="address" label="Manzil">
                        <Input />
                    </Form.Item>
                </Form>
            </Modal>
        </Card>
    );
};

export default ObjectsPage;
