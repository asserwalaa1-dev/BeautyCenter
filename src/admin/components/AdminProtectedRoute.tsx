import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { account } from "../../lib/appwrite";

function AdminProtectedRoute() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);

  useEffect(() => {
    async function checkAdmin() {
      try {
        const user = await account.get();

        setIsAdmin(user.labels.includes("admin"));
      } catch {
        setIsAdmin(false);
      }
    }

    checkAdmin();
  }, []);

  if (isAdmin === null) {
    return <p className="text-center mt-5">جاري التحقق من صلاحيات الحساب...</p>;
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}

export default AdminProtectedRoute;
