import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { Alert, Spinner } from "react-bootstrap";
import { tablesDB, appwriteConfig } from "../lib/appwrite";
import { getServiceImageUrl } from "../services/imageService";

interface Service {
  $id: string;
  name: string;
  description: string;
  price?: number;
  category: string;
  imageId?: string;
  isActive: boolean;
}

const categories = ["الكل", "الشعر", "البشرة", "الأظافر", "المكياج", "أخرى"];

const defaultImage =
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600";

function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadServices() {
      setLoading(true);
      setError("");

      try {
        const response = await tablesDB.listRows({
          databaseId: appwriteConfig.databaseId,
          tableId: appwriteConfig.servicesTableId,
        });

        const activeServices = (response.rows as unknown as Service[]).filter(
          (service) => service.isActive,
        );

        setServices(activeServices);
      } catch (err) {
        console.error("Failed to load services:", err);
        setError("تعذر تحميل الخدمات حاليًا. برجاء المحاولة مرة أخرى.");
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  const filteredServices =
    selectedCategory === "الكل"
      ? services
      : services.filter((service) => service.category === selectedCategory);

  return (
    <main>
      <section className="py-5 text-center bg-light">
        <div className="container py-4">
          <span className="fw-bold" style={{ color: "#c58b91" }}>
            خدماتنا
          </span>

          <h1 className="fw-bold mt-3 mb-3">اكتشفي جميع خدماتنا</h1>

          <p
            className="text-secondary mx-auto mb-0"
            style={{ maxWidth: "600px" }}>
            نقدم لكِ مجموعة متنوعة من خدمات الجمال والعناية لتختاري ما يناسب
            احتياجاتك.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className="btn rounded-pill px-4"
                style={{
                  backgroundColor:
                    selectedCategory === category ? "#c58b91" : "transparent",
                  color: selectedCategory === category ? "#fff" : "#a96f77",
                  border: "1px solid #c58b91",
                }}>
                {category}
              </button>
            ))}
          </div>

          {loading && (
            <div className="text-center py-5">
              <Spinner animation="border" style={{ color: "#c58b91" }} />
              <p className="text-secondary mt-3">جاري تحميل الخدمات...</p>
            </div>
          )}

          {!loading && error && (
            <Alert variant="danger" className="text-center">
              {error}
            </Alert>
          )}

          {!loading && !error && filteredServices.length === 0 && (
            <div className="text-center py-5">
              <h5 className="fw-bold mb-3">لا توجد خدمات متاحة حاليًا</h5>
              <p className="text-secondary">
                سيتم إضافة الخدمات قريبًا، تابعينا باستمرار.
              </p>
            </div>
          )}

          {!loading && !error && filteredServices.length > 0 && (
            <div className="row g-4 services-slider">
              {" "}
              {filteredServices.map((service) => (
                <div className="col-12 col-md-6 col-lg-4" key={service.$id}>
                  <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <img
                      src={
                        service.imageId
                          ? getServiceImageUrl(service.imageId)
                          : defaultImage
                      }
                      alt={service.name}
                      className="card-img-top"
                      style={{ height: "240px", objectFit: "cover" }}
                      onError={(event) => {
                        event.currentTarget.src = defaultImage;
                      }}
                    />

                    <div className="card-body p-4 d-flex flex-column">
                      <span
                        className="badge rounded-pill align-self-start mb-3 px-3 py-2"
                        style={{
                          backgroundColor: "#ead8d5",
                          color: "#ae747b",
                        }}>
                        {service.category}
                      </span>

                      <h5 className="fw-bold mb-3">{service.name}</h5>

                      <p className="text-secondary lh-lg">
                        {service.description}
                      </p>

                      {service.price != null && (
                        <p
                          className="fw-bold mb-3"
                          style={{ color: "#a96f77" }}>
                          {service.price} جنيه
                        </p>
                      )}

                      <div className="mt-auto pt-3">
                        <Link
                          to="/contact"
                          className="d-inline-flex align-items-center gap-2 fw-bold"
                          style={{ color: "#c58b91" }}>
                          استفسري عن الخدمة
                          <FaArrowLeft />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-5">
            <h4 className="fw-bold mb-3">محتاجة مساعدة في اختيار الخدمة؟</h4>

            <p className="text-secondary">
              تواصلي معنا وسنساعدك في اختيار الخدمة المناسبة.
            </p>

            <Link
              to="/contact"
              className="btn btn-lg text-white px-5"
              style={{ backgroundColor: "#c58b91" }}>
              تواصلي معنا
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Services;
