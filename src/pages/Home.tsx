import { Link } from "react-router-dom";
import FeaturedServices from "../components/FeaturedServices";
import AboutSection from "../components/AboutSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";

function Home() {
  return (
    <>
      <section className="bg-light py-4 py-lg-5">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5 py-lg-4">
            {/* Hero Content */}
            <div className="col-12 col-lg-6 text-center text-lg-end order-2 order-lg-1">
              <span
                className="badge rounded-pill px-3 py-2 mb-3"
                style={{ backgroundColor: "#ead8d5", color: "#ae747b" }}>
                جمالك يستحق الأفضل
              </span>

              <h1 className="fw-bold lh-base mb-3 mb-lg-4 display-5">
                اكتشفي جمالك
                <span className="d-block" style={{ color: "#c58b91" }}>
                  بلمسة من الأناقة
                </span>
              </h1>

              <p className="text-secondary lh-lg mb-4 fs-6 fs-lg-5">
                نقدم لكِ تجربة متكاملة من العناية والجمال، مع مجموعة متنوعة من
                الخدمات المصممة خصيصاً لتمنحكِ الراحة والثقة والجمال.
              </p>

              <div className="d-flex flex-column flex-sm-row flex-wrap justify-content-center justify-content-lg-start gap-2 gap-sm-3">
                <Link
                  to="/services"
                  className="btn btn-lg text-white px-4"
                  style={{ backgroundColor: "#c58b91" }}>
                  اكتشفي خدماتنا
                </Link>

                <Link
                  to="/contact"
                  className="btn btn-lg btn-outline-secondary px-4">
                  تواصلي معنا
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="col-12 col-lg-6 order-1 order-lg-2">
              <img
                src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=900"
                alt="Beauty Center"
                className="img-fluid w-100 rounded-4 rounded-lg-5 shadow"
                style={{
                  height: "clamp(220px, 55vw, 480px)",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <FeaturedServices />
      <AboutSection />
      <GallerySection />
      <ContactSection />
    </>
  );
}

export default Home;
