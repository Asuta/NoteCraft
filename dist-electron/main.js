import { app as o, BrowserWindow as l, ipcMain as i } from "electron";
import s from "node:path";
import { fileURLToPath as u } from "node:url";
const p = u(import.meta.url), f = s.dirname(p);
process.env.DIST = s.join(f, "../dist");
process.env.VITE_PUBLIC = o.isPackaged ? process.env.DIST : s.join(process.env.DIST, "../public");
let t = null;
const a = process.env.VITE_DEV_SERVER_URL;
function d() {
  t = new l({
    icon: s.join(process.env.VITE_PUBLIC || "", "vite.svg"),
    webPreferences: {
      preload: s.join(f, "preload.js"),
      nodeIntegration: !0,
      contextIsolation: !1
    }
  }), t.webContents.on("did-finish-load", () => {
    t?.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), a ? t.loadURL(a) : t.loadFile(s.join(process.env.DIST || "", "index.html"));
}
o.on("window-all-closed", () => {
  process.platform !== "darwin" && o.quit();
});
o.on("activate", () => {
  l.getAllWindows().length === 0 && d();
});
o.whenReady().then(d);
i.handle("read-file", async (c, r) => {
  try {
    return { success: !0, content: (await import("fs")).readFileSync(r, "utf-8") };
  } catch (e) {
    return { success: !1, error: e instanceof Error ? e.message : String(e) };
  }
});
i.handle("write-file", async (c, r, e) => {
  try {
    return (await import("fs")).writeFileSync(r, e, "utf-8"), { success: !0 };
  } catch (n) {
    return { success: !1, error: n instanceof Error ? n.message : String(n) };
  }
});
i.handle("delete-file", async (c, r) => {
  try {
    return (await import("fs")).unlinkSync(r), { success: !0 };
  } catch (e) {
    return { success: !1, error: e instanceof Error ? e.message : String(e) };
  }
});
i.handle("read-directory", async (c, r) => {
  try {
    return { success: !0, files: (await import("fs")).readdirSync(r) };
  } catch (e) {
    return { success: !1, error: e instanceof Error ? e.message : String(e) };
  }
});
