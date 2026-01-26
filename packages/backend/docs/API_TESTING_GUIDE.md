# API Testing Guide

## Testing the Site Generation Endpoint

### Prerequisites

1. Install dependencies:
```bash
cd packages/backend
pnpm install
```

2. Start the server:
```bash
pnpm dev
```

The server will start on `http://localhost:5000`

---

## Using cURL

### Basic Request (without logo)

```bash
curl -X POST http://localhost:5000/api/site/generate \
  -H "Content-Type: application/json" \
  -d '{
    "businessName": "Acme Corporation",
    "tagline": "Innovative solutions for modern businesses",
    "about": "Acme Corporation has been providing cutting-edge technology solutions for over 15 years. We specialize in helping businesses transform digitally and achieve their goals through innovative software and consulting services.",
    "services": [
      "Web Development",
      "Mobile App Development",
      "Cloud Solutions",
      "Digital Marketing"
    ],
    "contactInfo": {
      "email": "hello@acme.com",
      "phone": "+1 (555) 123-4567",
      "address": "123 Tech Street, San Francisco, CA 94105",
      "social": {
        "facebook": "https://facebook.com/acmecorp",
        "twitter": "https://twitter.com/acmecorp",
        "linkedin": "https://linkedin.com/company/acmecorp"
      }
    }
  }'
```

### Request with Logo Upload

```bash
curl -X POST http://localhost:5000/api/site/generate \
  -F "businessName=Acme Corporation" \
  -F "tagline=Innovative solutions for modern businesses" \
  -F "about=Acme Corporation has been providing cutting-edge technology solutions for over 15 years. We specialize in helping businesses transform digitally and achieve their goals through innovative software and consulting services." \
  -F 'services=["Web Development","Mobile App Development","Cloud Solutions","Digital Marketing"]' \
  -F 'contactInfo={"email":"hello@acme.com","phone":"+1 (555) 123-4567","address":"123 Tech Street, San Francisco, CA 94105","social":{"facebook":"https://facebook.com/acmecorp","twitter":"https://twitter.com/acmecorp","linkedin":"https://linkedin.com/company/acmecorp"}}' \
  -F "logo=@/path/to/your/logo.png"
```

**Note:** Replace `/path/to/your/logo.png` with the actual path to your logo file.

---

## Using Postman

### Setup

1. Create a new POST request to: `http://localhost:5000/api/site/generate`

### Without Logo

1. Set request type to `POST`
2. Select **Body** tab
3. Select **raw** and **JSON** format
4. Paste this JSON:

```json
{
  "businessName": "Acme Corporation",
  "tagline": "Innovative solutions for modern businesses",
  "about": "Acme Corporation has been providing cutting-edge technology solutions for over 15 years. We specialize in helping businesses transform digitally and achieve their goals through innovative software and consulting services.",
  "services": [
    "Web Development",
    "Mobile App Development",
    "Cloud Solutions",
    "Digital Marketing"
  ],
  "contactInfo": {
    "email": "hello@acme.com",
    "phone": "+1 (555) 123-4567",
    "address": "123 Tech Street, San Francisco, CA 94105",
    "social": {
      "facebook": "https://facebook.com/acmecorp",
      "twitter": "https://twitter.com/acmecorp",
      "linkedin": "https://linkedin.com/company/acmecorp"
    }
  }
}
```

### With Logo

1. Set request type to `POST`
2. Select **Body** tab
3. Select **form-data**
4. Add these key-value pairs:

| Key | Type | Value |
|-----|------|-------|
| businessName | Text | Acme Corporation |
| tagline | Text | Innovative solutions for modern businesses |
| about | Text | Acme Corporation has been providing cutting-edge technology solutions for over 15 years... |
| services | Text | ["Web Development","Mobile App Development","Cloud Solutions","Digital Marketing"] |
| contactInfo | Text | {"email":"hello@acme.com","phone":"+1 (555) 123-4567","address":"123 Tech Street, San Francisco, CA 94105","social":{"facebook":"https://facebook.com/acmecorp","twitter":"https://twitter.com/acmecorp","linkedin":"https://linkedin.com/company/acmecorp"}} |
| logo | File | [Select your logo file] |

5. Click **Send**

---

## Using HTTPie

### Basic Request

```bash
http POST http://localhost:5000/api/site/generate \
  businessName="Acme Corporation" \
  tagline="Innovative solutions for modern businesses" \
  about="Acme Corporation has been providing cutting-edge technology solutions for over 15 years. We specialize in helping businesses transform digitally and achieve their goals through innovative software and consulting services." \
  services:='["Web Development","Mobile App Development","Cloud Solutions","Digital Marketing"]' \
  contactInfo:='{"email":"hello@acme.com","phone":"+1 (555) 123-4567","address":"123 Tech Street, San Francisco, CA 94105","social":{"facebook":"https://facebook.com/acmecorp","twitter":"https://twitter.com/acmecorp","linkedin":"https://linkedin.com/company/acmecorp"}}'
```

