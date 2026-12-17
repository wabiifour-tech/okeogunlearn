import "server-only";
import { prisma } from "./db";
import { SETTING_DEFAULTS, type SettingKey } from "./settings-defaults";

export { SETTING_DEFAULTS };
export type { SettingKey };

export async function getSettings(): Promise<Record<SettingKey, string>> {
  const rows = await prisma.setting.findMany();
  const out = { ...SETTING_DEFAULTS } as Record<SettingKey, string>;
  for (const row of rows) {
    if (row.key in out) out[row.key as SettingKey] = row.value;
  }
  return out;
}

export async function getSetting(key: SettingKey): Promise<string> {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? SETTING_DEFAULTS[key];
}

export async function setSetting(key: SettingKey | string, value: string, actorId?: string): Promise<void> {
  await prisma.setting.upsert({
    where: { key },
    create: { key, value, updatedById: actorId },
    update: { value, updatedById: actorId },
  });
}

export function naira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}
