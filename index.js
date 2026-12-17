import fs from "fs/promises";
import ini from "ini";
import colors from "colors";
import * as helpers from "./src/helpers.js";

const config = global.config = ini.parse(await fs.readFile(import.meta.dirname + "/config.ini", "utf-8"));
const port = global.port = config.tbpp.port;

const version = "v1.0.0";

const usr = helpers.usr,
      log = helpers.log,
      stop = helpers.stop;
global.usr = usr;
global.log = log;
global.stop = stop;

log(`Starting tbpp ${version}...`);
import server from "./http.js";
import { createSocket } from "./socket.js";

await createSocket(server);

process.on("SIGINT", () => {
  stop();
});

if (config.webclient.enabled) {
  var webport = config.webclient.port == "same" || !config.webclient.enabled ? config.tbpp.port : config.webclient.port;

  server.listen(webport, () => {
    log(`Listening on port ${port} (${config.webclient.usehttps ? "https" : "http"}://localhost:${webport}/)`);
  });
} else {
  log(`Listening on port ${port} (webclient is disabled)`);
}