### With File Upload

```bash
http -f POST http://localhost:5000/api/site/generate \
  businessName="Acme Corporation" \
  tagline="Innovative solutions for modern businesses" \
  about="Acme Corporation has been providing cutting-edge technology solutions for over 15 years. We specialize in helping businesses transform digitally and achieve their goals through innovative software and consulting services." \
  services='["Web Development","Mobile App Development","Cloud Solutions","Digital Marketing"]' \
  contactInfo='{"email":"hello@acme.com","phone":"+1 (555) 123-4567"}' \
  logo@/path/to/logo.png
```

---

## Expected Response

### Success Response (201 Created)

```json
{
  "success": true,
  "message": "Site generation started successfully",
  "data": {
    "siteId": "123e4567-e89b-12d3-a456-426614174000",
    "status": "generating",
    "businessName": "Acme Corporation",
    "tagline": "Innovative solutions for modern businesses",
    "about": "Acme Corporation has been providing cutting-edge technology solutions...",
    "services": [
      "Web Development",
      "Mobile App Development",
      "Cloud Solutions",
      "Digital Marketing"
    ],
    "contactInfo": {
      "email": "hello@acme.com",
      "phone": "+1 (555) 123-4567",
      "address": "123 Tech Street, San Francisco, CA 94105",
      "social": {
        "facebook": "https://facebook.com/acmecorp",
        "twitter": "https://twitter.com/acmecorp",
        "linkedin": "https://linkedin.com/company/acmecorp"
      }
    },
    "logo": {
      "filename": "logo-1234567890.png",
      "path": "uploads/logos/logo-1234567890.png",
      "url": "http://localhost:5000/uploads/logos/logo-1234567890.png",
      "size": 102400
    },
    "theme": {
      "primaryColor": "#3B82F6",
      "secondaryColor": "#10B981",
      "accentColor": "#F59E0B"
    },
    "templateId": "modern-business",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## Validation Errors

### Missing Required Fields (400 Bad Request)

```json
{
  "success": false,
  "error": {
    "message": "Business name is required",
    "statusCode": 400,
    "type": "ValidationError"
  }
}
```

### Invalid Email (400 Bad Request)

```json
{
  "success": false,
  "error": {
    "message": "Invalid email address",
    "statusCode": 400,
    "type": "ValidationError"
  }
}
```

### Field Too Short (400 Bad Request)

```json
{
  "success": false,
  "error": {
    "message": "Business name must be between 2 and 100 characters",
    "statusCode": 400,
    "type": "ValidationError"
  }
}
```

### Invalid File Type (400 Bad Request)

```json
{
  "success": false,
  "error": {
    "message": "Only image files (JPEG, PNG, GIF, WebP, SVG) are allowed",
    "statusCode": 400,
    "type": "ValidationError"
  }
}
```

### File Too Large (400 Bad Request)

```json
{
  "success": false,
  "error": {
    "message": "File size exceeds 5MB limit",
    "statusCode": 400,
    "type": "ValidationError"
  }
}
```

---

## Other API Endpoints

### Get Site by ID

```bash
curl http://localhost:5000/api/site/123e4567-e89b-12d3-a456-426614174000
```

### List All Sites

```bash
curl http://localhost:5000/api/site
```

### Delete Site

```bash
curl -X DELETE http://localhost:5000/api/site/123e4567-e89b-12d3-a456-426614174000
```

### Deploy Site

```bash
curl -X POST http://localhost:5000/api/site/123e4567-e89b-12d3-a456-426614174000/deploy
```

---

## Testing Tips

1. **Check Server Logs**: The server logs all requests with detailed information. Check the console for any errors.

2. **File Uploads**: Make sure the file path is correct and the file exists when testing with logo uploads.

3. **JSON Formatting**: When sending JSON in form-data (for multipart requests), make sure the JSON strings are properly formatted.

4. **File Size**: The maximum file size is 5MB. Files larger than this will be rejected.

5. **Allowed Image Types**: Only JPEG, PNG, GIF, WebP, and SVG files are accepted.

6. **Validation**: All fields have specific validation rules. Check the error messages for guidance.

---

## Next Steps

After testing the site generation endpoint:

1. **Database Integration**: Sites are currently only returned in the response. Implement database persistence to store and retrieve sites.

2. **AI Enhancement**: The content enhancement with AI is a placeholder. Integrate OpenAI or Claude API to enhance taglines, about sections, and service descriptions.

3. **Color Extraction**: Implement logo color extraction using libraries like `sharp` or `color-thief`.

4. **Template Selection**: Create a smart template selection algorithm based on business type and services.

5. **Deployment**: Integrate with Netlify, Vercel, or other hosting providers to actually deploy generated sites.

6. **Authentication**: Add JWT authentication to protect routes and associate sites with users.

7. **Cloud Storage**: Move uploaded files to S3, Cloudinary, or another cloud storage service.
