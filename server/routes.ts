import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema } from "@shared/schema";
import { google } from "googleapis";

export async function registerRoutes(app: Express): Promise<Server> {
  // Booking endpoint
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      
      // Create booking in storage
      const booking = await storage.createBooking(bookingData);
      
      // Create Google Calendar event
      const eventId = await createGoogleCalendarEvent(booking);
      
      // Update booking with Google event ID
      if (eventId) {
        await storage.updateBooking(booking.id, { googleEventId: eventId, status: "confirmed" });
      }
      
      // Send SMS notification
      await sendSMSNotification(booking);
      
      res.json({ success: true, booking: { ...booking, googleEventId: eventId } });
    } catch (error) {
      console.error("Booking error:", error);
      res.status(400).json({ success: false, error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  // Get all bookings endpoint
  app.get("/api/bookings", async (req, res) => {
    try {
      const bookings = await storage.getAllBookings();
      res.json(bookings);
    } catch (error) {
      console.error("Get bookings error:", error);
      res.status(500).json({ success: false, error: error instanceof Error ? error.message : "Unknown error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

async function createGoogleCalendarEvent(booking: any) {
  try {
    // Initialize Google Calendar API
    const auth = new google.auth.GoogleAuth({
      keyFile: process.env.GOOGLE_SERVICE_ACCOUNT_KEY_FILE,
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });
    
    const event = {
      summary: `AI Consultation with ${booking.name}`,
      description: `Consultation booking from ${booking.name} (${booking.email})\n\nCompany: ${booking.company || 'N/A'}\nPhone: ${booking.phone || 'N/A'}\nMessage: ${booking.message || 'N/A'}`,
      start: {
        dateTime: booking.preferredDate.toISOString(),
        timeZone: 'America/New_York',
      },
      end: {
        dateTime: new Date(booking.preferredDate.getTime() + 60 * 60 * 1000).toISOString(), // 1 hour later
        timeZone: 'America/New_York',
      },
      attendees: [
        { email: 'raymond@thegeektrepreneur.com' },
        { email: booking.email },
      ],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 }, // 24 hours before
          { method: 'popup', minutes: 15 }, // 15 minutes before
        ],
      },
    };

    const response = await calendar.events.insert({
      calendarId: 'raymond@thegeektrepreneur.com',
      requestBody: event,
    });

    return response.data.id;
  } catch (error) {
    console.error('Google Calendar error:', error);
    return null;
  }
}

async function sendSMSNotification(booking: any) {
  try {
    // For now, we'll use a mock SMS service since we need to configure Twilio
    // In a real implementation, you would use Twilio or another SMS service
    console.log(`SMS would be sent to 806-548-5361:`);
    console.log(`New consultation booking from ${booking.name}`);
    console.log(`Email: ${booking.email}`);
    console.log(`Phone: ${booking.phone || 'Not provided'}`);
    console.log(`Company: ${booking.company || 'Not provided'}`);
    console.log(`Date: ${booking.preferredDate.toLocaleString()}`);
    console.log(`Message: ${booking.message || 'No message provided'}`);
    
    // TODO: Implement actual SMS sending with Twilio
    // const twilio = require('twilio');
    // const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    // await client.messages.create({
    //   body: `New consultation booking from ${booking.name} on ${booking.preferredDate.toLocaleString()}. Email: ${booking.email}`,
    //   from: process.env.TWILIO_PHONE_NUMBER,
    //   to: '806-548-5361'
    // });
    
    return true;
  } catch (error) {
    console.error('SMS error:', error);
    return false;
  }
}
