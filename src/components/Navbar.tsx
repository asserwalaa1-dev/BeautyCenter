import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

import { getSiteSettings } from "../services/siteSettingsService";
import { getServiceImageUrl } from "../services/imageService";

function Navbar() {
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
        console.error("Failed to load navbar settings:", error);
      }
    }

    loadSettings();
  }, []);

  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3 sticky-top">
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
          {logoId && (
            <img
              src={getServiceImageUrl(logoId)}
              alt={centerName}
              style={{ width: "45px", height: "45px", objectFit: "contain" }}
            />
          )}

          <span className="fw-bold">{centerName}</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="فتح القائمة">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link">
                الرئيسية
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/services" className="nav-link">
                خدماتنا
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                من نحن
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/gallery" className="nav-link">
                معرض الصور
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">
                تواصل معنا
              </NavLink>
            </li>
          </ul>

          <Link to="/contact" className="btn btn-book mt-3 mt-lg-0">
            احجزي الآن
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
