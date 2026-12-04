import { Link } from "react-router-dom";
import FeaturedServices from "../components/FeaturedServices";
import AboutSection from "../components/AboutSection";
import GallerySection from "../components/GallerySection";
import ContactSection from "../components/ContactSection";

function Home() {
  return (
    <>
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center g-5 min-vh-75">
            {/* Hero Content */}
            <div className="col-lg-6 text-center text-lg-end">
              <span
                className="badge rounded-pill px-3 py-2 mb-3"
                style={{ backgroundColor: "#ead8d5", color: "#ae747b" }}>
                جمالك يستحق الأفضل
              </span>

              <h1 className="display-4 fw-bold lh-base mb-4">
                اكتشفي جمالك
                <span className="d-block" style={{ color: "#c58b91" }}>
                  بلمسة من الأناقة
                </span>
              </h1>

              <p className="lead text-secondary lh-lg mb-4">
                نقدم لكِ تجربة متكاملة من العناية والجمال، مع مجموعة متنوعة من
                الخدمات المصممة خصيصاً لتمنحكِ الراحة والثقة والجمال.
              </p>

              <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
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
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=900"
                alt="Beauty Center"
                className="img-fluid w-100 rounded-5 shadow"
                style={{ height: "480px", objectFit: "cover" }}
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
