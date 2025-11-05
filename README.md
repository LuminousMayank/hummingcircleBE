# The Humming Circle - Backend

Firebase Functions backend for The Humming Circle application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Firebase CLI globally (if not already installed):
```bash
npm install -g firebase-tools
```

3. Login to Firebase:
```bash
firebase login
```

4. Select your Firebase project:
```bash
firebase use studio-8750274747-2a489
```

## Development

Run the Firebase emulator locally:
```bash
npm run serve
```

The functions will be available at:
- http://localhost:5001/studio-8750274747-2a489/us-central1/getSessions
- http://localhost:5001/studio-8750274747-2a489/us-central1/getSession
- http://localhost:5001/studio-8750274747-2a489/us-central1/createInviteRequest
- http://localhost:5001/studio-8750274747-2a489/us-central1/health

## API Endpoints

### GET /getSessions
Get all sessions from Firestore.

**Response:**
```json
{
  "sessions": [
    {
      "id": "session-id",
      "title": "Session Title",
      "description": "Session Description",
      ...
    }
  ]
}
```

### GET /getSession?id={sessionId}
Get a single session by ID.

**Query Parameters:**
- `id` (required): Session ID

**Response:**
```json
{
  "id": "session-id",
  "title": "Session Title",
  "description": "Session Description",
  ...
}
```

### POST /createInviteRequest
Create a new invite request.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "message": "I would like to join"
}
```

**Response:**
```json
{
  "success": true,
  "id": "request-id",
  "message": "Invite request created successfully"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-01-15T12:00:00.000Z"
}
```

## Deployment

Deploy to Firebase:
```bash
npm run deploy
```

## Project Structure

```
src/
  index.ts          # Main functions file with all API endpoints
lib/                # Compiled JavaScript (generated)
node_modules/       # Dependencies
firebase.json       # Firebase configuration
.firebaserc         # Firebase project configuration
package.json        # NPM dependencies and scripts
tsconfig.json       # TypeScript configuration
```

## Security

The backend implements the same security rules as defined in `firestore.rules`:
- Sessions: Public read access
- Invite Requests: Public write access (create only)

CORS is enabled to allow requests from the frontend application.
