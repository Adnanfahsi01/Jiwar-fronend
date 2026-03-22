# JIWAR Frontend Documentation

## 1. Project Overview
JIWAR is a mobile-first Progressive Web App frontend for discovering local Moroccan service providers and booking appointments.

Primary goals:
- PWA-first architecture.
- Google Maps-inspired discover experience on mobile and desktop.
- Integration with an existing Express.js + Supabase backend through API Gateway.
- Scalable, feature-based React architecture.

Core user capabilities:
- Authentication and profile management.
- Nearby shop discovery on map.
- Filter/search and marker-based navigation.
- Favorites and notifications.
- Booking flow with random or specific staff assignment.
- Commerce and staff operational surfaces.

## 2. Tech Stack
Framework and build:
- React 18 + Vite 5.
- React Router 6.

Styling and UI:
- Tailwind CSS 3.
- Custom design tokens via CSS variables.
- Lucide React icons.

Data and state:
- Axios for HTTP.
- TanStack React Query for server-state caching/mutations.
- Zustand for client-side UI/session/preferences state.

Forms and validation:
- React Hook Form.
- Zod + @hookform/resolvers.

Localization:
- i18next + react-i18next.
- i18next-http-backend.
- i18next-browser-languagedetector.

Maps and location:
- Leaflet + react-leaflet.

PWA:
- vite-plugin-pwa.
- Web App Manifest.
- Service Worker (generateSW mode).

## 3. Runtime Requirements
Development tools:
- Node.js 18+ recommended.
- npm 9+ recommended.

Environment variable:
- VITE_API_BASE_URL=http://localhost:4000/api/v1

Defined in:
- .env

## 4. Quick Start
Install:
```bash
npm install
```

Run dev server:
```bash
npm run dev
```

Build production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## 5. Root Structure
High-level root files and directories:
- public
- src
- index.html
- package.json
- vite.config.js
- tailwind.config.js
- postcss.config.js
- .env
- DOCUMENTATION.md

## 6. Source Architecture
The app follows a feature-first modular architecture with shared system layers.

Top-level source domains:
- src/app: app entry, provider composition, router.
- src/components: reusable visual and interaction primitives.
- src/features: business modules with api/hooks/pages/store/schemas.
- src/layouts: route-level shells.
- src/lib: integration utilities (axios, query, i18n, helpers).
- src/hooks: global reusable hooks.
- src/constants: static app constants.
- src/context: optional context wrappers.
- src/styles: global/theme/RTL styles.
- src/data: category and local mock helper data.

## 7. Application Lifecycle
Main boot sequence:
1. index.html mounts root element.
2. src/app/main.jsx imports global styles and i18n, registers SW.
3. src/app/App.jsx composes AppProviders and RouterProvider.
4. src/app/providers.jsx configures React Query provider and runtime preference hooks.
5. src/app/router.jsx resolves guarded routes and lazy page chunks.

## 8. Routing Model
Entry points:
- / -> redirects to /app/home.
- Guest-only auth routes under AuthLayout:
  - /login
  - /signup
  - /forgot-password
  - /reset-password
- Protected routes under ProtectedRoute.

