import { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { account } from "../../lib/appwrite";

function AdminForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRecovery(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const redirectUrl = `${window.location.origin}/admin/reset-password`;

      await account.createRecovery({ email: email.trim(), url: redirectUrl });

      setMessage("تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني.");
    } catch {
      setError(
        "تعذر إرسال رابط الاستعادة. تأكد من البريد الإلكتروني وإعدادات Appwrite.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Container className="py-5">
      <Card className="mx-auto p-4" style={{ maxWidth: "450px" }}>
        <h2 className="text-center mb-4">استعادة كلمة المرور</h2>

        {error && <Alert variant="danger">{error}</Alert>}
        {message && <Alert variant="success">{message}</Alert>}

        <Form onSubmit={handleRecovery}>
          <Form.Group className="mb-3">
            <Form.Label>البريد الإلكتروني</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              required
            />
          </Form.Group>

          <Button type="submit" className="btn-book w-100" disabled={loading}>
            {loading ? "جاري الإرسال..." : "إرسال رابط الاستعادة"}
          </Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminForgotPasswordPage;
