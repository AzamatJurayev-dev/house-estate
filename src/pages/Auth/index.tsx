import { Card, Form, Input, Button, Typography, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const LoginPage = () => {
    const navigate = useNavigate();

    const onFinish = (values: any) => {
        const { username, password } = values;

        // MOCK AUTH
        if (username === "admin" && password === "admin") {
            message.success("Muvaffaqiyatli kirdingiz");
            localStorage.setItem("auth", "true");
            navigate("/");
        } else {
            message.error("Login yoki parol noto‘g‘ri");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-bg">
            <Card className="w-full max-w-md bg-card rounded-xl shadow-lg">
                <div className="text-center mb-6">
                    <Title level={3}>Admin Panel</Title>
                    <Text type="secondary">
                        Tizimga kirish uchun ma’lumotlaringizni kiriting
                    </Text>
                </div>

                <Form layout="vertical" onFinish={onFinish}>
                    <Form.Item
                        label="Username"
                        name="username"
                        rules={[
                            { required: true, message: "Username kiriting" },
                        ]}
                    >
                        <Input
                            size="large"
                            prefix={<UserOutlined />}
                            placeholder="admin"
                        />
                    </Form.Item>

                    <Form.Item
                        label="Parol"
                        name="password"
                        rules={[
                            { required: true, message: "Parol kiriting" },
                        ]}
                    >
                        <Input.Password
                            size="large"
                            prefix={<LockOutlined />}
                            placeholder="admin"
                        />
                    </Form.Item>

                    <Button
                        type="primary"
                        htmlType="submit"
                        size="large"
                        block
                    >
                        Kirish
                    </Button>
                </Form>

                <div className="text-center mt-4">
                    <Text type="secondary" className="text-xs">
                        © {new Date().getFullYear()} Construction Admin System
                    </Text>
                </div>
            </Card>
        </div>
    );
};

export default LoginPage;
