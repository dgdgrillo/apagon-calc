const { app, BrowserWindow, Menu } = require("electron");
const path = require("path");

function crear() {
  const win = new BrowserWindow({
    width: 1060, height: 800, minWidth: 380, minHeight: 500,
    backgroundColor: "#0d131d",
    title: "Apagón Calc"
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, "..", "www", "index.html"));
}

app.whenReady().then(() => {
  crear();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) crear(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
