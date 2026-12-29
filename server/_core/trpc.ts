import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from '@shared/const';
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";
import { clientIp, hit, RATE_LIMITS, TOO_MANY } from "./rateLimit";

import { ZodError } from "zod";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
  // Show visitors the first validation message ("Please enter a valid email address")
  // instead of the raw list of validation issues.
  errorFormatter({ shape, error }) {
    if (error.cause instanceof ZodError) {
      const first = error.cause.issues[0]?.message;
      return { ...shape, message: first || shape.message, data: { ...shape.data, zodError: error.cause.flatten() } };
    }
    return shape;
  },
});

export const router = t.router;
export const publicProcedure = t.procedure;

/** Public procedure limited per client IP; use for anything a bot could spam. */
export const rateLimited = (bucket: keyof typeof RATE_LIMITS) =>
    t.middleware(async ({ ctx, next }) => {
      const wait = hit(bucket, clientIp((ctx.req?.headers ?? {}) as Record<string, string>, ctx.req?.ip), RATE_LIMITS[bucket]);
      if (wait) {
        ctx.res?.setHeader?.("Retry-After", String(wait));
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: TOO_MANY });
      }
      return next();
    });

export const limitedProcedure = (bucket: keyof typeof RATE_LIMITS) => t.procedure.use(rateLimited(bucket));

const requireUser = t.middleware(async opts => {
  const { ctx, next } = opts;

  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }

  return next({
    ctx: {
      ...ctx,
      user: ctx.user,
    },
  });
});

export const protectedProcedure = t.procedure.use(requireUser);

export const adminProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;

    if (!ctx.user || ctx.user.role !== 'admin') {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }

    return next({
      ctx: {
        ...ctx,
        user: ctx.user,
      },
    });
  }),
);
