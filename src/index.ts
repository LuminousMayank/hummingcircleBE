import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import * as cors from "cors";

// Initialize Firebase Admin
admin.initializeApp();

// Initialize Firestore
const db = admin.firestore();

// CORS configuration - allow requests from your frontend
const corsHandler = cors({
  origin: true, // Allow all origins during development
  credentials: true,
});

/**
 * Get all sessions
 * GET /api/sessions
 */
export const getSessions = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    try {
      if (req.method !== "GET") {
        res.status(405).json({error: "Method not allowed"});
        return;
      }

      const sessionsSnapshot = await db.collection("sessions").get();
      const sessions = sessionsSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      res.status(200).json({sessions});
    } catch (error) {
      console.error("Error getting sessions:", error);
      res.status(500).json({error: "Failed to fetch sessions"});
    }
  });
});

/**
 * Get a single session by ID
 * GET /api/getSession?id={sessionId}
 */
export const getSession = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    try {
      if (req.method !== "GET") {
        res.status(405).json({error: "Method not allowed"});
        return;
      }

      const sessionId = req.query.id as string;
      if (!sessionId) {
        res.status(400).json({error: "Session ID is required"});
        return;
      }

      const sessionDoc = await db.collection("sessions").doc(sessionId).get();

      if (!sessionDoc.exists) {
        res.status(404).json({error: "Session not found"});
        return;
      }

      res.status(200).json({
        id: sessionDoc.id,
        ...sessionDoc.data(),
      });
    } catch (error) {
      console.error("Error getting session:", error);
      res.status(500).json({error: "Failed to fetch session"});
    }
  });
});

/**
 * Create an invite request
 * POST /api/createInviteRequest
 * Body: { name: string, email: string, phone?: string, message?: string }
 */
export const createInviteRequest = functions.https.onRequest((req, res) => {
  corsHandler(req, res, async () => {
    try {
      if (req.method !== "POST") {
        res.status(405).json({error: "Method not allowed"});
        return;
      }

      const {name, email, phone, message} = req.body;

      // Validate required fields
      if (!name || !email) {
        res.status(400).json({
          error: "Name and email are required",
        });
        return;
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        res.status(400).json({error: "Invalid email format"});
        return;
      }

      // Create the invite request
      const inviteRequest = {
        name,
        email,
        phone: phone || null,
        message: message || null,
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        status: "pending",
      };

      const docRef = await db.collection("inviteRequests").add(inviteRequest);

      res.status(201).json({
        success: true,
        id: docRef.id,
        message: "Invite request created successfully",
      });
    } catch (error) {
      console.error("Error creating invite request:", error);
      res.status(500).json({error: "Failed to create invite request"});
    }
  });
});

/**
 * Health check endpoint
 * GET /api/health
 */
export const health = functions.https.onRequest((req, res) => {
  corsHandler(req, res, () => {
    res.status(200).json({
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });
});
