const builtInGames = [
  {id:"platformer", name:"PHLN Platformer", icon:"🚀", url:"games/phln-platformer.html"},
  {id:"snake", name:"Snake Xenzia", icon:"🐍", url:"games/snake.html"},
  {id:"tetris", name:"Tetris", icon:"🧱", url:"games/tetris.html"},
  {id:"nitro", name:"Nitro Racing", icon:"💨", url:"games/nitro-racing.html"},
  {id:"racing", name:"Racing Attack", icon:"🏎️", url:"games/racing-attack.html"},
  {id:"skygift", name:"Sky Gift", icon:"🎁", url:"games/sky-gift.html"},
  {id:"danger", name:"Danger Dash", icon:"⚡", url:"games/danger-dash.html"},
  {id:"airstrike", name:"Air Strike", icon:"✈️", url:"games/airstrike.html"},
  {id:"ninja", name:"Ninja Up", icon:"🥷", url:"games/ninja-up.html"},
  {id:"flappy", name:"Flappy Bird", icon:"🐦", url:"games/flappy.html"}
];
const systemApps = [
  {name:"PHLMG Store", icon:"📦", action:"openPHLMG()", x:20, y:20},
  {name:"Browser", icon:"🌐", action:"openBrowser()", x:20, y:120},
  {name:"Kalkulator", icon:"🧮", action:"openCalculator()", x:20, y:220},
  {name:"Notepad", icon:"📝", action:"openNotepad()", x:20, y:320},
  {name:"Galeri", icon:"🖼️", action:"openGallery()", x:20, y:420},
  {name:"File Manager", icon:"📁", action:"openFileManager()", x:20, y:520},
  {name:"Pengaturan", icon:"⚙️", action:"openSettings()", x:20, y:620}
];
let installedGames = JSON.parse(localStorage.getItem('phln_installed') || '[]'); if(installedGames.length==0){ installedGames = [...builtInGames]; localStorage.setItem('phln_installed', JSON.stringify(installedGames)); }
let uploadedGames = JSON.parse(localStorage.getItem('phlm_uploads') || '[]');
let notes = localStorage.getItem('phln_note') || '';
let gallery = JSON.parse(localStorage.getItem('phln_gallery') || '[]');
let wifiOn = false, theme = 'dark', openWindows = []; let cursor = {x:100,y:100};
document.addEventListener('mousemove', e=>{cursor.x=e.clientX;cursor.y=e.clientY;document.getElementById('cursor').style.left=e.clientX+'px';document.getElementById('cursor').style.top=e.clientY+'px';});
document.addEventListener('mousedown', e=>{let el=document.elementFromPoint(cursor.x,cursor.y);if(el&&el.onmousedown)el.onmousedown();});
document.addEventListener('contextmenu', e=>{e.preventDefault();document.getElementById('contextMenu').style.display='block';document.getElementById('contextMenu').style.left=e.clientX+'px';document.getElementById('contextMenu').style.top=e.clientY+'px';});
document.addEventListener('click', ()=>document.getElementById('contextMenu').style.display='none');
window.onload = ()=>{ renderDesktop(); loadPHLMG(); loadGallery(); document.getElementById('notepadText').value=notes; updateClock(); setInterval(updateClock,1000); makeWindowsDraggable(); }

// NOTEPAD
function openNotepad(){document.getElementById('notepadWindow').classList.add('active');addToTaskbar('Notepad','notepadWindow');}
function closeNotepad(){document.getElementById('notepadWindow').classList.remove('active');}
function saveNote(){ localStorage.setItem('phln_note', document.getElementById('notepadText').value); alert('✅ Catatan Tersimpan!'); }

