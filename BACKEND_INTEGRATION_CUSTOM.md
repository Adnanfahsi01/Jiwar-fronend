# JIWAR Custom Backend Integration Documentation

## 1. Purpose
This document is written for backend developers who need to plug into the current JIWAR frontend.

It describes:
- Exact API gateway base URL expected by frontend.
- Authentication behavior and token expectations.
- Endpoint groups currently consumed by frontend.
- Request payload contracts used by forms.
- Response shape recommendations to avoid frontend mapping issues.
- Error handling behavior wired in frontend interceptors.
- Backend implementation checklist for smooth integration.

## 2. Current Frontend Expectations

### Base URL
Frontend uses one gateway base URL:
- http://localhost:4000/api/v1

Environment variable in frontend:
- VITE_API_BASE_URL

### Transport
- JSON request/response.
- Authorization header for protected endpoints:
  - Authorization: Bearer <access_token>

### API Client Behavior
Frontend Axios client does this globally:
- Adds Bearer token automatically when token exists.
- On 401: clears local session and redirects to login.
- On 403: shows permission error message.
- On 404: shows not-found message.
- On 409: shows booking conflict message.
- On 500+: shows generic server error message.

## 3. Authentication Contract

### 3.1 POST /auth/signup
Used by: Signup page

Expected request body:
```json
{
  "fullName": "string",
  "email": "string",
  "password": "string",
  "confirmPassword": "string"
}
```

Recommended response:
```json
{
  "message": "Signup successful",
  "user": {
    "id": "uuid",
    "fullName": "string",
    "email": "string"
  }
}
```

### 3.2 POST /auth/login
Used by: Login page

Expected request body:
```json
{
  "email": "string",
  "password": "string"
}
```

Required response fields for frontend auth store:
```json
{
  "accessToken": "jwt_or_token_string",
  "user": {
    "id": "uuid",
    "fullName": "string",
    "email": "string",
    "mode": "client|commerce|staff"
  }
}
```

### 3.3 POST /auth/logout
Used by: Logout action

Recommended response:
```json
{
  "message": "Logged out"
}
```

### 3.4 POST /auth/forgot-password
Used by: Forgot password page

Expected request body:
```json
{
  "email": "string"
}
```

### 3.5 POST /auth/reset-password
Used by: Reset password page

Expected request body:
```json
{
  "token": "string",
  "password": "string"
}
```

### 3.6 GET /auth/me
Used by: Current user bootstrap

Recommended response:
```json
{
  "id": "uuid",
  "fullName": "string",
  "email": "string",
  "mode": "client|commerce|staff"
}
```

## 4. User Contract

### 4.1 GET /users/me
Used by: Profile page

Response recommendation:
```json
{
  "id": "uuid",
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "mode": "client|commerce|staff"
}
```

### 4.2 PATCH /users/me
Used by: Profile update

Request body used by frontend:
```json
{
  "fullName": "string",
  "phone": "string"
}
```

### 4.3 PATCH /users/me/mode
Used by: Mode switch hook

Request body:
```json
{
  "mode": "client|commerce|staff"
}
```

### 4.4 Favorites
Endpoints:
- GET /users/me/favorites
- POST /users/me/favorites
- DELETE /users/me/favorites/:shopId

Frontend-friendly response for GET:
```json
{
  "shops": [
    {
      "id": "uuid",
      "name": "string",
      "category": "string",
      "description": "string",
      "rating": 4.7,
      "distanceKm": 1.2,
      "lat": 33.57,
      "lng": -7.58
    }
  ]
}
```

POST body expected by frontend:
```json
{
  "shopId": "uuid"
}
```

## 5. Business Contract

### 5.1 Nearby Search (critical for discover page)
Endpoint:
- GET /business/search/nearby?lat=...&lng=...&radiusKm=...

Frontend reads response with fallback parsing:
- data.shops OR data.data OR raw array

Best response format:
```json
{
  "shops": [
    {
      "id": "uuid",
      "name": "Atlas Barber",
      "category": "Barber",
      "description": "string",
      "rating": 4.7,
      "popularity": 120,
      "distanceKm": 1.3,
      "address": "string",
      "area": "string",
      "location": {
        "lat": 33.589,
        "lng": -7.611
      }
    }
  ]
}
```

Important map fields:
- Provide either location.lat/location.lng OR lat/lng.
- At least one coordinate format must exist or marker cannot render.

### 5.2 Shop Details
Endpoint:
- GET /business/shops/:shopId

Frontend accepts:
- data.shop OR root object

Recommended response:
```json
{
  "shop": {
    "id": "uuid",
    "name": "string",
    "category": "string",
    "description": "string",
    "address": "string",
    "area": "string",
    "rating": 4.8,
    "lat": 33.57,
    "lng": -7.58
  }
}
```

### 5.3 Shop Creation
Endpoint:
- POST /business/shops

Current frontend request body:
```json
{
  "name": "string",
  "category": "string",
  "description": "string"
}
```

### 5.4 Staff List by Shop
Endpoint:
- GET /business/shops/:shopId/staff

Frontend accepts:
- data.staff OR raw array

Recommended response:
```json
{
  "staff": [
    {
      "id": "uuid",
      "fullName": "string",
      "role": "string",
      "isAvailable": true
    }
  ]
}
```

### 5.5 Membership and staff management endpoints
Used/declared in API layer:
- POST /business/shops/:shopId/members/invite
- POST /business/shops/:shopId/members/join
- PATCH /business/shops/:shopId/members/:memberId/role
- DELETE /business/shops/:shopId/members/:memberId
- PATCH /business/shops/:shopId/staff/:staffId/profile
- PUT /business/shops/:shopId/staff/:staffId/availability