Protected route areas:
- Client area: /app/*
  - /app/home
  - /app/shops/:shopId
  - /app/booking/:shopId
  - /app/reservations
  - /app/favorites
  - /app/notifications
  - /app/profile
  - /app/settings
- Commerce area: /commerce/*
  - /commerce/create-shop
  - /commerce/shops/:shopId
  - /commerce/shops/:shopId/members
  - /commerce/shops/:shopId/reservations
  - /commerce/shops/:shopId/staff
- Staff area: /staff/*
  - /staff/agenda
  - /staff/profile
  - /staff/availability

Route protection:
- GuestRoute blocks authenticated users from auth screens.
- ProtectedRoute redirects unauthenticated users to /login.

Code splitting:
- Route pages are lazy-loaded with Suspense fallback.

## 9. Layout System
Layouts define UX shells per area:
- AuthLayout: centered card auth flow.
- ClientLayout: sticky header + mobile bottom nav + content panel.
- CommerceLayout: operational dashboard shell.
- StaffLayout: staff workspace shell.
- DashboardLayout: neutral outlet wrapper.

## 10. Design System and Theming
Brand palette:
- Primary blue: #007BFF
- Midnight blue: #0A1A2F
- Gold accent: #FFD700
- White: #FFFFFF

Theme engine:
- Theme preference values: light, dark, system.
- Stored in localStorage via Zustand preference store.
- Applied globally using:
  - document.documentElement.dataset.theme
  - dark class toggle on html.

Core style files:
- src/styles/theme.css: token definitions for light/dark.
- src/styles/globals.css: base styles and background atmosphere.
- src/styles/rtl.css: direction-aware typography/behavior.

## 11. Internationalization (i18n)
Supported languages:
- English (en)
- French (fr)
- Arabic (ar)

Namespaces in use:
- common
- auth
- user
- business
- reservation
- notifications

Locale location:
- public/locales/{lang}/{namespace}.json

Direction handling:
- Arabic sets document direction to rtl.
- English/French set direction to ltr.

## 12. PWA Implementation
PWA behavior is configured using vite-plugin-pwa in vite.config.js.

Features:
- Web manifest metadata and icons.
- Standalone display mode.
- Auto service worker registration.
- Generated service worker with Workbox.
- Runtime tile caching for OpenStreetMap endpoints.

Public assets:
- public/manifest.json
- public/favicon.svg
- public/apple-touch-icon.svg
- public/mask-icon.svg

## 13. Networking and API Integration
Base gateway URL:
- http://localhost:4000/api/v1
- Read from VITE_API_BASE_URL.

Axios client:
- Defined in src/lib/axios.js.
- Centralized timeout and baseURL.
- Request interceptor injects Bearer token from auth store.
- Response interceptor normalizes common error handling.

Global response handling rules:
- 401: clear session and redirect to /login.
- 403: attach permission message.
- 404: attach not-found message.
- 409: attach booking conflict message.
- 500+: attach server error message.

## 14. Feature API Modules
Auth API (src/features/auth/api/authApi.js):
- POST /auth/signup
- POST /auth/login
- POST /auth/logout
- POST /auth/forgot-password
- POST /auth/reset-password
- GET /auth/me

User API (src/features/user/api/userApi.js):
- GET /users/me
- PATCH /users/me
- PATCH /users/me/mode
- GET /users/me/favorites
- POST /users/me/favorites
- DELETE /users/me/favorites/:shopId

Business API (src/features/business/api/businessApi.js):
- POST /business/shops
- GET /business/shops/:shopId
- PATCH /business/shops/:shopId
- POST /business/shops/:shopId/members/invite
- POST /business/shops/:shopId/members/join
- PATCH /business/shops/:shopId/members/:memberId/role
- DELETE /business/shops/:shopId/members/:memberId
- GET /business/shops/:shopId/staff
- PATCH /business/shops/:shopId/staff/:staffId/profile
- PUT /business/shops/:shopId/staff/:staffId/availability
- GET /business/search/nearby

Reservations API (src/features/reservations/api/reservationApi.js):
- POST /reservations/reservations
- GET /reservations/reservations/:id
- GET /reservations/reservations/my
- GET /reservations/reservations/shop/:shopId
- PATCH /reservations/reservations/:id/confirm
- PATCH /reservations/reservations/:id/cancel
- PATCH /reservations/reservations/:id/complete
- GET /reservations/staff/:staffId/agenda

Notifications API (src/features/notifications/api/notificationApi.js):
- GET /notifications/notifications/my
- PATCH /notifications/notifications/:id/read
- PATCH /notifications/notifications/read-all

## 15. State Management Strategy
Client state (Zustand):
- authStore:
  - accessToken
  - user
  - isAuthenticated
  - session persistence in localStorage
- preferenceStore:
  - theme
  - language
  - mode
  - local persistence
- discoverStore:
  - query
  - sortBy
  - category
  - selectedShop
  - radiusKm
  - userPosition

Server state (React Query):
- Query hooks per feature for read operations.
- Mutation hooks for create/update/delete flows.
- Invalidation patterns to keep caches coherent.

## 16. Core Hooks
Global hooks:
- useTheme: resolves and applies active theme.
- useLanguage: applies current language and document direction.
- useDebounce: generic value debounce helper.
- useGeolocation: browser geolocation wrapper.
- useAuthRedirect: route-level auth redirect helper.

Feature hooks examples:
- auth: useLogin, useSignup, useCurrentUser.
- business: useNearbyShops, useShopDetails, useShopMembers, useCreateShop.
- reservations: useCreateReservation, useMyReservations, useStaffAgenda.
- notifications: useNotifications, useReadNotifications.

## 17. Reusable Component System
UI primitives:
- Button, Input, Select, Card, Badge, Tabs, Spinner.
- Modal, Drawer, BottomSheet.
- ThemeToggle, LanguageSwitcher, EmptyState.

Common utilities:
- SearchBar, FilterChips, PageHeader, SectionTitle.
- ProtectedRoute, GuestRoute, AppLogo.

Business components:
- ShopCard, ShopDetailsCard, ShopPreviewCard, ShopMarkerPopup.
- MemberCard, ShopMembersList, StaffProfileForm, InviteMemberForm.

Booking components:
- BookingForm, AssignmentTypeSelector, StaffPicker, TimeSlotPicker.
- ReservationCard, ReservationStatusBadge.

Map components:
- MapView.
- UserLocationButton.
- NearbyShopsSheet.
- DiscoverBottomSheet.
- DiscoverResultsPanel.
- ShopPreviewOverlay.

## 18. Discover Experience
Main page:
- src/features/business/pages/DiscoverPage.jsx

Mobile behavior:
- Full map with floating controls.
- Bottom sheet with nearby shop cards.
- Marker selection can open preview overlay and booking/detail CTAs.

Desktop behavior:
- Split interface with side list panel and interactive map.
- Shop selection sync across cards and markers.

Map behavior:
- Geolocation integration with fallback coordinates.
- Nearby data query by lat/lng/radius.
- Sorting options:
  - nearby
  - bestRating
  - mostPopular
- Search by shop name.

## 19. Booking Flow
Booking page:
- src/features/reservations/pages/BookingPage.jsx

Booking form behavior:
1. Select assignment type:
   - random
   - specific
2. If specific is selected, choose staff member.
3. Select date and time slot.
4. Add optional notes.
5. Submit reservation.

Conflict handling:
- Backend 409 is mapped to user-friendly conflict message via axios interceptor.

## 20. Authentication and Session
Auth pages:
- LoginPage
- SignupPage
- ForgotPasswordPage
- ResetPasswordPage

Session handling:
- Token stored under localStorage key jiwar_access_token.
- Auth store sets/clears session.
- 401 always clears session and navigates to /login.

## 21. Notifications and Favorites
Notifications:
- Query user notifications.
- Mark one or all as read.
- Empty-state support.

Favorites:
- Fetch current favorite shops.
- Toggle favorite add/remove via mutation hook.
- Empty-state support.

## 22. Constants and Utilities
Important constants:
- src/constants/routes.js
- src/constants/languages.js
- src/constants/themes.js
- src/constants/modes.js
- src/constants/reservationStatus.js

Utility helpers:
- src/lib/utils.js
  - cn (className merge helper)
  - formatDistanceKm
  - safeArray

## 23. Build and Performance Notes
Build status:
- Production build currently succeeds.
- PWA service worker is generated during build.

Optimization already present:
- Route-level code splitting with React.lazy.
- Query stale-time and refetch controls.
- Runtime tile caching.

Potential improvements:
- More granular component-level split for heavy map/business modules.
- Image optimization pipeline when real media assets are added.

## 24. Security and Reliability Notes
Current protections:
- Bearer token injection centralized.
- Unauthenticated route guard.
- Standardized HTTP error treatment.

Recommendations for production hardening:
- Use secure HttpOnly cookie flow if backend supports it.
- Add CSRF strategy if cookie auth is adopted.
- Add Content Security Policy in deployment layer.
- Add request/response schema validation for critical endpoints.

## 25. Known Gaps and Placeholders
Some operational pages/components currently act as scaffolds and should be expanded with richer backend-driven workflows:
- Staff profile and availability advanced editors.
- Some commerce operational controls.
- Additional edge-state handling for long-running mutations.

These placeholders are intentional and keep the architecture ready for incremental feature completion.

## 26. Development Guidelines
Recommended implementation pattern for new features:
1. Add feature API method in src/features/{feature}/api.
2. Add query/mutation hook in src/features/{feature}/hooks.
3. Add or update page in src/features/{feature}/pages.
4. Reuse existing shared UI components from src/components.
5. Add all new text keys to locales in en/fr/ar.
6. Keep route additions centralized in src/app/router.jsx.
7. Invalidate relevant React Query keys after mutations.

## 27. Deployment Checklist
Before deploying:
- Set correct VITE_API_BASE_URL for target environment.
- Run npm run build.
- Verify service worker and manifest in dist.
- Test language switching and RTL layout.
- Validate auth redirects (guest/protected routes).
- Validate booking conflict handling.
- Validate map tiles availability and caching.

## 28. File Reference Index (Key Files)
Core app:
- src/app/main.jsx
- src/app/App.jsx
- src/app/providers.jsx
- src/app/router.jsx

Infrastructure:
- src/lib/axios.js
- src/lib/queryClient.js
- src/lib/i18n.js

State:
- src/features/auth/store/authStore.js
- src/features/user/store/preferenceStore.js
- src/features/business/store/discoverStore.js

Discover and map:
- src/features/business/pages/DiscoverPage.jsx
- src/components/map/MapView.jsx
- src/components/map/NearbyShopsSheet.jsx
- src/components/map/ShopPreviewOverlay.jsx

Booking:
- src/features/reservations/pages/BookingPage.jsx
- src/components/booking/BookingForm.jsx

PWA and public:
- public/manifest.json
- vite.config.js

## 29. Appendix: Troubleshooting
Issue: App redirects to login unexpectedly.
- Check token in localStorage key jiwar_access_token.
- Check /auth/me response and 401 interceptor behavior.

Issue: Locales not loading.
- Confirm files exist in public/locales/{lang}/{namespace}.json.
- Confirm namespace list in src/lib/i18n.js includes required namespace.

Issue: Map markers not showing.
- Confirm shop objects contain lat/lng or location.lat/location.lng.
- Check nearby endpoint response shape and safeArray fallback.

Issue: Booking fails with conflict message.
- This is expected for HTTP 409 slot collisions.
- User should select another slot or staff.

---

This documentation reflects the current implemented frontend state in this workspace and is intended to be maintained alongside ongoing feature delivery.
