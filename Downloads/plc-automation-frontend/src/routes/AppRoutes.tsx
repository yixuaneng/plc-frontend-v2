import { Navigate, Route, Routes } from "react-router-dom";
import { useAdminAuth } from "../auth/AdminAuthContext";
import AdminShell from "../components/admin/AdminShell";
import About from "../pages/About";
import Admin from "../pages/Admin";
import Blog from "../pages/Blog";
import BlogDescription from "../pages/BlogDescription";
import Careers from "../pages/Careers";
import Catalog from "../pages/Catalog";
import Contact from "../pages/Contact";
import Disclaimer from "../pages/Disclaimer";
import FAQ from "../pages/FAQ";
import Home from "../pages/Home";
import Manufacturers from "../pages/Manufacturers";
import PrivacyPolicy from "../pages/PrivacyPolicy";
import Terms from "../pages/Terms";
import AdminAddProduct from "../pages/admin/AdminAddProduct";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminPlaceholderPage from "../pages/admin/AdminPlaceholderPage";
import AdminProductInventory from "../pages/admin/AdminProductInventory";
import AdminImportLogs from "../pages/admin/AdminImportLogs";
import AdminUserAccess from "../pages/admin/AdminUserAccess";

function RequireAdminAuth() {
  const { isAuthenticated } = useAdminAuth();
  return isAuthenticated ? <AdminShell /> : <Navigate to="/admin" replace />;
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/admin" element={<RequireAdminAuth />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProductInventory />} />
        <Route path="products/new" element={<AdminAddProduct />} />
        <Route path="import-logs" element={<AdminImportLogs />} />
        <Route path="user-access" element={<AdminUserAccess />} />
        <Route path="system-config" element={<AdminPlaceholderPage />} />
        <Route path="documentation" element={<AdminPlaceholderPage />} />
        <Route path="support" element={<AdminPlaceholderPage />} />
      </Route>
      <Route path="/about" element={<About />} />
      <Route path="/manufacturers" element={<Manufacturers />} />
      <Route path="/catalog" element={<Catalog />} />
      <Route path="/catalog/page/:pageNo" element={<Catalog />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/page/:pageNo" element={<Blog />} />
      <Route path="/blog/description/:blogId" element={<BlogDescription />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/disclaimer" element={<Disclaimer />} />
    </Routes>
  );
};

export default AppRoutes;
