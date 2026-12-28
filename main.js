const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:430,height:820,autoHideMenuBar:true});w.loadFile('index.html')});
app.on('window-all-closed',()=>app.quit());
