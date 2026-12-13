import { createHttpServer } from "./server.js";

const host = "127.0.0.1";
const rawPort = process.env.PORT ?? "3000";
const port = Number(rawPort);

if (!/^\d+$/.test(rawPort) || !Number.isSafeInteger(port) || port < 0 || port > 65_535) {
  console.error("PORT must be an integer from 0 to 65535");
  process.exitCode = 1;
} else {
  const server = createHttpServer();
  server.once("error", (error: NodeJS.ErrnoException) => {
    console.error(`Unable to start API server: ${error.message}`);
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    const address = server.address();
    if (address && typeof address !== "string") {
      console.log(`Orders API listening at http://${host}:${address.port}`);
    }
  });
}
