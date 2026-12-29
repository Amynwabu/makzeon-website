import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";
import { setupWebSocket } from "../websocket";
import { handleStripeWebhook } from "../webhooks/stripe";
import { handlePaystackWebhook } from "../webhooks/paystack";
import { rateLimitMiddleware } from "./rateLimit";
import { handleBrevoWebhook } from "../webhooks/brevo";
import { registerSupabaseAuthRoutes } from "./supabaseAuth";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);
  setupWebSocket(server);
  app.post("/api/webhooks/stripe", express.raw({ type: "application/json" }), handleStripeWebhook);
  app.post("/api/webhooks/paystack", express.raw({ type: "application/json" }), handlePaystackWebhook);
  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.post("/api/webhooks/brevo", rateLimitMiddleware("webhook"), handleBrevoWebhook);
  app.use(express.urlencoded({ limit: "50mb", extended: true }));
  // OAuth callback under /api/oauth/callback
  registerOAuthRoutes(app);
  registerSupabaseAuthRoutes(app);
  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );
  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    // Locally, serve the /api/pay/* Netlify functions too, so the booking page works with `pnpm dev`.
    const payFunctions: Record<string, string> = {
      stripe: "masterclass-stripe-checkout",
      paystack: "masterclass-paystack-checkout",
      paypal: "masterclass-paypal-checkout",
      transfer: "masterclass-bank-transfer",
      options: "masterclass-payment-options",
      issue: "masterclass-payment-issue",
      verify: "masterclass-payment-verify",
    };
    app.all("/api/pay/:name", async (req, res) => {
      const file = payFunctions[req.params.name];
      if (!file) return res.status(404).json({ message: "Not found" });
      const { handler } = await import(`../../netlify/functions/${file}.ts`);
      const result = await handler({
        httpMethod: req.method,
        body: req.method === "GET" ? null : JSON.stringify(req.body ?? {}),
        headers: req.headers as Record<string, string>,
        queryStringParameters: req.query as Record<string, string>,
      });
      res.status(result.statusCode).set(result.headers ?? {}).send(result.body);
    });
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);

  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
