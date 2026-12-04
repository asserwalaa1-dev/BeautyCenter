import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Spinner } from "react-bootstrap";
import {
  getGalleryImages,
  getServiceImageUrl,
} from "../services/gelleryService";

import type { GalleryImage } from "../services/gelleryService";
function GallerySection() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadImages() {
      try {
        const data = await getGalleryImages();
        setImages(data.slice(0, 6));
      } catch (error) {
        console.error("Failed to load gallery:", error);
      } finally {
        setLoading(false);
      }
    }

    loadImages();
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="fw-bold" style={{ color: "#c58b91" }}>
            معرض الصور
          </span>

          <h2 className="fw-bold mt-3 mb-3">لحظات من عالم الجمال</h2>

          <p className="text-secondary">
            اكتشفي بعض أعمالنا وأجواء مركزنا المميزة.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" style={{ color: "#c58b91" }} />
          </div>
        ) : images.length === 0 ? (
          <p className="text-center text-secondary py-4">
            سيتم إضافة الصور قريبًا.
          </p>
        ) : (
          <div className="row g-3">
            {images.map((item) => (
              <div className="col-6 col-md-4" key={item.$id}>
                <div className="position-relative overflow-hidden rounded-4 shadow-sm">
                  <img
                    src={getServiceImageUrl(item.imageId)}
                    alt={item.title}
                    className="img-fluid w-100"
                    style={{ height: "250px", objectFit: "cover" }}
                  />

                  <div
                    className="position-absolute bottom-0 start-0 w-100 p-3 text-white"
                    style={{
                      background:
                        "linear-gradient(transparent, rgba(0,0,0,0.7))",
                    }}>
                    <h6 className="fw-bold mb-0">{item.title}</h6>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-5">
          <Link
            to="/gallery"
            className="btn btn-lg text-white px-5"
            style={{ backgroundColor: "#c58b91" }}>
            عرض المعرض بالكامل
          </Link>
        </div>
      </div>
    </section>
  );
}

export default GallerySection;
