import { PartnerSharePayload, RosterConfig, EarningsConfig } from '../models/roster';

export function encodeShareCode(
  rosterConfig: RosterConfig,
  earningsConfig?: EarningsConfig | null
): string {
  const payload: PartnerSharePayload = {
    rosterConfig,
    earningsConfig: earningsConfig ?? null,
  };

  const json = JSON.stringify(payload);
  const base64 = Buffer.from(json, 'utf-8').toString('base64');

  // You can add a prefix to recognise your codes
  return `FIFO1-${base64}`;
}

export function decodeShareCode(code: string): PartnerSharePayload | null {
  try {
    const cleaned = code.trim();

    if (!cleaned.startsWith('FIFO1-')) return null;
    const base64 = cleaned.replace('FIFO1-', '');

    const json = Buffer.from(base64, 'base64').toString('utf-8');
    const payload = JSON.parse(json) as PartnerSharePayload;

    if (!payload.rosterConfig) return null;

    return payload;
  } catch (e) {
    return null;
  }
}
