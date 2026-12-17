import "server-only";
import { prisma } from "./db";

export async function audit(params: {
  actorId?: string | null;
  actorEmail: string;
  action: string;
  entity: string;
  entityId?: string | null;
  details?: string | null;
}): Promise<void> {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: params.actorId ?? null,
        actorEmail: params.actorEmail,
        action: params.action,
        entity: params.entity,
        entityId: params.entityId ?? null,
        details: params.details ?? null,
      },
    });
  } catch {
    // audit failures must never break the primary operation
    console.error("audit log write failed", params.action);
  }
}