// GALERI
function openGallery(){document.getElementById('galleryWindow').classList.add('active');addToTaskbar('Galeri','galleryWindow');}
function closeGallery(){document.getElementById('galleryWindow').classList.remove('active');}
function addImage(e){ let file=e.target.files[0]; let reader=new FileReader(); reader.onload=ev=>{ gallery.push(ev.target.result); localStorage.setItem('phln_gallery', JSON.stringify(gallery)); loadGallery(); }; reader.readAsDataURL(file); }
function loadGallery(){ document.getElementById('galleryGrid').innerHTML=gallery.map(img=>`<img src="${img}">`).join(''); }

// KALKULATOR
function openCalculator(){document.getElementById('calcWindow').classList.add('active');addToTaskbar('Kalkulator','calcWindow');}
function closeCalculator(){document.getElementById('calcWindow').classList.remove('active');}
let calcExpression = '';
function calcInput(val){ if(val=='C'){calcExpression='';} else{calcExpression+=val;} document.getElementById('calcDisplay').innerText=calcExpression||'0'; }
function calcResult(){ try{ let exp = calcExpression.replace(/sqrt\(/g,'Math.sqrt(').replace(/sin\(/g,'Math.sin(Math.PI/180*').replace(/cos\(/g,'Math.cos(Math.PI/180*').replace(/\^/g,'**').replace(/%/g,'/100'); let result = eval(exp); document.getElementById('calcDisplay').innerText=result; calcExpression=result.toString(); }catch{ document.getElementById('calcDisplay').innerText='Error'; calcExpression=''; } }

// BROWSER
function openBrowser(){document.getElementById('browserWindow').classList.add('active');addToTaskbar('Browser','browserWindow');}
function closeBrowser(){document.getElementById('browserWindow').classList.remove('active');}
function loadUrl(){ let url=document.getElementById('browserUrl').value; if(!url.startsWith('http')) url='https://'+url; document.getElementById('browserFrame').src=url; }

// PHLMG + GAME
function openPHLMG(){document.getElementById('phlmgWindow').classList.add('active');addToTaskbar('PHLMG','phlmgWindow');}
function closePHLMG(){document.getElementById('phlmgWindow').classList.remove('active');}
function uploadGame(e){ let file=e.target.files[0]; let reader=new FileReader(); reader.onload=function(ev){ let game={id:'upload_'+Date.now(),name:file.name.replace('.html',''),icon:"📦",url:ev.target.result}; uploadedGames.push(game); installedGames.push(game); localStorage.setItem('phlm_uploads',JSON.stringify(uploadedGames)); localStorage.setItem('phln_installed',JSON.stringify(installedGames)); alert('✅ '+game.name+' Terinstall!'); renderDesktop(); loadPHLMG(); }; reader.readAsDataURL(file); }
function loadPHLMG(){ let grid=document.getElementById('phlmgGrid'); grid.innerHTML=''; [...builtInGames,...uploadedGames].forEach(game=>{ grid.innerHTML += `<div class="store-item"><div style="font-size:40px">${game.icon}</div><h4>${game.name}</h4><button onmousedown="playGame('${game.id}')">MAIN</button></div>`; }); }
function createGame(){ let name=prompt("Nama Game:"); let code=prompt("Paste Kode HTML Game:"); let game={id:'custom_'+Date.now(),name:name,icon:"🎮",url:'data:text/html,'+encodeURIComponent(code)}; uploadedGames.push(game); installedGames.push(game); localStorage.setItem('phlm_uploads',JSON.stringify(uploadedGames)); localStorage.setItem('phln_installed',JSON.stringify(installedGames)); renderDesktop(); }
function playGame(id){ let game=installedGames.find(g=>g.id==id); document.getElementById('gameTitle').innerText=game.name; document.getElementById('gameFrame').src=game.url; document.getElementById('gamePlayer').classList.add('active'); addToTaskbar(game.name,'gamePlayer'); }
function closeGame(){document.getElementById('gamePlayer').classList.remove('active');document.getElementById('gameFrame').src='';}

// SISTEM
function renderDesktop(){ let desktop=document.getElementById('desktopIcons'); desktop.innerHTML=''; systemApps.forEach(app=>{ let x=localStorage.getItem('icon_'+app.name+'_x')||app.x; let y=localStorage.getItem('icon_'+app.name+'_y')||app.y; desktop.innerHTML += `<div class="desktop-icon" style="left:${x}px;top:${y}px" onmousedown="dragIcon(event,'${app.name}')"><div onclick="${app.action}">${app.icon}</div><p>${app.name}</p></div>`; }); installedGames.forEach((g,i)=>{ let x=localStorage.getItem('icon_'+g.name+'_x')||150+i*100; let y=localStorage.getItem('icon_'+g.name+'_y')||20; desktop.innerHTML += `<div class="desktop-icon" style="left:${x}px;top:${y}px" onmousedown="dragIcon(event,'${g.name}')"><div ondblclick="playGame('${g.id}')">${g.icon}</div><p>${g.name}</p></div>`; }); let myGames=document.getElementById('myGames'); myGames.innerHTML=''; installedGames.forEach(g=> myGames.innerHTML += `<div class="store-item" onclick="playGame('${g.id}')">${g.icon}<br>${g.name}</div>`); }
function addToTaskbar(name, winId){ if(!openWindows.includes(winId)){ openWindows.push(winId); document.getElementById('taskbarApps').innerHTML += `<div class="taskbar-item" onmousedown="restoreWindow('${winId}')">${name}</div>`; } }
function minimizeWindow(winId){document.getElementById(winId).classList.remove('active');} function restoreWindow(winId){document.getElementById(winId).classList.add('active');}
function makeWindowsDraggable(){ document.querySelectorAll('.window-bar').forEach(bar=>{ let win=bar.parentElement; let isDown=false,ox,oy; bar.onmousedown=e=>{isDown=true;ox=e.clientX-win.offsetLeft;oy=e.clientY-win.offsetTop;}; document.onmouseup=()=>isDown=false; document.onmousemove=e=>{if(isDown){win.style.left=e.clientX-ox+'px';win.style.top=e.clientY-oy+'px';}}; }); }
function dragIcon(e,name){ let icon=e.currentTarget; let ox=cursor.x-icon.offsetLeft; let oy=cursor.y-icon.offsetTop; function move(){icon.style.left=cursor.x-ox+'px';icon.style.top=cursor.y-oy+'px';} function stop(){document.removeEventListener('mousemove',move);localStorage.setItem('icon_'+name+'_x',icon.style.left);localStorage.setItem('icon_'+name+'_y',icon.style.top);} document.addEventListener('mousemove',move); document.addEventListener('mouseup',stop,{once:true}); }
function openSettings(){document.getElementById('settingsWindow').classList.add('active');addToTaskbar('Settings','settingsWindow');} function closeSettings(){document.getElementById('settingsWindow').classList.remove('active');}
function toggleTheme(){theme=theme=='dark'?'light':'dark';document.body.className=theme;document.getElementById('themeBtn').innerText=theme=='dark'?'🌙':'☀️';}
function toggleWifi(){wifiOn=!wifiOn;document.getElementById('wifiStatus').innerText=wifiOn?'📶 On':'📶 Off';document.getElementById('wifiToggle').checked=wifiOn;if(wifiOn)openWifiSettings();}
function openWifiSettings(){window.location.href='intent:#Intent;action=android.settings.WIFI_SETTINGS;end';}
function openFileManager(){document.getElementById('fileWindow').classList.add('active');addToTaskbar('Files','fileWindow');document.getElementById('fileList').innerHTML=installedGames.map(g=>`<div>${g.icon} ${g.name}</div>`).join('');} function closeFileManager(){document.getElementById('fileWindow').classList.remove('active');}
function updateClock(){document.getElementById('clock').innerText=new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});}
function toggleStartMenu(){document.getElementById('startMenu').classList.toggle('active');}
function screenshot(){alert('📸 Screenshot tersimpan!')}
function toggleRecord(){alert('🎥 Rekam Layar')}
function lockDesktop(){alert('🔒 Desktop Terkunci')}