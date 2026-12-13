import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import PlaceholderPage from "./pages/PlaceholderPage";
import ProductListingPage from "./pages/ProductListingPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { CareProvider } from "./context/CareContext";
import { OrderProvider } from "./context/OrderContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import RoleGuard from "./components/auth/RoleGuard";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import ClientRegisterPage from "./pages/auth/ClientRegisterPage";
import CaregiverRegisterPage from "./pages/auth/CaregiverRegisterPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import AccountPage from "./pages/AccountPage";
import CheckoutPage from "./pages/CheckoutPage";
import ClientDashboard from "./pages/dashboards/ClientDashboard";
import ClientOrdersPage from "./pages/dashboards/ClientOrdersPage";
import CaregiverDashboard from "./pages/dashboards/CaregiverDashboard";
import OperationsDashboard from "./pages/dashboards/OperationsDashboard";
import SuperAdminDashboard from "./pages/dashboards/SuperAdminDashboard";
import OperationsManagementPage from "./pages/dashboards/OperationsManagementPage";
import AdminManagementPage from "./pages/dashboards/AdminManagementPage";
import { ROLES } from "./utils/roles";
import CaregiverServicesPage from "./pages/caregivers/CaregiverServicesPage";
import CaregiverServicePage from "./pages/caregivers/CaregiverServicePage";
import CareRequestPage from "./pages/care/CareRequestPage";
import CareRequestsPage from "./pages/care/CareRequestsPage";
import CareRequestDetailPage from "./pages/care/CareRequestDetailPage";
import OperationsCareRequestsPage from "./pages/care/OperationsCareRequestsPage";
import CaregiverAssignmentsPage from "./pages/care/CaregiverAssignmentsPage";
import AttendancePage from "./pages/care/AttendancePage";
import HouseholdVerificationPage from "./pages/verification/HouseholdVerificationPage";
import CaregiverVerificationPage from "./pages/verification/CaregiverVerificationPage";

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AuthProvider>
          <CareProvider>
            <OrderProvider>
              <Navbar />
              <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/shop" element={<ProductListingPage />} />
            <Route path="/shop/product/:id" element={<ProductDetailPage />} />
            <Route path="/shop/:audience" element={<ProductListingPage />} />
            <Route path="/shop/:audience/:subcategory" element={<ProductListingPage />} />
            <Route path="/caregivers" element={<CaregiverServicesPage />} />
            <Route path="/caregivers/:type" element={<CaregiverServicePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/register/client" element={<ClientRegisterPage />} />
            <Route path="/register/caregiver" element={<CaregiverRegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route path="/profile" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT, ROLES.CAREGIVER]}><AccountPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/checkout" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT]}><CheckoutPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/caregivers/request" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT]}><CareRequestPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/care/requests" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT]}><CareRequestsPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/care/requests/:id" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT, ROLES.CAREGIVER]}><CareRequestDetailPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/operations/requests" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.OPERATIONS_ADMIN]}><OperationsCareRequestsPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/caregiver/assignments" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CAREGIVER]}><CaregiverAssignmentsPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/verification/household" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT]}><HouseholdVerificationPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/verification/caregiver" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CAREGIVER]}><CaregiverVerificationPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/care/requests/:id/attendance" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT, ROLES.CAREGIVER]}><AttendancePage /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/client" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT]}><ClientDashboard /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/client/orders" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CLIENT]}><ClientOrdersPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/caregiver" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.CAREGIVER]}><CaregiverDashboard /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/operations" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.OPERATIONS_ADMIN]}><OperationsDashboard /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/operations/manage" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.OPERATIONS_ADMIN]}><OperationsManagementPage /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/admin" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.SUPER_ADMIN]}><SuperAdminDashboard /></RoleGuard></ProtectedRoute>} />
            <Route path="/dashboard/admin/manage" element={<ProtectedRoute><RoleGuard allowedRoles={[ROLES.SUPER_ADMIN]}><AdminManagementPage /></RoleGuard></ProtectedRoute>} />
            <Route path="*" element={<PlaceholderPage />} />
              </Routes>
              <Footer />
            </OrderProvider>
          </CareProvider>
        </AuthProvider>
      </CartProvider>
    </BrowserRouter>
  );
}
