import {
  randomBytes,
  createHash,
  createCipheriv,
  createDecipheriv,
} from "node:crypto";
export const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export function privateLinks(secret: string) {
  const key = Buffer.from(secret, "hex");
  const encrypt = (token: string) => {
    const iv = randomBytes(12),
      c = createCipheriv("aes-256-gcm", key, iv);
    return Buffer.concat([
      iv,
      c.update(token),
      c.final(),
      c.getAuthTag(),
    ]).toString("base64");
  };
  const decrypt = (value: string) => {
    const b = Buffer.from(value, "base64"),
      c = createDecipheriv("aes-256-gcm", key, b.subarray(0, 12));
    c.setAuthTag(b.subarray(-16));
    return Buffer.concat([c.update(b.subarray(12, -16)), c.final()]).toString();
  };
  return { encrypt, decrypt };
}
