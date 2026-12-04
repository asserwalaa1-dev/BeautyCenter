import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import { account } from "../../lib/appwrite";

function AdminLoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      await account.createEmailPasswordSession({
        email: email.trim(),
        password,
      });

      navigate("/admin");
    } catch {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-5">
      <Card
        className="mx-auto p-4"
        style={{ maxWidth: "450px", backgroundColor: "#fff" }}>
        <h2 className="text-center mb-4">تسجيل دخول الإدارة</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleLogin}>
          <Form.Group className="mb-3">
            <Form.Label>البريد الإلكتروني</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل البريد الإلكتروني"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>كلمة المرور</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="أدخل كلمة المرور"
              required
            />
          </Form.Group>

          <div className="text-end mb-3">
            <Link to="/admin/forgot-password" style={{ color: "#a96f77" }}>
              نسيت كلمة المرور؟
            </Link>
          </div>

          <Button type="submit" className="btn-book w-100" disabled={loading}>
            {loading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminLoginPage;
