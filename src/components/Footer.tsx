import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

import { getSiteSettings } from "../services/siteSettingsService";
import { getServiceImageUrl } from "../services/imageService";

import type { SiteSettings } from "../services/siteSettingsService";

function Footer() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSiteSettings();
        setSettings(data);
      } catch (error) {
        console.error("Failed to load footer settings:", error);
      }
    }

    loadSettings();
  }, []);

  const centerName = settings?.centerName || "Beauty Center";

  return (
    <footer className="text-white py-5" style={{ backgroundColor: "#38302f" }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              {settings?.logoId ? (
                <img
                  src={getServiceImageUrl(settings.logoId)}
                  alt={centerName}
                  style={{
                    width: "45px",
                    height: "45px",
                    objectFit: "contain",
                    borderRadius: "8px",
                  }}
                />
              ) : null}

              <h5 className="fw-bold mb-0">{centerName}</h5>
            </div>

            <p className="text-white-50 lh-lg">
              {settings?.description ||
                "وجهتك المثالية للجمال والعناية. نقدم لكِ تجربة مميزة تجمع بين الأناقة والراحة."}
            </p>

            {settings?.phone && (
              <p className="text-white-50 mb-2">الهاتف: {settings.phone}</p>
            )}

            {settings?.address && (
              <p className="text-white-50 mb-0">العنوان: {settings.address}</p>
            )}
          </div>

          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">روابط سريعة</h5>

            <div className="d-flex flex-column gap-2">
              <Link to="/" className="text-white-50">
                الرئيسية
              </Link>
              <Link to="/services" className="text-white-50">
                خدماتنا
              </Link>
              <Link to="/about" className="text-white-50">
                من نحن
              </Link>
              <Link to="/gallery" className="text-white-50">
                معرض الصور
              </Link>
              <Link to="/contact" className="text-white-50">
                تواصل معنا
              </Link>
            </div>
          </div>

          <div className="col-lg-4">
            <h5 className="fw-bold mb-3">تابعينا</h5>

            <div className="d-flex gap-3">
              {settings?.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white fs-4"
                  aria-label="Facebook">
                  <FaFacebookF />
                </a>
              )}

              {settings?.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white fs-4"
                  aria-label="Instagram">
                  <FaInstagram />
                </a>
              )}

              {settings?.whatsapp && (
                <a
                  href={`https://wa.me/${settings.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white fs-4"
                  aria-label="WhatsApp">
                  <FaWhatsapp />
                </a>
              )}
            </div>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="text-center text-white-50">
          جميع الحقوق محفوظة © {new Date().getFullYear()} {centerName}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
