import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { Spinner, Alert } from "react-bootstrap";
import { tablesDB, appwriteConfig } from "../lib/appwrite";
import { getServiceImageUrl } from "../services/imageService";

interface Service {
  $id: string;
  name: string;
  description: string;
  category: string;
  price?: number;
  imageId?: string;
  isActive: boolean;
}

const defaultImage =
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600";

function FeaturedServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await tablesDB.listRows({
          databaseId: appwriteConfig.databaseId,
          tableId: appwriteConfig.servicesTableId,
        });

        const activeServices = (response.rows as unknown as Service[]).filter(
          (service) => service.isActive === true,
        );

        setServices(activeServices.slice(0, 3));
      } catch (err) {
        console.error("Appwrite error:", err);
        setError("تعذر تحميل الخدمات من قاعدة البيانات.");
      } finally {
        setLoading(false);
      }
    }

    loadServices();
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="text-uppercase fw-bold" style={{ color: "#c58b91" }}>
            خدماتنا
          </span>

          <h2 className="fw-bold mt-2">اكتشفي خدماتنا المميزة</h2>

          <p className="text-secondary mt-3">
            نقدم لكِ أفضل خدمات العناية والجمال لتظهري بأجمل إطلالة.
          </p>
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

        {!loading && !error && services.length === 0 && (
          <p className="text-center text-secondary py-4">
            لا توجد خدمات نشطة حاليًا.
          </p>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="row g-4 services-slider">
            {services.map((service) => (
              <div className="col-md-6 col-lg-4" key={service.$id}>
                <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                  <img
                    src={
                      service.imageId
                        ? getServiceImageUrl(service.imageId)
                        : defaultImage
                    }
                    className="card-img-top"
                    alt={service.name}
                    style={{ height: "240px", objectFit: "cover" }}
                    onError={(event) => {
                      event.currentTarget.src = defaultImage;
                    }}
                  />

                  <div className="card-body p-4">
                    <span
                      className="badge rounded-pill mb-3 px-3 py-2"
                      style={{ backgroundColor: "#ead8d5", color: "#ae747b" }}>
                      {service.category}
                    </span>

                    <h5 className="card-title fw-bold mb-3">{service.name}</h5>

                    <p className="card-text text-secondary lh-lg">
                      {service.description}
                    </p>

                    {service.price != null && (
                      <p className="fw-bold" style={{ color: "#a96f77" }}>
                        {service.price} جنيه
                      </p>
                    )}

                    <Link
                      to="/services"
                      className="fw-bold d-inline-flex align-items-center gap-2"
                      style={{ color: "#c58b91" }}>
                      اكتشفي المزيد
                      <FaArrowLeft />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-5">
          <Link
            to="/services"
            className="btn btn-lg text-white px-5"
            style={{ backgroundColor: "#c58b91" }}>
            عرض جميع الخدمات
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedServices;
