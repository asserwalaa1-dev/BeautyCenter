import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";

import {
  uploadServiceImage,
  deleteServiceImage,
  getServiceImageUrl,
} from "../../services/imageService";

import {
  getSiteSettings,
  saveSiteSettings,
} from "../../services/siteSettingsService";

import type { SiteSettingsData } from "../../services/siteSettingsService";

const initialData: SiteSettingsData = {
  centerName: "",
  description: "",
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  mapsUrl: "",
  openingHours: "",
  facebook: "",
  instagram: "",
  tiktok: "",
  logoId: "",
};

function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettingsData>(initialData);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSiteSettings();

        if (data) {
          const { $id, ...settingsData } = data;
          setSettings({ ...initialData, ...settingsData });
        }
      } catch (err) {
        console.error("Failed to load settings:", err);
        setError("تعذر تحميل إعدادات الموقع.");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = event.target;
    setSettings((previous) => ({ ...previous, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    let newLogoId = "";

    try {
      const oldLogoId = settings.logoId;
      const updatedSettings = { ...settings };

      if (logoFile) {
        newLogoId = await uploadServiceImage(logoFile);
        updatedSettings.logoId = newLogoId;
      }

      await saveSiteSettings(updatedSettings);

      setSettings(updatedSettings);
      setLogoFile(null);

      if (newLogoId && oldLogoId) {
        await deleteServiceImage(oldLogoId).catch((err) => {
          console.error("Failed to delete old logo:", err);
        });
      }

      setSuccess("تم حفظ إعدادات الموقع بنجاح.");
    } catch (err) {
      if (newLogoId) {
        await deleteServiceImage(newLogoId).catch(() => {});
      }

      console.error("Failed to save settings:", err);
      setError("حدث خطأ أثناء حفظ الإعدادات.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div>
      <h4 className="fw-bold mb-4">إعدادات الموقع</h4>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Card className="border-0 shadow-sm mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold mb-4">بيانات المركز</h5>

            <Row className="g-3">
              <Col md={12}>
                <Form.Group>
                  <Form.Label>لوجو المركز</Form.Label>

                  {settings.logoId && (
                    <div className="mb-3">
                      <img
                        src={getServiceImageUrl(settings.logoId)}
                        alt="لوجو المركز"
                        style={{
                          width: "100px",
                          height: "100px",
                          objectFit: "contain",
                          border: "1px solid #ddd",
                          borderRadius: "12px",
                          padding: "8px",
                        }}
                      />
                    </div>
                  )}

                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      const input = event.currentTarget as HTMLInputElement;
                      setLogoFile(input.files?.[0] || null);
                    }}
                  />

                  <Form.Text className="text-muted">
                    اختر صورة اللوجو من جهازك.
                  </Form.Text>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>اسم المركز</Form.Label>
                  <Form.Control
                    name="centerName"
                    value={settings.centerName}
                    onChange={handleChange}
                    required
                    maxLength={255}
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>وصف المركز</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="description"
                    value={settings.description}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Card className="border-0 shadow-sm mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold mb-4">بيانات التواصل</h5>

            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>رقم الهاتف</Form.Label>
                  <Form.Control
                    name="phone"
                    value={settings.phone}
                    onChange={handleChange}
                    placeholder="01012345678"
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>رقم واتساب</Form.Label>
                  <Form.Control
                    name="whatsapp"
                    value={settings.whatsapp}
                    onChange={handleChange}
                    placeholder="201012345678"
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>البريد الإلكتروني</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    value={settings.email}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Card className="border-0 shadow-sm mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold mb-4">العنوان ومواعيد العمل</h5>

            <Row className="g-3">
              <Col md={12}>
                <Form.Group>
                  <Form.Label>عنوان المركز</Form.Label>
                  <Form.Control
                    name="address"
                    value={settings.address}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>رابط Google Maps</Form.Label>
                  <Form.Control
                    name="mapsUrl"
                    value={settings.mapsUrl}
                    onChange={handleChange}
                    placeholder="https://maps.google.com/..."
                  />
                </Form.Group>
              </Col>

              <Col md={12}>
                <Form.Group>
                  <Form.Label>مواعيد العمل</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="openingHours"
                    value={settings.openingHours}
                    onChange={handleChange}
                    placeholder="يومياً من 10 صباحاً حتى 10 مساءً"
                  />
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <Card className="border-0 shadow-sm mb-4">
          <Card.Body className="p-4">
            <h5 className="fw-bold mb-4">روابط التواصل الاجتماعي</h5>

            <Row className="g-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Facebook</Form.Label>
                  <Form.Control
                    name="facebook"
                    value={settings.facebook}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label>Instagram</Form.Label>
                  <Form.Control
                    name="instagram"
                    value={settings.instagram}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label>TikTok</Form.Label>
                  <Form.Control
                    name="tiktok"
                    value={settings.tiktok}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        <div className="text-end mb-4">
          <Button
            type="submit"
            disabled={saving}
            style={{ backgroundColor: "#c58b91", border: "none" }}
            className="px-5">
            {saving ? (
              <>
                <Spinner size="sm" className="me-2" />
                جاري الحفظ...
              </>
            ) : (
              "حفظ الإعدادات"
            )}
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default AdminSettingsPage;
