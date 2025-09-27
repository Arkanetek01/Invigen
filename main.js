const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const db = require('./db');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });
  win.loadFile('index.html');
}

app.whenReady().then(() => {
  db.init();
  createWindow();
  
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC handlers for CRUD operations
ipcMain.handle('get-items', async () => {
  return await db.getItems();
});

ipcMain.handle('add-item', async (event, item) => {
  return await db.addItem(item);
});

ipcMain.handle('update-item', async (event, item) => {
  return await db.updateItem(item);
});

ipcMain.handle('delete-item', async (event, id) => {
  return await db.deleteItem(id);
});