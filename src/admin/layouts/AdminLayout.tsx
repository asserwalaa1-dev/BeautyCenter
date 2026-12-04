import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import { Outlet, Link } from "react-router-dom";

import { getSiteSettings } from "../../services/siteSettingsService";
import { getServiceImageUrl } from "../../services/imageService";

function AdminLayout() {
  const [centerName, setCenterName] = useState("Beauty Center");
  const [logoId, setLogoId] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const settings = await getSiteSettings();

        if (settings) {
          setCenterName(settings.centerName || "Beauty Center");
          setLogoId(settings.logoId || "");
        }
      } catch (error) {
        console.error("Failed to load admin layout settings:", error);
      }
    }

    loadSettings();
  }, []);

  return (
    <div
      className="min-vh-100"
      style={{ backgroundColor: "#faf6f2", color: "#38302f" }}>
      <header className="bg-white shadow-sm py-3">
        <Container className="d-flex justify-content-between align-items-center">
          <Link
            to="/admin"
            className="text-decoration-none d-flex align-items-center gap-2"
            style={{ color: "#a96f77" }}>
            {logoId && (
              <img
                src={getServiceImageUrl(logoId)}
                alt={centerName}
                style={{
                  width: "45px",
                  height: "45px",
                  objectFit: "contain",
                  borderRadius: "8px",
                }}
              />
            )}

            <span className="fw-bold fs-5">{centerName}</span>
          </Link>

          <Link to="/" className="btn btn-outline-book">
            العودة للموقع
          </Link>
        </Container>
      </header>

      <Container className="py-4">
        <h3 className="fw-bold mb-4">لوحة التحكم</h3>
        <Outlet />
      </Container>
    </div>
  );
}

export default AdminLayout;
