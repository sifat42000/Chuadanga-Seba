import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/public/HomePage";
import ServicesPage from "../pages/services/ServicesPage";
import ServiceDetailsPage from "../pages/services/ServiceDetailsPage";
import JobsPage from "../pages/jobs/JobsPage";
import JobDetailsPage from "../pages/jobs/JobDetailsPage";
import { PublicLayout, AuthLayout } from "../layouts/Layouts";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminLayout from "../layouts/AdminLayout";
import PostJobPage from "../pages/jobs/PostJobPage";
import PostServiceNeedPage from "../pages/services/PostServiceNeedPage";
import CreateWorkerProfilePage from "../pages/services/CreateWorkerProfilePage";

// Public Pages
import AboutPage from "../pages/public/AboutPage";
import ContactPage from "../pages/public/ContactPage";
import BlogPage from "../pages/public/BlogPage";
import PrivacyPolicyPage from "../pages/public/PrivacyPolicyPage";
import TermsPage from "../pages/public/TermsPage";
import WorkersPage from "../pages/WorkersPage";
import NotFoundPage from "../pages/public/NotFoundPage";

// Auth Pages
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";

// User Dashboard Pages
import UserDashboardHome from "../pages/dashboard/DashboardHomePage";
import UserProfilePage from "../pages/dashboard/ProfilePage";
import UserPostsPage from "../pages/dashboard/MyPostsPage";
import UserApplicationsPage from "../pages/dashboard/ApplicationsPage";
import UserRequestsPage from "../pages/dashboard/RequestsPage";
import UserReviewsPage from "../pages/dashboard/ReviewsPage";
import UserSettingsPage from "../pages/dashboard/SettingsPage";

// Worker Dashboard Pages
import WorkerDashboardHome from "../pages/worker/WorkerDashboardPage";
import WorkerProfilePage from "../pages/worker/WorkerProfilePage";
import WorkerRequestsPage from "../pages/worker/WorkerRequestsPage";
import WorkerReviewsPage from "../pages/worker/WorkerReviewsPage";
import WorkerEarningsPage from "../pages/worker/WorkerEarningsPage";
import WorkerSettingsPage from "../pages/worker/WorkerSettingsPage";

// Employer Dashboard Pages
import EmployerDashboardHome from "../pages/employer/EmployerDashboardPage";
import EmployerJobsPage from "../pages/employer/EmployerJobsPage";
import EmployerApplicationsPage from "../pages/employer/EmployerApplicationsPage";
import CompanyProfilePage from "../pages/employer/CompanyProfilePage";
import EmployerSettingsPage from "../pages/employer/EmployerSettingsPage";

import AdminDashboardHome from "../pages/admin/AdminDashboardPage";
import AdminUsersPage from "../pages/admin/AdminUsersPage";
import AdminWorkersPage from "../pages/admin/AdminWorkersPage";
import AdminJobsPage from "../pages/admin/AdminJobsPage";
import AdminServiceRequestsPage from "../pages/admin/AdminServiceRequestsPage";
import AdminCategoriesPage from "../pages/admin/AdminCategoriesPage";
import AdminLocationsPage from "../pages/admin/AdminLocationsPage";
import AdminReviewsPage from "../pages/admin/AdminReviewsPage";
import AdminReportsPage from "../pages/admin/AdminReportsPage";
import AdminPaymentsPage from "../pages/admin/AdminPaymentsPage";
import AdminFeaturedListingsPage from "../pages/admin/AdminFeaturedListingsPage";
import AdminSettingsPage from "../pages/admin/AdminSettingsPage";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServiceDetailsPage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/jobs/:id" element={<JobDetailsPage />} />
        <Route path="/workers" element={<WorkersPage />} />
        <Route path="/post-service-need" element={<PostServiceNeedPage />} />
        <Route path="/post-job" element={<PostJobPage />} />
        <Route path="/create-worker-profile" element={<CreateWorkerProfilePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        
        {/* Auth Pages now inside PublicLayout to have Navbar/Footer */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>


      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<DashboardLayout role="user" />}>
        <Route index element={<UserDashboardHome />} />
        <Route path="profile" element={<UserProfilePage />} />
        <Route path="posts" element={<UserPostsPage />} />
        <Route path="applications" element={<UserApplicationsPage />} />
        <Route path="requests" element={<UserRequestsPage />} />
        <Route path="reviews" element={<UserReviewsPage />} />
        <Route path="settings" element={<UserSettingsPage />} />
      </Route>

      {/* Worker Dashboard Routes */}
      <Route path="/worker-dashboard" element={<DashboardLayout role="worker" />}>
        <Route index element={<WorkerDashboardHome />} />
        <Route path="profile" element={<WorkerProfilePage />} />
        <Route path="service-requests" element={<WorkerRequestsPage />} />
        <Route path="reviews" element={<WorkerReviewsPage />} />
        <Route path="earnings" element={<WorkerEarningsPage />} />
        <Route path="settings" element={<WorkerSettingsPage />} />
      </Route>

      {/* Employer Dashboard Routes */}
      <Route path="/employer-dashboard" element={<DashboardLayout role="employer" />}>
        <Route index element={<EmployerDashboardHome />} />
        <Route path="jobs" element={<EmployerJobsPage />} />
        <Route path="applications" element={<EmployerApplicationsPage />} />
        <Route path="company-profile" element={<CompanyProfilePage />} />
        <Route path="settings" element={<EmployerSettingsPage />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardHome />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="workers" element={<AdminWorkersPage />} />
        <Route path="jobs" element={<AdminJobsPage />} />
        <Route path="service-requests" element={<AdminServiceRequestsPage />} />
        <Route path="categories" element={<AdminCategoriesPage />} />
        <Route path="locations" element={<AdminLocationsPage />} />
        <Route path="reviews" element={<AdminReviewsPage />} />
        <Route path="reports" element={<AdminReportsPage />} />
        <Route path="payments" element={<AdminPaymentsPage />} />
        <Route path="featured-listings" element={<AdminFeaturedListingsPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<PublicLayout />}>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
