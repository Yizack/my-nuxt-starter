import { defineEventHandler } from "nuxt/server";

export default defineEventHandler(async (event) => {
  console.info("RequestEvent", event);
  return { message: "Hello World!" };
});
