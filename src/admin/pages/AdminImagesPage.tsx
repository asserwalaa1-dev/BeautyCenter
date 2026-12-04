import { useEffect, useState } from "react";
import { Alert, Button, Card, Form, Spinner, Row, Col } from "react-bootstrap";
import {
  getGalleryImages,
  addGalleryImage,
  removeGalleryImage,
  getServiceImageUrl,
} from "../../services/gelleryService";

import type { GalleryImage } from "../../services/gelleryService";
function AdminImagesPage() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadImages() {
    setLoading(true);
    setError("");

    try {
      const data = await getGalleryImages();
      setImages(data);
    } catch (err) {
      console.error(err);
      setError("تعذر تحميل صور المعرض.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadImages();
  }, []);

  async function handleAddImage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !file) {
      setError("من فضلك أدخل عنوان الصورة واختر صورة.");
      return;
    }

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      await addGalleryImage(title.trim(), file);

      setTitle("");
      setFile(null);

      const fileInput = document.getElementById(
        "gallery-image",
      ) as HTMLInputElement | null;

      if (fileInput) fileInput.value = "";

      await loadImages();
      setSuccess("تمت إضافة الصورة بنجاح.");
    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء إضافة الصورة.");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(image: GalleryImage) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف الصورة "${image.title}"؟`,
    );

    if (!confirmed) return;

    setDeletingId(image.$id);
    setError("");
    setSuccess("");

    try {
      await removeGalleryImage(image.$id, image.imageId);
      setImages((current) => current.filter((item) => item.$id !== image.$id));
      setSuccess("تم حذف الصورة بنجاح.");
    } catch (err) {
      console.error(err);
      setError("حدث خطأ أثناء حذف الصورة.");
    } finally {
      setDeletingId("");
    }
  }

  return (
    <div>
      <h4 className="fw-bold mb-4">إدارة معرض الصور</h4>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert variant="success" dismissible onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      <Card className="border-0 shadow-sm mb-5">
        <Card.Body className="p-4">
          <h6 className="fw-bold mb-4">إضافة صورة جديدة</h6>

          <Form onSubmit={handleAddImage}>
            <Form.Group className="mb-3">
              <Form.Label>عنوان الصورة</Form.Label>
              <Form.Control
                type="text"
                placeholder="مثال: العناية بالشعر"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={100}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>اختر الصورة</Form.Label>
              <Form.Control
                id="gallery-image"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const input = event.currentTarget as HTMLInputElement;
                  setFile(input.files?.[0] || null);
                }}
                required
              />
            </Form.Group>

            <Button
              type="submit"
              disabled={uploading}
              style={{ backgroundColor: "#c58b91", border: "none" }}>
              {uploading ? (
                <>
                  <Spinner size="sm" className="me-2" />
                  جاري رفع الصورة...
                </>
              ) : (
                "إضافة الصورة"
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      <h5 className="fw-bold mb-4">الصور الحالية ({images.length})</h5>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" style={{ color: "#c58b91" }} />
        </div>
      ) : images.length === 0 ? (
        <p className="text-secondary text-center py-4">
          لا توجد صور في المعرض حاليًا.
        </p>
      ) : (
        <Row className="g-4">
          {images.map((image) => (
            <Col xs={12} sm={6} lg={4} key={image.$id}>
              <Card className="border-0 shadow-sm h-100 overflow-hidden">
                <Card.Img
                  variant="top"
                  src={getServiceImageUrl(image.imageId)}
                  alt={image.title}
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <Card.Body className="d-flex align-items-center justify-content-between gap-2">
                  <span className="fw-bold">{image.title}</span>

                  <Button
                    variant="outline-danger"
                    size="sm"
                    disabled={deletingId === image.$id}
                    onClick={() => handleDelete(image)}>
                    {deletingId === image.$id ? "جاري الحذف..." : "حذف"}
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}

export default AdminImagesPage;
