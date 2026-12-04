import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Card,
  Form,
  Modal,
  Spinner,
  Table,
} from "react-bootstrap";
import { FaPlus, FaEdit, FaTrash, FaSync } from "react-icons/fa";
import { ID } from "appwrite";
import { tablesDB, appwriteConfig } from "../../lib/appwrite";
import {
  uploadServiceImage,
  getServiceImageUrl,
  deleteServiceImage,
} from "../../services/imageService";

interface Service {
  $id: string;
  name: string;
  description: string;
  price?: number;
  category: string;
  imageId?: string;
  isActive: boolean;
}

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  isActive: true,
};

function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  async function loadServices() {
    setLoading(true);
    setError("");

    try {
      const response = await tablesDB.listRows({
        databaseId: appwriteConfig.databaseId,
        tableId: appwriteConfig.servicesTableId,
      });

      setServices(response.rows as unknown as Service[]);
    } catch (err) {
      console.error(err);
      setError("تعذر تحميل الخدمات من قاعدة البيانات.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  function resetImageSelection() {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(null);
    setImagePreview("");
  }

  function openAddModal() {
    setEditingService(null);
    setFormData(emptyForm);
    resetImageSelection();
    setError("");
    setSuccess("");
    setShowModal(true);
  }

  function openEditModal(service: Service) {
    setEditingService(service);

    setFormData({
      name: service.name,
      description: service.description,
      price: service.price?.toString() ?? "",
      category: service.category,
      isActive: service.isActive,
    });

    resetImageSelection();

    if (service.imageId) {
      setImagePreview(getServiceImageUrl(service.imageId));
    }

    setError("");
    setSuccess("");
    setShowModal(true);
  }

  function closeModal() {
    if (saving) return;

    setShowModal(false);
    setEditingService(null);
    setFormData(emptyForm);
    resetImageSelection();
  }

  function handleImageChange(file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("من فضلك اختار ملف صورة صالح.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("حجم الصورة يجب ألا يتجاوز 5 ميجابايت.");
      return;
    }

    resetImageSelection();
    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    let uploadedImageId: string | undefined;

    const data = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: formData.price.trim() ? Number(formData.price) : undefined,
      category: formData.category,
      isActive: formData.isActive,
    };

    try {
      // رفع الصورة الجديدة لو تم اختيار صورة
      if (selectedImage) {
        uploadedImageId = await uploadServiceImage(selectedImage);
      }

      const imageId = uploadedImageId || editingService?.imageId;

      const serviceData = { ...data, ...(imageId ? { imageId } : {}) };

      if (editingService) {
        await tablesDB.updateRow({
          databaseId: appwriteConfig.databaseId,
          tableId: appwriteConfig.servicesTableId,
          rowId: editingService.$id,
          data: serviceData,
        });

        // حذف الصورة القديمة بعد نجاح تحديث الخدمة
        if (
          uploadedImageId &&
          editingService.imageId &&
          editingService.imageId !== uploadedImageId
        ) {
          try {
            await deleteServiceImage(editingService.imageId);
          } catch (imageError) {
            console.error("تعذر حذف الصورة القديمة:", imageError);
          }
        }

        setSuccess("تم تعديل الخدمة بنجاح.");
      } else {
        await tablesDB.createRow({
          databaseId: appwriteConfig.databaseId,
          tableId: appwriteConfig.servicesTableId,
          rowId: ID.unique(),
          data: serviceData,
        });

        setSuccess("تمت إضافة الخدمة بنجاح.");
      }

      setShowModal(false);
      setEditingService(null);
      setFormData(emptyForm);
      resetImageSelection();

      await loadServices();
    } catch (err) {
      console.error(err);

      // تنظيف الصورة الجديدة لو فشل حفظ الخدمة
      if (uploadedImageId) {
        try {
          await deleteServiceImage(uploadedImageId);
        } catch (imageError) {
          console.error("تعذر تنظيف الصورة المرفوعة:", imageError);
        }
      }

      setError(
        "حدث خطأ أثناء حفظ الخدمة أو رفع الصورة. تأكد من صلاحيات Appwrite والبيانات.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(service: Service) {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف خدمة "${service.name}"؟`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await tablesDB.deleteRow({
        databaseId: appwriteConfig.databaseId,
        tableId: appwriteConfig.servicesTableId,
        rowId: service.$id,
      });

      if (service.imageId) {
        try {
          await deleteServiceImage(service.imageId);
        } catch (imageError) {
          console.error("تعذر حذف صورة الخدمة:", imageError);
        }
      }

      setSuccess("تم حذف الخدمة بنجاح.");
      await loadServices();
    } catch (err) {
      console.error(err);
      setError("تعذر حذف الخدمة.");
    }
  }

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <h4 className="fw-bold mb-1">إدارة الخدمات</h4>
          <p className="text-muted mb-0">
            إضافة وتعديل وحذف خدمات البيوتي سنتر.
          </p>
        </div>

        <div className="d-flex gap-2">
          <Button
            variant="outline-secondary"
            onClick={loadServices}
            disabled={loading}>
            <FaSync className="ms-2" />
            تحديث
          </Button>

          <Button className="btn-book" onClick={openAddModal}>
            <FaPlus className="ms-2" />
            إضافة خدمة
          </Button>
        </div>
      </div>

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

      <Card className="border-0 shadow-sm">
        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" style={{ color: "#c58b91" }} />
              <p className="text-muted mt-3 mb-0">جاري تحميل الخدمات...</p>
            </div>
          ) : services.length === 0 ? (
            <div className="text-center py-5">
              <h6 className="fw-bold">لا توجد خدمات حتى الآن</h6>
              <p className="text-muted mb-3">
                ابدأ بإضافة أول خدمة للبيوتي سنتر.
              </p>
              <Button className="btn-book" onClick={openAddModal}>
                <FaPlus className="ms-2" />
                إضافة خدمة
              </Button>
            </div>
          ) : (
            <div className="table-responsive">
              <Table hover className="align-middle mb-0 text-center">
                <thead className="table-light">
                  <tr>
                    <th className="py-3">الصورة</th>
                    <th>اسم الخدمة</th>
                    <th>التصنيف</th>
                    <th>السعر</th>
                    <th>الحالة</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>

                <tbody>
                  {services.map((service) => (
                    <tr key={service.$id}>
                      <td>
                        {service.imageId ? (
                          <img
                            src={getServiceImageUrl(service.imageId)}
                            alt={service.name}
                            width={60}
                            height={60}
                            style={{ objectFit: "cover", borderRadius: "8px" }}
                          />
                        ) : (
                          <span className="text-muted small">بدون صورة</span>
                        )}
                      </td>

                      <td className="fw-semibold">{service.name}</td>
                      <td>{service.category}</td>

                      <td>
                        {service.price != null
                          ? `${service.price} جنيه`
                          : "غير محدد"}
                      </td>

                      <td>
                        <span
                          className={`badge ${
                            service.isActive ? "bg-success" : "bg-secondary"
                          }`}>
                          {service.isActive ? "نشطة" : "غير نشطة"}
                        </span>
                      </td>

                      <td>
                        <div className="d-flex justify-content-center gap-2">
                          <Button
                            variant="outline-primary"
                            size="sm"
                            onClick={() => openEditModal(service)}
                            title="تعديل">
                            <FaEdit />
                          </Button>

                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => handleDelete(service)}
                            title="حذف">
                            <FaTrash />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={closeModal} centered>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title className="fw-bold">
              {editingService ? "تعديل الخدمة" : "إضافة خدمة جديدة"}
            </Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>اسم الخدمة</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                maxLength={100}
                required
                placeholder="مثال: قص الشعر"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>وصف الخدمة</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                maxLength={1000}
                required
                placeholder="اكتب وصف الخدمة..."
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>التصنيف</Form.Label>
              <Form.Select
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                required>
                <option value="">اختار التصنيف</option>
                <option value="الشعر">الشعر</option>
                <option value="البشرة">البشرة</option>
                <option value="الأظافر">الأظافر</option>
                <option value="المكياج">المكياج</option>
                <option value="أخرى">أخرى</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>السعر بالجنيه (اختياري)</Form.Label>
              <Form.Control
                type="number"
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) =>
                  setFormData({ ...formData, price: e.target.value })
                }
                placeholder="مثال: 250"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>صورة الخدمة</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  handleImageChange(file);
                }}
              />
              <Form.Text className="text-muted">
                اختار صورة بصيغة صورة، بحد أقصى 5 ميجابايت.
              </Form.Text>
            </Form.Group>

            {imagePreview && (
              <div className="mb-3">
                <p className="fw-semibold mb-2">معاينة الصورة</p>
                <img
                  src={imagePreview}
                  alt="معاينة صورة الخدمة"
                  style={{
                    width: "100%",
                    maxHeight: "220px",
                    objectFit: "cover",
                    borderRadius: "10px",
                  }}
                />
              </div>
            )}

            <Form.Check
              type="switch"
              id="service-active"
              label="الخدمة متاحة للعرض على الموقع"
              checked={formData.isActive}
              onChange={(e) =>
                setFormData({ ...formData, isActive: e.target.checked })
              }
            />
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={closeModal} disabled={saving}>
              إلغاء
            </Button>

            <Button type="submit" className="btn-book" disabled={saving}>
              {saving ? (
                <>
                  <Spinner size="sm" className="ms-2" />
                  جاري الحفظ...
                </>
              ) : editingService ? (
                "حفظ التعديلات"
              ) : (
                "إضافة الخدمة"
              )}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}

export default AdminServicesPage;