## 6. Reservations Contract

### 6.1 Create Reservation (critical)
Endpoint:
- POST /reservations/reservations

Frontend sends one of two payload patterns:

Random assignment:
```json
{
  "shopId": "uuid",
  "assignmentType": "random",
  "date": "2026-03-24",
  "time": "10:30",
  "notes": "Optional"
}
```

Specific staff assignment:
```json
{
  "shopId": "uuid",
  "assignmentType": "specific",
  "staffId": "uuid",
  "date": "2026-03-24",
  "time": "10:30",
  "notes": "Optional"
}
```

Conflict behavior:
- Return HTTP 409 for slot/staff conflict.
- Frontend already maps 409 to user guidance.

Suggested error body for 409:
```json
{
  "code": "BOOKING_CONFLICT",
  "message": "Slot already booked for this staff member"
}
```

### 6.2 Reservation Reads
Endpoints:
- GET /reservations/reservations/:id
- GET /reservations/reservations/my
- GET /reservations/reservations/shop/:shopId
- GET /reservations/staff/:staffId/agenda

Frontend accepts lists as:
- data.reservations OR raw array

Recommended reservation object shape:
```json
{
  "id": "uuid",
  "shopId": "uuid",
  "shopName": "Atlas Barber",
  "date": "2026-03-24",
  "time": "10:30",
  "status": "pending|confirmed|canceled|completed",
  "assignmentType": "random|specific",
  "staffId": "uuid|null",
  "notes": "string|null"
}
```

### 6.3 Reservation Actions
Endpoints:
- PATCH /reservations/reservations/:id/confirm
- PATCH /reservations/reservations/:id/cancel
- PATCH /reservations/reservations/:id/complete

Recommended response:
```json
{
  "message": "Reservation updated",
  "reservation": {
    "id": "uuid",
    "status": "confirmed"
  }
}
```

## 7. Notifications Contract

Endpoints:
- GET /notifications/notifications/my
- PATCH /notifications/notifications/:id/read
- PATCH /notifications/notifications/read-all

Frontend accepts list as:
- data.notifications OR raw array

Recommended notification object:
```json
{
  "id": "uuid",
  "title": "string",
  "message": "string",
  "read": false,
  "createdAt": "2026-03-22T12:00:00Z"
}
```

## 8. Status Codes and Error Contract

Use these semantics consistently:
- 200/201: success.
- 400: validation failure.
- 401: invalid/missing token.
- 403: authenticated but forbidden.
- 404: resource not found.
- 409: conflict (especially booking conflict).
- 422: semantic validation failure (optional if your API policy uses it).
- 500: unexpected server error.

Recommended generic error JSON:
```json
{
  "code": "ERROR_CODE",
  "message": "Human readable message",
  "details": {}
}
```

## 9. Response Shape Compatibility Rules
To keep frontend integration stable, preserve these keys when possible:
- Lists:
  - shops for shop lists.
  - staff for staff lists.
  - reservations for reservation lists.
  - notifications for notification lists.
- Auth login:
  - accessToken
  - user

Fallbacks exist in frontend for some endpoints, but explicit keys are preferred for long-term maintainability.

## 10. CORS and Gateway Requirements
Backend/gateway must allow frontend origin during development:
- http://localhost:5173

Required CORS support:
- Authorization header.
- JSON content type.
- Standard methods: GET, POST, PATCH, PUT, DELETE, OPTIONS.

## 11. Validation Rules Recommended for Backend
- Email format validation at auth and profile endpoints.
- Password minimum length aligned with frontend schema (>=6).
- Reservation date/time validity check.
- Staff availability enforcement when assignmentType=specific.
- Shop ownership/role checks for commerce endpoints.

## 12. Integration Checklist for Backend Team

Authentication:
- Implement login response with accessToken and user.
- Ensure 401 is returned for expired/invalid token.

Discover:
- Ensure nearby search returns valid coordinates.
- Ensure rating, distanceKm, and name fields are present.

Booking:
- Support both random and specific assignment.
- Return 409 for conflicts.

Notifications/Favorites:
- Ensure list wrappers match frontend expected keys.

General:
- Keep error message JSON consistent.
- Confirm CORS allows frontend origin.

## 13. Example End-to-End Flow

Discover + booking flow sequence:
1. Frontend gets geolocation.
2. Calls GET /business/search/nearby with lat/lng/radiusKm.
3. User selects a shop marker.
4. Frontend may call GET /business/shops/:shopId for full details.
5. User opens booking page.
6. Frontend calls GET /business/shops/:shopId/staff when needed.
7. Frontend submits POST /reservations/reservations.
8. If conflict -> backend returns 409.
9. Frontend shows conflict message and user retries with another slot/staff.

## 14. Notes for Future Backend Expansion
If backend adds:
- Pagination,
- Cursor-based lists,
- Search indexing,
- Availability matrix endpoint,

then add new response metadata while preserving current keys to avoid breaking existing UI.

## 15. File Mapping (Frontend Side)
For backend devs who want to inspect consuming code quickly:
- API client and interceptors: src/lib/axios.js
- Auth API methods: src/features/auth/api/authApi.js
- User API methods: src/features/user/api/userApi.js
- Business API methods: src/features/business/api/businessApi.js
- Reservation API methods: src/features/reservations/api/reservationApi.js
- Notification API methods: src/features/notifications/api/notificationApi.js
- Discover consumer: src/features/business/pages/DiscoverPage.jsx
- Booking consumer: src/features/reservations/pages/BookingPage.jsx
- Booking form payload source: src/components/booking/BookingForm.jsx

---
This is the backend-facing custom documentation for the current JIWAR frontend implementation.
