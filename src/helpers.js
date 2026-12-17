export function usr(user, text) {
  process.stdout.write("\x1b[2K\r");
  user = user.substring(0, 20);
  console.log(("[" + user.padStart(20) + "]").green + " " + text);
  if (global.rl && global.config.cli) rl._refreshLine();
};
export function log(text) {
  usr("     = SERVER =     ", text);
};
export function stop() {
  process.stdout.write("\r");
  log("Stopping server...");
  socket.emit("message", {
    date: Date.now(),
    nick: "SYSTEM42",
    color: "#0f0",
    style: "",
    msg: "The server is stopping!"
  });
  socket.close();
  log("Stopped server.");
  process.stdout.write("\x1b[2K\r");
  process.exit(0);
};