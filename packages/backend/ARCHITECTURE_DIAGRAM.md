/**
 * Express Server Architecture
 * Visual overview of middleware flow and request handling
 */

# Express Server Architecture

## Middleware Processing Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         Incoming Request                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  1. helmet() - Security Headers                                 │
│     ├─ Content-Security-Policy                                  │
│     ├─ X-Frame-Options                                          │
│     └─ X-XSS-Protection                                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  2. cors() - Cross-Origin Resource Sharing                      │
│     ├─ Allow origin validation                                  │
│     ├─ Credentials handling                                     │
│     └─ CORS headers addition                                    │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  3. express.json() - JSON Body Parser                           │
│     └─ Parse application/json (10MB limit)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  4. express.urlencoded() - Form Data Parser                     │
│     └─ Parse application/x-www-form-urlencoded                  │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  5. loggingMiddleware - Request Tracking                        │
│     ├─ Generate unique request ID                               │
│     ├─ Record start time                                        │
│     ├─ Log: → METHOD /endpoint                                  │
│     └─ Capture response for logging                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│  6. requestIdHeaderMiddleware - Add X-Request-ID                │
│     └─ Expose request ID in response headers                    │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
                    ▼                 ▼
        ┌──────────────────┐  ┌──────────────────┐
        │  Health Routes   │  │  API Routes      │
        │  /health         │  │  /api/*          │
        │  /health/live    │  │  (Modular)       │
        │  /health/ready   │  │  /api/auth       │
        │  /health/info    │  │  /api/sites      │
        └────────┬─────────┘  │  /api/pages      │
                 │            │  /api/ai         │
                 │            │  /api/uploads    │
                 │            │  /api/deployments│
                 │            └────────┬─────────┘
                 └────────────┬────────┘
                              │
                    ┌─────────┴──────────┐
                    │                    │
                    ▼                    ▼
            ┌─────────────────┐  ┌─────────────────┐
            │  Successful     │  │  Error/4xx/5xx  │
            │  Response       │  │  Response       │
            └────────┬────────┘  └────────┬────────┘
                     │                    │
                     └────────┬───────────┘
                              │
                              ▼
                    ┌─────────────────────────┐
                    │  (404 Handler if no    │
                    │  route matched)        │
                    │  → errorMiddleware     │
                    └────────┬────────────────┘
                             │
                             ▼
                    ┌─────────────────────────┐
                    │  Error Handler          │
                    │  ├─ Operational errors  │
                    │  │  (4xx - send as-is)  │
                    │  └─ Programming errors  │
                    │     (5xx - hide details)│
                    └────────┬────────────────┘
                             │
                             ▼
                    ┌─────────────────────────┐
                    │  Response Sent          │
                    │  ├─ Headers             │
                    │  ├─ X-Request-ID        │
                    │  ├─ Body (JSON)         │
                    │  └─ Logging:            │
                    │     ✓/✗ METHOD endpoint │
                    │     statusCode (Xms)    │
                    └────────┬────────────────┘
                             │
                             ▼
                    ┌─────────────────────────┐
                    │    Connection Close     │
                    │    Graceful Shutdown?   │
                    │    → process.exit(0)    │
                    └─────────────────────────┘
```

## Request/Response Cycle Example

### Request: `GET /api/users/123`

```json
{
  "method": "GET",
  "path": "/api/users/123",
  "headers": {
    "authorization": "Bearer eyJhbGc...",
    "content-type": "application/json"
  }
}
```

### Request ID Generated: `550e8400-e29b-41d4-a716-446655440000`

### Logging Output:

```
[2026-01-26T10:30:45.123Z] INFO: → GET /api/users/123 | {"requestId":"550e8400-e29b-41d4-a716-446655440000"}
```

### Response (Success):

```json
{
  "success": true,
  "data": {
    "id": "123",
    "email": "user@example.com",
    "name": "John Doe"
  },
  "timestamp": "2026-01-26T10:30:45.456Z"
}
```

### Logging Output:

```
[2026-01-26T10:30:45.457Z] INFO: ✓ GET /api/users/123 200 (334ms) | {"requestId":"550e8400-e29b-41d4-a716-446655440000","statusCode":200,"duration":334}
```

### Response Headers:

```
HTTP/1.1 200 OK
X-Request-ID: 550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json
Content-Length: 128
Access-Control-Allow-Origin: http://localhost:3000
```

---

## Error Response Example

### Request: `GET /api/users/invalid-uuid`

### Logging Output:

```
[2026-01-26T10:30:45.123Z] INFO: → GET /api/users/invalid-uuid | {"requestId":"550e8400-e29b-41d4-a716-446655440001"}
[2026-01-26T10:30:45.124Z] ERROR: ValidationError: Invalid UUID format
[Stack trace here...]
 | {"requestId":"550e8400-e29b-41d4-a716-446655440001","method":"GET","endpoint":"/api/users/invalid-uuid"}
```

### Response (Error):

```json
{
  "success": false,
  "error": {
    "code": "BAD_REQUEST",
    "message": "Invalid UUID format"
  },
  "requestId": "550e8400-e29b-41d4-a716-446655440001",
  "timestamp": "2026-01-26T10:30:45.457Z"
}
```

### Logging Output:

```
[2026-01-26T10:30:45.457Z] INFO: ✗ GET /api/users/invalid-uuid 400 (334ms) | {"requestId":"550e8400-e29b-41d4-a716-446655440001","statusCode":400,"duration":334}
```

---

## Service Architecture

```
┌─────────────────────────────────────────────────┐
│                HTTP Request                     │
└────────────────┬────────────────────────────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Route Handler      │
        │ (receives req/res)  │
        └────────┬───────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Middleware Chain   │
        │ ├─ Auth            │
        │ ├─ Validation      │
        │ └─ ...             │
        └────────┬───────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Controller         │
        │ (business logic)    │
        └────────┬───────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Service            │
        │ (data operations)   │
        └────────┬───────────┘
                 │
                 ▼
        ┌────────────────────┐
        │ Database/External  │
        │ API Call           │
        └─────────────────────┘
```

## Error Flow

```
Error Thrown
     │
     ▼
┌─────────────────────┐
│ asyncHandler()      │
│ (catches promise)   │
└────────┬────────────┘
         │
         ▼
┌──────────────────────────┐
│ errorMiddleware          │
│ ├─ Is operational?       │
│ │  ├─ Yes: Send 4xx      │
│ │  └─ No: Send 500       │
│ ├─ Log error details     │
│ └─ Format response       │
└────────┬─────────────────┘
         │
         ▼
    Response Sent
    + Logging
```

## Configuration Hierarchy

```
.env (Environment Variables)
   │
   ▼
src/config/index.ts (Configuration Object)
   ├─ Environment-specific values
   ├─ Feature flags
   ├─ API keys
   ├─ Database URLs
   └─ Service endpoints
   │
   ├─ Middleware configurations
   │  ├─ CORS origins
   │  ├─ Helmet options
   │  ├─ Logger level
   │  └─ Rate limit settings
   │
   └─ Service configurations
      ├─ JWT secrets
      ├─ AI API keys
      ├─ Upload limits
      └─ Deployment tokens
```

## Dependency Injection Pattern

```
Express App
├─ config (injected)
├─ middleware
│  ├─ loggingMiddleware (uses logger)
│  └─ errorMiddleware (uses logger, error utils)
├─ routes
│  └─ Controllers (injected with services)
└─ services
   ├─ Database (injected with config)
   ├─ AI Service (injected with config)
   └─ File Upload (injected with config)
```

---

This architecture is **scalable**, **maintainable**, and **production-ready**.
