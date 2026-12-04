import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

// Public Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

// Admin Layout and Components
import AdminLayout from "./admin/layouts/AdminLayout";
import AdminProtectedRoute from "./admin/components/AdminProtectedRoute";

// Admin Pages
import AdminLoginPage from "./admin/pages/AdminLoginPage";
import AdminForgotPasswordPage from "./admin/pages/AdminForgotPasswordPage";
import AdminResetPasswordPage from "./admin/pages/AdminResetPassword";
import AdminDashboardPage from "./admin/pages/AdminDashboardPage";
import AdminServicesPage from "./admin/pages/AdminServicesPage";
import AdminImagesPage from "./admin/pages/AdminImagesPage";
import AdminSettingsPage from "./admin/pages/AdminSettingsPage";

// Public Layout
function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin Authentication */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route
          path="/admin/forgot-password"
          element={<AdminForgotPasswordPage />}
        />
        <Route
          path="/admin/reset-password"
          element={<AdminResetPasswordPage />}
        />

        {/* Protected Admin Dashboard */}
        <Route path="/admin" element={<AdminProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="services" element={<AdminServicesPage />} />
            <Route path="images" element={<AdminImagesPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
