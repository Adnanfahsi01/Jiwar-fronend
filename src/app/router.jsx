import { Suspense, lazy } from "react";
import { Navigate, createBrowserRouter } from "react-router-dom";
import i18n from "../lib/i18n";
import { GuestRoute } from "../components/common/GuestRoute";
import { ProtectedRoute } from "../components/common/ProtectedRoute";
import { AuthLayout } from "../layouts/AuthLayout";
import { ClientLayout } from "../layouts/ClientLayout";
import { CommerceLayout } from "../layouts/CommerceLayout";
import { StaffLayout } from "../layouts/StaffLayout";
const LoginPage = lazy(() => import("../features/auth/pages/LoginPage"));
const SignupPage = lazy(() => import("../features/auth/pages/SignupPage"));
const ForgotPasswordPage = lazy(() => import("../features/auth/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("../features/auth/pages/ResetPasswordPage"));
const DiscoverPage = lazy(() => import("../features/business/pages/DiscoverPage"));
const ShopDetailsPage = lazy(() => import("../features/business/pages/ShopDetailsPage"));
const BookingPage = lazy(() => import("../features/reservations/pages/BookingPage"));
const MyReservationsPage = lazy(() => import("../features/reservations/pages/MyReservationsPage"));
const FavoritesPage = lazy(() => import("../features/user/pages/FavoritesPage"));
const NotificationsPage = lazy(() => import("../features/notifications/pages/NotificationsPage"));
const ProfilePage = lazy(() => import("../features/user/pages/ProfilePage"));
const SettingsPage = lazy(() => import("../features/user/pages/SettingsPage"));
const CreateShopPage = lazy(() => import("../features/business/pages/CreateShopPage"));
const ManageMembersPage = lazy(() => import("../features/business/pages/ManageMembersPage"));
const ShopReservationsPage = lazy(() => import("../features/reservations/pages/ShopReservationsPage"));
const StaffAvailabilityPage = lazy(() => import("../features/business/pages/StaffAvailabilityPage"));
const StaffProfilePage = lazy(() => import("../features/business/pages/StaffProfilePage"));
const StaffAgendaPage = lazy(() => import("../features/reservations/pages/StaffAgendaPage"));

const withSuspense = (component) => (
  <Suspense fallback={<div className="grid h-48 place-items-center text-sm text-slate-500">{i18n.t("states.loading")}</div>}>
    {component}
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/app/home" replace />
  },
  {
    element: <GuestRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: withSuspense(<LoginPage />) },
          { path: "/signup", element: withSuspense(<SignupPage />) },
          { path: "/forgot-password", element: withSuspense(<ForgotPasswordPage />) },
          { path: "/reset-password", element: withSuspense(<ResetPasswordPage />) }
        ]
      }
    ]
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/app",
        element: <ClientLayout />,
        children: [
          { path: "home", element: withSuspense(<DiscoverPage />) },
          { path: "shops/:shopId", element: withSuspense(<ShopDetailsPage />) },
          { path: "booking/:shopId", element: withSuspense(<BookingPage />) },
          { path: "reservations", element: withSuspense(<MyReservationsPage />) },
          { path: "favorites", element: withSuspense(<FavoritesPage />) },
          { path: "notifications", element: withSuspense(<NotificationsPage />) },
          { path: "profile", element: withSuspense(<ProfilePage />) },
          { path: "settings", element: withSuspense(<SettingsPage />) }
        ]
      },
      {
        path: "/commerce",
        element: <CommerceLayout />,
        children: [
          { path: "create-shop", element: withSuspense(<CreateShopPage />) },
          { path: "shops/:shopId", element: withSuspense(<ShopDetailsPage />) },
          { path: "shops/:shopId/members", element: withSuspense(<ManageMembersPage />) },
          { path: "shops/:shopId/reservations", element: withSuspense(<ShopReservationsPage />) },
          { path: "shops/:shopId/staff", element: withSuspense(<StaffAvailabilityPage />) }
        ]
      },
      {
        path: "/staff",
        element: <StaffLayout />,
        children: [
          { path: "agenda", element: withSuspense(<StaffAgendaPage />) },
          { path: "profile", element: withSuspense(<StaffProfilePage />) },
          { path: "availability", element: withSuspense(<StaffAvailabilityPage />) }
        ]
      }
    ]
  }
]);
