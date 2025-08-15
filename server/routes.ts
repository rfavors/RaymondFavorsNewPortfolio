import dotenv from "dotenv";
dotenv.config();

import type { Express } from "express";
import { createServer, type Server } from "http";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-06-30.basil",
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Stripe payment route for consultation payments
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { amount, service } = req.body;
      
      if (!amount || amount < 1) {
        return res.status(400).json({ error: "Invalid amount" });
      }
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
        metadata: {
          service: service || "consultation",
        },
        description: `AI Deep Dive Consultation - $${amount}`,
      });
      
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      console.error("Payment intent error:", error);
      res
        .status(500)
        .json({ message: "Error creating payment intent: " + error.message });
    }
  });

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
