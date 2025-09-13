import { contextBridge as o, ipcRenderer as i } from "electron";
o.exposeInMainWorld("electronAPI", {
  readFile: (e) => i.invoke("read-file", e),
  writeFile: (e, r) => i.invoke("write-file", e, r),
  deleteFile: (e) => i.invoke("delete-file", e),
  readDirectory: (e) => i.invoke("read-directory", e)
});
