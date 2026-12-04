import { useEffect, useState } from "react";
import { Spinner } from "react-bootstrap";

import {
  getGalleryImages,
  getServiceImageUrl,
} from "../services/gelleryService";

import type { GalleryImage } from "../services/gelleryService";

function Gallery() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadImages() {
      try {
        const data = await getGalleryImages();
        setImages(data);
      } catch (err) {
        console.error("Failed to load gallery:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadImages();
  }, []);

  return (
    <main>
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge rounded-pill p-2 mb-3">معرض الصور</span>

            <h1 className="fw-bold mb-3">اكتشفي عالم الجمال والعناية</h1>

            <p className="text-muted">
              لمحات من خدماتنا وتجربتنا في عالم الجمال.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <Spinner animation="border" />
            </div>
          ) : error ? (
            <p className="text-center text-danger py-4">
              تعذر تحميل صور المعرض.
            </p>
          ) : images.length === 0 ? (
            <p className="text-center text-muted py-4">
              لا توجد صور في المعرض حاليًا.
            </p>
          ) : (
            <div className="row g-4">
              {images.map((item) => (
                <div className="col-12 col-sm-6 col-lg-4" key={item.$id}>
                  <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100">
                    <img
                      src={getServiceImageUrl(item.imageId)}
                      alt={item.title}
                      className="card-img-top"
                      style={{ height: "280px", objectFit: "cover" }}
                    />

                    <div className="card-body text-center">
                      <h5 className="fw-bold mb-0">{item.title}</h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Gallery;
