# TalentHive Backend API

This repository contains the backend API for the TalentHive platform.

## Overview
- Express-based REST API.
- MongoDB via Mongoose.
- JWT-based authentication (cookie `token` or `Authorization: Bearer <token>`).
- Role-based access control for `creator` and `client` roles.

Base URL: `/api`

## Environment
Required environment variables:
- `MONGODB_URI` - MongoDB connection string.
- `JWT_SECRET` - Secret for signing JWTs.
- `PORT` (optional) - Defaults to `4000`.
- `FRONTEND_ORIGIN` (optional) - Used in CORS configuration.

## Running
Install dependencies and start the server:

```bash
cd Backend
npm install
npm run dev
```

Server will listen on `http://localhost:${PORT || 4000}` by default.

## Authentication
- Endpoint to sign up: `POST /api/auth/signup` returns a token and sets a `token` cookie.
- Endpoint to login: `POST /api/auth/login` returns a token and sets a `token` cookie.
- Token can be passed in the cookie `token` or `Authorization: Bearer <token>` header.
- `GET /api/auth/me` returns the authenticated user (requires auth).
- `POST /api/auth/logout` clears the cookie.

## Middleware
- `authenticate`: Validates the JWT and populates `req.user`.
- `requireRole(role)`: Ensures `req.user.role` matches provided roles.
- `validate`: Uses `express-validator` to validate incoming bodies.

## Health Check
- `GET /health` - Returns `200` and `{ status: 'ok' }`.

## Endpoints
All endpoints below are described with route, method, permissions, request body, and response summary.

### Public Routes (no auth)
- `GET /api/public/portfolio`
  - Description: List published portfolio items.
  - Query: `tags` (comma-separated), `search`, `page`, `limit`.
  - Response: `{ items: [PortfolioItem] }`

- `GET /api/public/portfolio/:slug`
  - Description: Get a single published portfolio item by `slug`.
  - Response: `{ item: PortfolioItem }` or `404` if not found.

- `POST /api/public/inquiries`
  - Description: Create an inquiry from a visitor.
  - Body Validation: `name` (min 2), `email` (email), `message` (min 10)
  - Response: `201 { inquiry }`.

- `GET /api/public/testimonials`
  - Returns: up to 20 `Feedback` items flagged as `isPublicTestimonial: true`.

### Auth Routes
- `POST /api/auth/signup`
  - Body: `{ name, email, password, role }` where role is `creator` or `client`.
  - Validation: `name`(>=2), `email`(valid), `password`(>=8), `role` in `creator|client`.
  - Response: `201 { user, token }` with cookie set.

- `POST /api/auth/login`
  - Body: `{ email, password }`.
  - Response: `{ user, token }` with cookie set, `401` if invalid.

- `POST /api/auth/logout`
  - Clears token cookie, returns `{ message: 'Logged out' }`.

- `GET /api/auth/me`
  - Returns `{ user }` from token.

### Creator Routes (auth + requireRole('creator'))
Base path: `/api/creator`

- `GET /api/creator/inquiries`
  - Returns `{ inquiries }` sorted by newest.

- `PATCH /api/creator/inquiries/:id`
  - Body: `{ status }` where `status` is `reviewed|rejected`.
  - Updates inquiry status, returns `{ inquiry }`.

- `POST /api/creator/inquiries/:id/convert`
  - Body: Optional `{ title }`.
  - Converts an inquiry into a project and optionally creates a client user if email is new.
  - Response: `201 { project }`.

- `GET /api/creator/projects`
  - Returns projects owned by authenticated creator: `{ projects }`.

- `POST /api/creator/portfolio`
  - Body: `{ title, slug, description, coverImage, media, tags, status }`.
  - Validation: `title` & `slug` required.
  - Response: `201 { item }`.

- `PATCH /api/creator/portfolio/:id`
  - Update a portfolio item owned by the creator, returns `{ item }`.

- `DELETE /api/creator/portfolio/:id`
  - Delete a portfolio item. Returns `204` on success.

### Client Routes (auth + requireRole('client'))
Base path: `/api/client`

- `GET /api/client/projects`
  - Returns `{ projects }` for authenticated client.

- `POST /api/client/projects/:id/feedback`
  - Body: `{ rating?, comment (min 3), milestoneIndex? }`.
  - Returns: `201 { feedback }`.

- `POST /api/client/projects/:id/approve-final`
  - Sets `project.status` to `completed` and returns `{ project }`.

### Project Routes (auth required)
Base path: `/api/projects`

- `GET /api/projects/:id`
  - Returns project details for a project where the user is a member (client or creator).

- `GET /api/projects/:id/milestones`
  - Returns `{ milestones }` of the project.

- `POST /api/projects/:id/milestones`
  - Body: `{ title, notes, files }` (title required)
  - Adds milestone with `status: 'submitted'` and `submittedAt` timestamp.
  - Returns `201 { milestones }`.

## Models (summary)
- `User` - fields: `name`, `email`, `password` (stored hashed), `role` (`creator|client`), `bio`, `avatarUrl`, `tags`, `socialLinks`.
  - Methods: `comparePassword`, `generateAuthToken`.

- `PortfolioItem` - fields: `title`, `slug` (unique), `description`, `coverImage`, `media`, `tags`, `status` (`draft|published`), `owner` (User ref).

- `Inquiry` - fields: `name`, `email`, `message`, `budget`, `timeline`, `serviceType`, `tags`, `attachments`, `status` (`new|reviewed|rejected|converted`), `linkedClient`, `linkedProject`.

- `Project` - fields: `title`, `description`, `scope`, `price`, `status` (`draft|proposed|in_progress|revision|approved|completed|rejected`), `client`, `creator`, `inquiry`, `milestones`.
  - `milestones` items: `title`, `notes`, `files`, `status` (`pending|submitted|approved`), `submittedAt`.

- `Feedback` - fields: `project`, `milestoneIndex`, `from`, `rating` (1-5), `comment`, `isPublicTestimonial`.

- `Notification` - fields: `user`, `type`, `data`, `read`.

## Validation
- `express-validator` used in routes to validate inputs. Bad requests are returned with `422` and `errors` object.

## Error Handling
- `404` for not found (routes or models), `401` for unauthorized, `403` for forbidden. Global error handler returns `500` on unexpected exceptions.

## Notes for Frontend
- Use `credentials: 'include'` for requests to persist cookie-based session tokens.
- Where helpful, pass `Authorization: Bearer <token>` when using token-transport instead of cookies.
- `FRONTEND_ORIGIN` should be set in the backend `.env` to restrict CORS as needed.
- For file uploads (files in milestones or media items) this project stores file paths in arrays, the backend currently expects URLs/strings in body.

## Example Requests
- Signup:
```http
POST /api/auth/signup
Content-Type: application/json

{ "name": "Jane", "email": "jane@example.com", "password": "password123", "role": "creator" }
```

- Login:
```http
POST /api/auth/login
Content-Type: application/json

{ "email": "jane@example.com", "password": "password123" }
```

- Create a Portfolio Item (Creator):
```http
POST /api/creator/portfolio
Cookie: token=<token>
Content-Type: application/json

{ "title": "Brand Refresh", "slug": "brand-refresh", "description": "...", "status": "published" }
```


## Extensibility & TODOs
- Email notifications and notification hooks are referenced but not implemented for inquiries and notifications.
- File upload handling and storage is left as simple URL/string fields; consider adding a file upload service.
- Role creation and invite flows can be improved (creator model exists but `User` model is used primarily).

---
If you'd like, I can also generate a Postman collection or OpenAPI schema for these endpoints next.