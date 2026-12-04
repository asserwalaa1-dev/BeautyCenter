import { useEffect, useState } from "react";
import {
  FaPhone,
  FaLocationDot,
  FaClock,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaEnvelope,
} from "react-icons/fa6";

import { getSiteSettings } from "../services/siteSettingsService";

import type { SiteSettings } from "../services/siteSettingsService";

function Contact() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSiteSettings();
        setSettings(data);
      } catch (error) {
        console.error("Failed to load contact settings:", error);
      }
    }

    loadSettings();
  }, []);

  const phone = settings?.phone || "";
  const whatsapp = settings?.whatsapp?.replace(/\D/g, "") || "";

  return (
    <main>
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <span className="badge rounded-pill p-2 mb-3">تواصلي معنا</span>

            <h1 className="fw-bold mb-3">يسعدنا تواصلك معنا</h1>

            <p className="text-muted">
              عندك استفسار عن إحدى خدماتنا؟ تواصلي معنا وسنكون سعداء بمساعدتك.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-4">
                <FaPhone className="fs-2 mb-3 mx-auto" />

                <h5 className="fw-bold">رقم الهاتف</h5>

                {phone ? (
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="text-muted text-decoration-none mb-0"
                    dir="ltr">
                    {phone}
                  </a>
                ) : (
                  <p className="text-muted mb-0">لم يتم إضافة رقم الهاتف بعد</p>
                )}
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-4">
                <FaLocationDot className="fs-2 mb-3 mx-auto" />

                <h5 className="fw-bold">العنوان</h5>

                <p className="text-muted mb-2">
                  {settings?.address || "لم يتم إضافة العنوان بعد"}
                </p>

                {settings?.mapsUrl && (
                  <a
                    href={settings.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-decoration-none">
                    عرض الموقع على الخريطة
                  </a>
                )}
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-4 h-100 text-center p-4">
                <FaClock className="fs-2 mb-3 mx-auto" />

                <h5 className="fw-bold">مواعيد العمل</h5>

                <p className="text-muted mb-0">
                  {settings?.openingHours || "لم يتم إضافة مواعيد العمل بعد"}
                </p>
              </div>
            </div>
          </div>

          {settings?.email && (
            <div className="text-center mt-4">
              <FaEnvelope className="ms-2" />
              <a
                href={`mailto:${settings.email}`}
                className="text-decoration-none text-muted">
                {settings.email}
              </a>
            </div>
          )}

          <div className="text-center mt-5">
            <h4 className="fw-bold mb-3">تواصلي معنا مباشرة</h4>

            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-success px-4 py-3 rounded-pill mb-4">
                <FaWhatsapp className="ms-2" />
                تواصل عبر واتساب
              </a>
            )}

            <div className="d-flex justify-content-center gap-4">
              {settings?.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="fs-3 text-dark"
                  aria-label="Facebook">
                  <FaFacebook />
                </a>
              )}

              {settings?.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="fs-3 text-dark"
                  aria-label="Instagram">
                  <FaInstagram />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
