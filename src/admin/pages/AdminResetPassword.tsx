import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { account } from "../../lib/appwrite";

function AdminResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const userId = searchParams.get("userId") || "";
  const secret = searchParams.get("secret") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleResetPassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!userId || !secret) {
      setError("رابط استعادة كلمة المرور غير صالح أو منتهي الصلاحية.");
      return;
    }

    if (password.length < 8) {
      setError("كلمة المرور يجب ألا تقل عن 8 أحرف.");
      return;
    }

    if (password !== confirmPassword) {
      setError("كلمتا المرور غير متطابقتين.");
      return;
    }

    setLoading(true);

    try {
      await account.updateRecovery({ userId, secret, password });

      navigate("/admin/login", {
        state: { message: "تم تغيير كلمة المرور بنجاح." },
      });
    } catch {
      setError("تعذر تغيير كلمة المرور. تأكد من صلاحية رابط الاستعادة.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-5">
      <Card className="mx-auto p-4" style={{ maxWidth: "450px" }}>
        <h2 className="text-center mb-4">تغيير كلمة المرور</h2>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleResetPassword}>
          <Form.Group className="mb-3">
            <Form.Label>كلمة المرور الجديدة</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>تأكيد كلمة المرور</Form.Label>
            <Form.Control
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
            />
          </Form.Group>

          <Button type="submit" className="btn-book w-100" disabled={loading}>
            {loading ? "جاري التحديث..." : "تغيير كلمة المرور"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminResetPasswordPage;
