import { subtle } from "node:crypto";
import { digest } from "ohash";
import { useRuntimeConfig } from "nuxt/server";

export * as z from "zod";

export const hash = (message: string, salt: string) => {
  return digest(message + salt);
};

const HMAC_SHA256 = { name: "HMAC", hash: "SHA-256" };
const encoder = new TextEncoder();

export const toBase64URL = (data: string | ArrayBuffer) => {
  return Buffer.from(data as string | Uint8Array).toString("base64url");
};

export const generateToken = async (fields: (string | number | boolean)[]) => {
  const config = useRuntimeConfig();
  const signature = await subtle.importKey("raw", encoder.encode(config.secure.secret), HMAC_SHA256, false, ["sign"]);
  const hmac = await subtle.sign(HMAC_SHA256.name, signature, encoder.encode(fields.join()));
  return toBase64URL(hmac);
};
