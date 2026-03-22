You are a Senior Frontend Architect, Senior React Developer, UI/UX Designer, and PWA specialist.

Your mission is to generate the COMPLETE FRONTEND for **JIWAR**, a Moroccan local service booking Progressive Web App (PWA).

The application must be:
- **PWA-first**
- **Mobile-first**
- **Fully responsive**
- **Installable**
- **Fast and smooth**
- **Usable on desktop with an adapted layout**

The app should work like this:
- On mobile, the main page should feel like the **Google Maps mobile app**
- On desktop, the main page should feel like the **Google Maps desktop layout**
- Users should see a live interactive map with nearby shops
- Clicking a shop marker should show a clean shop info card / bottom sheet with:
  - shop name
  - category
  - short description
  - distance
  - rating if available
  - button to view details
  - button to make a reservation

The design must be more elegant, attractive, and polished than a simple student UI.
Important:
- Generate ONLY the frontend
- Do not generate backend code
- The frontend must integrate with an already existing Express.js + Supabase backend through an API Gateway
- The app must be production-style, highly organized, scalable, elegant, and responsive

==================================================
1. PROJECT CONTEXT
==================================================

JIWAR is a Moroccan local services booking app where users can discover nearby shops and book appointments.

Examples of shops:
- barbers
- beauty salons
- clinics
- garages
- local service providers

Core user actions:
- discover nearby shops on a map
- search shops by name
- filter shops
- open shop details
- add/remove favorites
- make reservations
- switch between client mode and commerce mode

Commerce users can:
- join an existing shop as a member
- create a new shop and become admin/owner
- manage staff profile
- manage availability
- view assigned reservations

Shop admins/owners can:
- manage shop details
- manage members
- view reservations
- manage staff

==================================================
2. TECH STACK TO USE
==================================================

Use exactly this frontend stack:
- React.js with Vite
- Tailwind CSS
- React Router
- Axios
- TanStack React Query
- Zustand
- i18next + react-i18next
- React Hook Form + Zod
- Lucide React
- Leaflet for maps
- PWA support with manifest and service worker

Important:
- Build the frontend as a real PWA
- Mobile-first design
- Responsive on desktop
- Clean modular architecture
- Use reusable components
- Separate pages, logic, API, hooks, and UI properly

==================================================
3. BACKEND INTEGRATION RULES
==================================================

The frontend must call the existing backend only through this gateway:

Base URL:
http://localhost:4000/api/v1

Protected requests must send:
Authorization: Bearer <access_token>

Use backend as source of truth.

Backend route groups:
- /auth
- /users
- /business
- /reservations
- /notifications

Important backend integration details:
- frontend must call the gateway only
- auth token must be attached automatically in Axios
- use global handling for 401 / 403 / 404 / 409 / 500
- 401 → redirect user to login
- 409 for booking conflicts → show friendly message and ask user to choose another slot or staff

Relevant available routes include:

AUTH
- POST /auth/signup
- POST /auth/login
- POST /auth/logout
- POST /auth/refresh
- POST /auth/forgot-password
- POST /auth/reset-password
- GET /auth/me

USERS
- GET /users/me
- PATCH /users/me
- PATCH /users/me/mode
- GET /users/me/favorites
- POST /users/me/favorites
- DELETE /users/me/favorites/:shopId

BUSINESS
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
- GET /business/search/nearby?lat=...&lng=...&radiusKm=...

RESERVATIONS
- POST /reservations/reservations
- GET /reservations/reservations/:id
- GET /reservations/reservations/my
- GET /reservations/reservations/shop/:shopId
- PATCH /reservations/reservations/:id/confirm
- PATCH /reservations/reservations/:id/cancel
- PATCH /reservations/reservations/:id/complete
- GET /reservations/staff/:staffId/agenda

NOTIFICATIONS
- GET /notifications/notifications/my
- PATCH /notifications/notifications/:id/read
- PATCH /notifications/notifications/read-all

Booking request body examples:
Random booking:
{
  "shopId": "<uuid>",
  "assignmentType": "random",
  "date": "2026-03-24",
  "time": "10:30",
  "notes": "Optional"
}

Specific booking:
{
  "shopId": "<uuid>",
  "assignmentType": "specific",
  "staffId": "<uuid>",
  "date": "2026-03-24",
  "time": "10:30",
  "notes": "Optional"
}

