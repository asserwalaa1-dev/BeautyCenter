import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const features = [
  "فريق متخصص في مجال الجمال والعناية",
  "استخدام منتجات عالية الجودة",
  "اهتمام كامل براحتك ورضاك",
  "تجربة مميزة في كل زيارة",
];

function AboutSection() {
  return (
    <section className="py-5 bg-light">
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          {/* Image */}
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=900"
              alt="Beauty Center Interior"
              className="img-fluid rounded-4 shadow-sm w-100"
              style={{ height: "450px", objectFit: "cover" }}
            />
          </div>

          {/* Content */}
          <div className="col-lg-6">
            <span className="fw-bold" style={{ color: "#c58b91" }}>
              من نحن
            </span>

            <h2 className="fw-bold mt-3 mb-4">جمالك وراحتك هما أولويتنا</h2>

            <p className="text-secondary lh-lg mb-4">
              نسعى لتقديم تجربة متكاملة في عالم الجمال والعناية، من خلال مجموعة
              متنوعة من الخدمات التي تهتم بجمالك وتمنحك الشعور بالراحة والثقة.
            </p>

            {/* Features */}
            <div className="d-flex flex-column gap-3 mb-4">
              {features.map((feature, index) => (
                <div key={index} className="d-flex align-items-center gap-3">
                  <FaCheckCircle
                    style={{ color: "#c58b91", fontSize: "20px" }}
                  />

                  <span className="text-secondary">{feature}</span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="btn btn-lg text-white px-4"
              style={{ backgroundColor: "#c58b91" }}>
              اكتشفي المزيد
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
