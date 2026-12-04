import { useEffect, useState } from "react";
import { FaPhone, FaWhatsapp, FaMapMarkerAlt, FaClock } from "react-icons/fa";

import { getSiteSettings } from "../services/siteSettingsService";
import type { SiteSettings } from "../services/siteSettingsService";

function ContactSection() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSiteSettings();
        setSettings(data);
      } catch (error) {
        console.error("Failed to load contact section settings:", error);
      }
    }

    loadSettings();
  }, []);

  const phone = settings?.phone || "";
  const whatsapp = settings?.whatsapp?.replace(/\D/g, "") || "";

  return (
    <section className="py-5 bg-light" id="contact">
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="fw-bold" style={{ color: "#c58b91" }}>
            تواصلي معنا
          </span>

          <h2 className="fw-bold mt-3">نحن هنا من أجلك</h2>

          <p className="text-secondary">
            يسعدنا استقبال استفساراتك ومساعدتك في اختيار الخدمة المناسبة.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100 p-4 text-center">
              <FaPhone className="mx-auto mb-3" size={30} color="#c58b91" />
              <h5 className="fw-bold">اتصلي بنا</h5>

              {phone ? (
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="text-secondary text-decoration-none mb-0"
                  dir="ltr">
                  {phone}
                </a>
              ) : (
                <p className="text-secondary mb-0">
                  لم يتم إضافة رقم الهاتف بعد
                </p>
              )}
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100 p-4 text-center">
              <FaMapMarkerAlt
                className="mx-auto mb-3"
                size={30}
                color="#c58b91"
              />
              <h5 className="fw-bold">موقعنا</h5>

              <p className="text-secondary mb-2">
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

          <div className="col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100 p-4 text-center">
              <FaClock className="mx-auto mb-3" size={30} color="#c58b91" />
              <h5 className="fw-bold">مواعيد العمل</h5>

              <p className="text-secondary mb-0">
                {settings?.openingHours || "لم يتم إضافة مواعيد العمل بعد"}
              </p>
            </div>
          </div>
        </div>

        {whatsapp && (
          <div className="text-center mt-5">
            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-lg text-white px-5"
              style={{ backgroundColor: "#25D366" }}>
              <FaWhatsapp className="ms-2" />
              تواصلي عبر واتساب
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

export default ContactSection;