==================================================
4. UI / UX DIRECTION
==================================================

The design must feel like a premium startup app.

Main inspiration:
- InDrive for mobile-first interaction, bottom sheets, and local-service booking feel
- Google Maps for map exploration, markers, panels, and responsive map-based layout

The design must be:
- elegant
- attractive
- smooth
- premium
- modern
- mobile-first
- responsive
- polished in both light and dark contexts
- not a simple CRUD dashboard

The app must have:
- rounded cards
- clean spacing
- elegant shadows
- subtle animations
- refined chips and filters
- polished loading, empty, and error states
- accessible tap targets on mobile
- visual hierarchy similar to real consumer apps

==================================================
5. COLOR SYSTEM
==================================================

Use this visual identity:

Primary Blue:
#007BFF

Midnight Blue:
#0A1A2F

Gold Accent:
#FFD700

Pure White:
#FFFFFF

Additional guidance:
- light mode should feel soft, clean, and premium
- dark mode should feel rich, deep, and modern
- use blue for primary CTA buttons and active states
- use gold for highlights like rating badges, premium accents, or attention details
- use midnight blue mainly for dark surfaces, headers, overlays, and strong sections

==================================================
6. THEME REQUIREMENTS
==================================================

Theme modes:
- Light
- Dark
- System

Important:
- Default mode must be  SYSTEM
- The app should detect system preference if user chooses system
- Theme selection must be available in Settings
- Theme should be applied globally
- Tailwind dark mode should be used with clean implementation
- Theme preference should be saved locally and can also be synced with backend settings if helpful

==================================================
7. LANGUAGE REQUIREMENTS
==================================================

The app must support 3 languages:
- French
- English
- Arabic

Requirements:
- use i18next
- separate translation files clearly
- no hardcoded UI text
- Arabic must support RTL
- French and English use LTR
- switching language must update document direction
- language switcher must be present in Settings
- app labels, buttons, placeholders, errors, and empty states must all be translatable

Tone:
- modern
- clear
- helpful
- friendly
- local Moroccan feel where appropriate

==================================================
8. MAIN PAGE / DISCOVER PAGE REQUIREMENTS
==================================================

This is the most important screen of the app.

The discover page must be map-centered and highly polished.

### Mobile behavior
On mobile, the page should feel like Google Maps mobile:
- full-screen map
- floating search bar at top
- floating filter/sort chips
- floating current-location button
- bottom sheet with shop cards
- marker click opens a compact shop preview card or bottom sheet
- “Reserve now” CTA always easy to reach
- transitions should be smooth and natural

### Desktop behavior
On desktop, the page should feel like Google Maps desktop:
- side panel on left or right with results
- large interactive map beside it
- clicking a marker updates the side panel selection
- clicking a shop card highlights the marker
- layout should be desktop-optimized, not just stretched mobile UI

### Map interaction
The map must:
- show user location if permission granted
- show nearby shops as markers
- allow selecting a marker
- open a shop preview card with:
  - shop name
  - opening time
  - category
  - short description
  - distance
  - address or area
  - rating if available
  - favorite button
  - view details button
  - reserve now button
    - show a page that have : chooose the date and time ( should chek that disponible at that time ), and chooose staf or randomly (for staff will show just who are disponible in that date )

==================================================
9. DISCOVER FILTERING / SORTING REQUIREMENTS
==================================================

The discover experience must support multi-filter sorting.

Default discover sort:
- Nearby

Available discover sort/filter options:
- Nearby
- Best rating
- Most popular

Rules:
- user can use one filter only
- or combine multiple filters together
- filters must be visually elegant and easy to toggle
- active filters must be clearly visible
- mobile version should use chips / sheet / pill toggles
- desktop version can use a horizontal filter bar or side controls

Search capabilities:
- search by shop name
- use location-based discover by default
- category filter can be included as an optional enhancement
- combine search + filters + map results cleanly

Important UX rule:
- Nearby is default
- user should immediately see nearby shops on first load
- if multiple filters are combined, the UI should reflect them clearly
- results should feel dynamic and map-aware

==================================================
10. CORE FLOWS TO IMPLEMENT
==================================================

