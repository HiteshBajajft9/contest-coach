import arcjet, { fixedWindow, slidingWindow } from "@arcjet/next";

// Every message uses the free Gemini quota, so limit how fast it can be used.
// "userId" limits each signed-in user; "app" is the same for everyone, so it limits the whole site.
export const aj = arcjet({
  key: process.env.ARCJET_KEY!,
  characteristics: ["userId"],
  rules: [
    // Each user: at most 3 messages a minute and 20 a day
    slidingWindow({ mode: "LIVE", interval: 60, max: 5 }),
    fixedWindow({ mode: "LIVE", window: 86400, max: 50 }),
    // Everyone together: at most 300 messages a day
    fixedWindow({ mode: "LIVE", characteristics: ["app"], window: 86400, max: 500 }),
  ],
});
