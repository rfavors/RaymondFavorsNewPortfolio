import type { Express } from "express";
import { createServer, type Server } from "http";

export async function registerRoutes(app: Express): Promise<Server> {
  // Simple endpoint for contact form submissions (optional)
  app.post("/api/contact", async (req, res) => {
    try {
      // Just log the contact inquiry for now since we're using Calendly
      console.log("Contact inquiry:", req.body);
      res.json({ success: true, message: "Thank you for your inquiry!" });
    } catch (error) {
      console.error("Contact error:", error);
      res.status(400).json({ success: false, error: "Failed to process inquiry" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