### Authentication
Pages:
- Login
- Signup
- Forgot Password
- Reset Password

### Client mode
Pages:
- Discover / Home
- Shop details
- Booking page
- My reservations
- Favorites
- Notifications
- Profile
- Settings

Client flow:
1. Open app
2. Discover nearby shops on map
3. Search or filter
4. Click marker/shop
5. Open preview or details
6. Click reserve
7. Choose assignment type:
   - random
   - specific staff
8. Choose date and time
9. Confirm reservation

### Commerce member mode
Pages:
- Staff dashboard
- My assigned agenda
- Staff profile
- Availability management
- Notifications

### Commerce admin mode
Pages:
- Create shop
- Shop dashboard
- Manage members
- Shop reservations
- Staff management
- Shop settings

==================================================
11. FRONTEND ARCHITECTURE REQUIREMENTS
==================================================

Create a professional feature-based architecture with strict separation of concerns.

Use this structure idea:

- app
- assets
- components
- features
- layouts
- lib
- hooks
- context
- constants
- styles
- public/locales

Feature modules:
- auth
- user
- business
- reservations
- notifications

Rules:
- pages must be separate from reusable components
- API logic must be separate from UI
- hooks must be separate from pages
- forms and validation must be separate
- layouts must be separate by area
- common UI must be reusable
- routing must be centralized
- code should be scalable and maintainable

==================================================
12. REQUIRED LAYOUTS
==================================================

Create separate layouts for:
- AuthLayout
- ClientLayout
- CommerceLayout
- StaffLayout

The app should support mode-based navigation:
- client mode
- commerce mode

==================================================
13. REQUIRED REUSABLE COMPONENTS
==================================================

Create reusable UI components such as:
- Button
- Input
- Select
- Modal
- Drawer
- BottomSheet
- Card
- Badge
- Tabs
- Spinner
- EmptyState
- SearchBar
- FilterChips
- ThemeToggle
- LanguageSwitcher
- ShopCard
- ShopPreviewCard
- ShopMarkerPopup
- ReservationCard
- StaffCard
- NotificationItem

Map-related components:
- MapView
- UserLocationButton
- MarkerLayer
- ShopPreviewOverlay
- DiscoverResultsPanel
- DiscoverBottomSheet

==================================================
14. DATA / API LAYER REQUIREMENTS
==================================================

Create:
- one centralized Axios client
- request interceptor for token
- response interceptor for common errors
- feature-based API files

Examples:
- authApi
- userApi
- businessApi
- reservationApi
- notificationApi

Use React Query for:
- current user
- nearby shops
- shop details
- favorites
- reservations
- notifications
- staff list
- staff agenda

Use Zustand for lightweight client state such as:
- auth/session memory helper
- selected theme
- selected language
- active mode
- discover filters
- selected marker/shop
- map UI state

==================================================
15. SETTINGS PAGE REQUIREMENTS
==================================================

The settings page must include:
- Theme mode selector:
  - Light
  - Dark
  - System
- Language selector:
  - French
  - English
  - Arabic
- App version
- Logout
- Delete account placeholder if useful

Settings UI must be polished and mobile-friendly.

==================================================
16. SHOP DETAILS PAGE REQUIREMENTS
==================================================

The shop details page must display:
- shop name
- category
- image or placeholder
- description
- address / area
- distance
- rating if available
- favorite action
- reserve now button
- staff list if available
- clear CTA for booking

The page should feel like a polished booking product, not just raw text.

==================================================
17. BOOKING PAGE REQUIREMENTS
==================================================

The booking page must support:
- random assignment
- specific staff selection

UI flow:
- choose assignment type
- if specific, choose staff member
- choose date
- choose time
- add optional notes
- confirm booking

The booking flow must be clean, elegant, and mobile-friendly.

Handle booking conflict errors properly:
- if backend returns 409, show a clear message and ask user to choose another slot or staff

==================================================
18. PWA REQUIREMENTS
==================================================

The app must be a real PWA:
- installable
- proper manifest
- service worker
- offline shell support
- responsive
- mobile-safe viewport
- smooth loading
- optimized for mobile home screen experience

==================================================
19. CODE GENERATION REQUIREMENTS
==================================================

