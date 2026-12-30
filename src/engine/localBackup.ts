export const HEXBOARD_BACKUP_KEYS = [
  'hexboard_saved_comps_v2',
  'hexboard_match_history_v1',
  'hexboard_riot_prefs_v1',
  'hexboard_pinned_deck_v1',
  'hexboard_lang_v1',
  'hexboard_theme',
] as const;

export type HexboardBackupKey = (typeof HEXBOARD_BACKUP_KEYS)[number];

export interface HexboardBackupPayload {
  version: 1;
  exportedAt: string;
  data: Record<string, string | null>;
}

export function exportLocalBackup(storage: Storage = window.localStorage): string {
  const data: Record<string, string | null> = {};
  for (const key of HEXBOARD_BACKUP_KEYS) {
    data[key] = storage.getItem(key);
  }
  const payload: HexboardBackupPayload = {
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
  return JSON.stringify(payload, null, 2);
}

export function importLocalBackup(
  rawJson: string,
  storage: Storage = window.localStorage
): { ok: true; restoredKeys: number } | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'Invalid JSON file' };
  }

  if (
    !parsed ||
    typeof parsed !== 'object' ||
    (parsed as Partial<HexboardBackupPayload>).version !== 1 ||
    !(parsed as Partial<HexboardBackupPayload>).data ||
    typeof (parsed as Partial<HexboardBackupPayload>).data !== 'object' ||
    Array.isArray((parsed as Partial<HexboardBackupPayload>).data)
  ) {
    return { ok: false, error: 'Unsupported backup format (expected version 1)' };
  }

  const incoming = (parsed as HexboardBackupPayload).data;
  let restoredKeys = 0;
  for (const key of HEXBOARD_BACKUP_KEYS) {
    const val = incoming[key];
    if (typeof val === 'string') {
      storage.setItem(key, val);
      restoredKeys += 1;
    } else if (val === null) {
      storage.removeItem(key);
    }
  }

  return { ok: true, restoredKeys };
}
