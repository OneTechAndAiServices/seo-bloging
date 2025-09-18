"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Form,
    Input,
    Button,
    Typography,
    Card,
    Alert,
    Spin,
    Space,
    Checkbox,
} from "antd";
import {
    UserOutlined,
    LockOutlined,
    LoginOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

export default function Login() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false); // <-- for alert
    const router = useRouter();

    const onFinish = (values) => {
        setLoading(true);
        setSuccess(false);

        // Simulate API login process
        setTimeout(() => {
            setLoading(false);
            setSuccess(true); // show success alert
            setTimeout(() => {
                router.push("/admin/dashboard"); // redirect after alert
            }, 1200);
        }, 1500);
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f0f2f5",
                padding: "20px",
            }}
        >
            <Card
                style={{
                    width: "100%",
                    maxWidth: 400,
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
            >
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                    <Title level={3} style={{ marginBottom: 0 }}>
                        SEO Blogging Admin
                    </Title>
                    <p style={{ color: "gray" }}>Login to your dashboard</p>
                </div>

                <Form
                    name="login"
                    layout="vertical"
                    initialValues={{ remember: true }}
                    onFinish={onFinish}
                >
                    <Form.Item
                        name="username"
                        label="Username"
                        rules={[
                            { required: true, message: "Please enter your username!" },
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined />}
                            placeholder="Enter username"
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Password"
                        rules={[
                            { required: true, message: "Please enter your password!" },
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Enter password"
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item name="remember" valuePropName="checked">
                        <Checkbox>Remember me</Checkbox>
                    </Form.Item>

                    {/* ✅ Success Alert */}
                    {success && (
                        <Alert
                            message="Login successful!"
                            type="success"
                            showIcon
                            style={{ marginBottom: 16 }}
                        />
                    )}

                    <Form.Item>
                        <Button
                            htmlType="submit"
                            block
                            size="large"
                            icon={<LoginOutlined />}
                            disabled={loading}
                            style={{ backgroundColor: "black", color: "white" }}
                        >
                            {loading ? <Spin size="small" /> : "Login"}
                        </Button>

                    </Form.Item>
                </Form>

                <Space
                    direction="vertical"
                    style={{ width: "100%", marginTop: "8px", textAlign: "center" }}
                >
                    <a style={{ fontSize: 14 }}>Forgot password?</a>
                </Space>
            </Card>
        </div>
    );
}