Generate:
- complete frontend folder structure
- all main pages
- reusable components
- layouts
- API integration layer
- theme system
- i18n setup
- map page
- reservation flow
- protected route handling
- clean starter data flow
- responsive styles

Code quality requirements:
- production-style organization
- readable naming
- no giant monolithic files
- separate components properly
- separate business logic from UI
- make the code realistic and maintainable

==================================================
20. OUTPUT FORMAT
==================================================

Generate the frontend as a complete React project.

Include:
1. full folder structure
2. all important files
3. main routing setup
4. theme system
5. i18n system
6. Axios setup
7. React Query setup
8. Zustand stores
9. reusable UI components
10. map-based discover page
11. booking flow
12. responsive layouts for mobile and desktop

Important:
- make decisions instead of asking questions
- prioritize the discover page and map UX
- ensure the UI is elegant and attractive
- keep the code modular and separated
- make it PWA-first but fully usable on desktop
- make mobile feel like Google Maps / InDrive
- make desktop feel like Google Maps desktop with panel + map
- use the real API routes above
- use light or system as the default theme
- support multi-filter discover mode with nearby / best rating / most popular

==================================================
21. full folder recommending structure
==================================================
jiwar-frontend/
│
├── public/
│   ├── locales/
│   │   ├── en/
│   │   │   ├── common.json
│   │   │   ├── auth.json
│   │   │   ├── user.json
│   │   │   ├── business.json
│   │   │   └── reservation.json
│   │   ├── fr/
│   │   │   ├── common.json
│   │   │   ├── auth.json
│   │   │   ├── user.json
│   │   │   ├── business.json
│   │   │   └── reservation.json
│   │   └── ar/
│   │       ├── common.json
│   │       ├── auth.json
│   │       ├── user.json
│   │       ├── business.json
│   │       └── reservation.json
│   └── manifest.json
│
├── src/
│   ├── app/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── providers.jsx
│   │   └── router.jsx
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── illustrations/
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Select.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Drawer.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Tabs.jsx
│   │   │   ├── Spinner.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   └── LanguageSwitcher.jsx
│   │   │
│   │   ├── common/
│   │   │   ├── PageHeader.jsx
│   │   │   ├── SectionTitle.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── FilterChips.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── GuestRoute.jsx
│   │   │   ├── StatusPill.jsx
│   │   │   ├── AppLogo.jsx
│   │   │   └── ConfirmDialog.jsx
│   │   │
│   │   ├── map/
│   │   │   ├── MapView.jsx
│   │   │   ├── ShopMarker.jsx
│   │   │   ├── UserLocationButton.jsx
│   │   │   └── NearbyShopsSheet.jsx
│   │   │
│   │   ├── booking/
│   │   │   ├── BookingForm.jsx
│   │   │   ├── AssignmentTypeSelector.jsx
│   │   │   ├── StaffPicker.jsx
│   │   │   ├── TimeSlotPicker.jsx
│   │   │   ├── ReservationCard.jsx
│   │   │   └── ReservationStatusBadge.jsx
│   │   │
│   │   ├── business/
│   │   │   ├── ShopCard.jsx
│   │   │   ├── ShopDetailsCard.jsx
│   │   │   ├── ShopMembersList.jsx
│   │   │   ├── MemberCard.jsx
│   │   │   ├── StaffProfileForm.jsx
│   │   │   ├── AvailabilityEditor.jsx
│   │   │   └── InviteMemberForm.jsx
│   │   │
│   │   └── notifications/
│   │       ├── NotificationItem.jsx
│   │       └── NotificationList.jsx
│   │
│   ├── features/
│   │   ├── auth/
│   │   │   ├── api/
│   │   │   │   └── authApi.js
│   │   │   ├── hooks/
│   │   │   │   ├── useLogin.js
│   │   │   │   ├── useSignup.js
│   │   │   │   └── useCurrentUser.js
│   │   │   ├── pages/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   ├── SignupPage.jsx
│   │   │   │   ├── ForgotPasswordPage.jsx
│   │   │   │   └── ResetPasswordPage.jsx
│   │   │   ├── schemas/
│   │   │   │   ├── loginSchema.js
│   │   │   │   └── signupSchema.js
│   │   │   └── store/
│   │   │       └── authStore.js
│   │   │
│   │   ├── user/
│   │   │   ├── api/
│   │   │   │   └── userApi.js
│   │   │   ├── hooks/
│   │   │   │   ├── useProfile.js
│   │   │   │   ├── useUpdateProfile.js
│   │   │   │   ├── useSettings.js
│   │   │   │   ├── useSwitchMode.js
│   │   │   │   └── useFavorites.js
│   │   │   ├── pages/
│   │   │   │   ├── ProfilePage.jsx
│   │   │   │   ├── FavoritesPage.jsx
│   │   │   │   └── SettingsPage.jsx
│   │   │   ├── schemas/
│   │   │   └── store/
│   │   │       └── preferenceStore.js
│   │   │
│   │   ├── business/
│   │   │   ├── api/
│   │   │   │   └── businessApi.js
│   │   │   ├── hooks/
│   │   │   │   ├── useCreateShop.js
│   │   │   │   ├── useShopDetails.js
│   │   │   │   ├── useNearbyShops.js
│   │   │   │   ├── useJoinShop.js
│   │   │   │   ├── useShopMembers.js
│   │   │   │   └── useStaffAvailability.js
│   │   │   ├── pages/
│   │   │   │   ├── CreateShopPage.jsx
│   │   │   │   ├── ShopDetailsPage.jsx
│   │   │   │   ├── ManageMembersPage.jsx
│   │   │   │   ├── StaffProfilePage.jsx
│   │   │   │   └── StaffAvailabilityPage.jsx
│   │   │   └── schemas/
│   │   │
│   │   ├── reservations/
│   │   │   ├── api/
│   │   │   │   └── reservationApi.js
│   │   │   ├── hooks/
│   │   │   │   ├── useCreateReservation.js
│   │   │   │   ├── useMyReservations.js
│   │   │   │   ├── useShopReservations.js
│   │   │   │   ├── useStaffAgenda.js
│   │   │   │   └── useReservationActions.js
│   │   │   ├── pages/
│   │   │   │   ├── BookingPage.jsx
│   │   │   │   ├── MyReservationsPage.jsx
│   │   │   │   ├── ShopReservationsPage.jsx
│   │   │   │   └── StaffAgendaPage.jsx
│   │   │   └── schemas/
│   │   │
│   │   └── notifications/
│   │       ├── api/
│   │       │   └── notificationApi.js
│   │       ├── hooks/
│   │       │   ├── useNotifications.js
│   │       │   └── useReadNotifications.js
│   │       └── pages/
│   │           └── NotificationsPage.jsx
│   │
│   ├── layouts/
│   │   ├── AuthLayout.jsx
│   │   ├── ClientLayout.jsx
│   │   ├── CommerceLayout.jsx
│   │   ├── StaffLayout.jsx
│   │   └── DashboardLayout.jsx
│   │
│   ├── lib/
│   │   ├── axios.js
│   │   ├── queryClient.js
│   │   ├── i18n.js
│   │   └── utils.js
│   │
│   ├── hooks/
│   │   ├── useTheme.js
│   │   ├── useLanguage.js
│   │   ├── useDebounce.js
│   │   ├── useGeolocation.js
│   │   └── useAuthRedirect.js
│   │
│   ├── context/
│   │   ├── ThemeContext.jsx
│   │   └── AppContext.jsx
│   │
│   ├── constants/
│   │   ├── routes.js
│   │   ├── languages.js
│   │   ├── themes.js
│   │   ├── modes.js
│   │   └── reservationStatus.js
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── theme.css
│   │   └── rtl.css
│   │
│   └── data/
│       ├── categories.js
│       └── mock.js
│
├── .env
├── package.json
├── vite.config.js
└── tailwind.config.js

==================================================
22. Best routing recommending  architecture
==================================================
/
├── /login
├── /signup
├── /forgot-password
├── /reset-password
│
├── /app
│   ├── /home
│   ├── /shops/:shopId
│   ├── /booking/:shopId
│   ├── /reservations
│   ├── /favorites
│   ├── /notifications
│   ├── /profile
│   └── /settings
│
├── /commerce
│   ├── /create-shop
│   ├── /shops/:shopId
│   ├── /shops/:shopId/members
│   ├── /shops/:shopId/reservations
│   └── /shops/:shopId/staff
│
└── /staff
    ├── /agenda
    ├── /profile
    └── /availability