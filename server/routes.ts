import "dotenv/config";
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { z } from "zod";
import { Resend } from "resend";

const insertAnalyticsEventSchema = z.object({
  type: z.enum([
    "page_view",
    "section_view",
    "button_click",
    "resume_download",
    "project_view",
    "link_click",
  ]),
  label: z.string().trim().min(1).max(200),
  metadata: z.record(z.string()).optional(),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express,
): Promise<Server> {
  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok", service: "aditya-portfolio-api" });
  });

  // Contact form: the API key is read at request time so the server can
  // still start locally when email delivery has not been configured yet.
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactMessageSchema.extend({
        email: z.string().trim().email(),
      }).parse(req.body);
      const apiKey = process.env.RESEND_API_KEY;
      const recipient = process.env.CONTACT_TO_EMAIL || "adityaaneraye111@gmail.com";
      const sender = process.env.RESEND_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

      if (!apiKey) {
        return res.status(503).json({
          error: "Contact email is not configured yet. Please try again later.",
        });
      }

      const resend = new Resend(apiKey);
      const { data, error } = await resend.emails.send({
        from: sender,
        to: [recipient],
        replyTo: validatedData.email,
        subject: `Portfolio contact: ${validatedData.subject}`,
        text: [
          `Name: ${validatedData.name}`,
          `Email: ${validatedData.email}`,
          "",
          "Message:",
          validatedData.message,
        ].join("\n"),
      });

      if (error) {
        console.error("Resend email error:", error);
        return res.status(502).json({ error: "Unable to send your message right now." });
      }

      // Store only after successful delivery. Storage is currently in-memory;
      // messages will not persist after a server restart until a database is added.
      const message = await storage.createContactMessage(validatedData);
      return res.status(201).json({
        success: true,
        message: "Message sent successfully.",
        id: message.id,
        emailId: data?.id,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Please check the form fields.", details: error.issues });
      }
      console.error("Contact form error:", error);
      return res.status(500).json({ error: "Something went wrong. Please try again later." });
    }
  });

  app.post("/api/analytics/track", async (req, res) => {
    try {
      const validatedData = insertAnalyticsEventSchema.parse(req.body);
      const event = await storage.trackEvent({
        ...validatedData,
        userAgent: req.get("user-agent") || undefined,
        referrer: req.get("referer") || undefined,
      });
      return res.status(201).json({ success: true, id: event.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: "Validation error", details: error.issues });
      }
      console.error("Analytics tracking error:", error);
      return res.status(500).json({ error: "Unable to record analytics event." });
    }
  });

  app.get("/api/analytics/summary", async (_req, res) => {
    try {
      return res.json(await storage.getAnalyticsSummary());
    } catch (error) {
      console.error("Analytics summary error:", error);
      return res.status(500).json({ error: "Unable to load analytics summary." });
    }
  });

  return httpServer;
}
