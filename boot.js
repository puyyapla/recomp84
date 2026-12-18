state=defaults();
try{const x=localStorage.getItem(KEY);if(x)state=validateBackup(JSON.parse(x));}catch(e){storageOK=false;loadError=true;console.warn(e)}
day=clamp(dayFor(localDate(),state.profile.start),1,84);
render();if(loadError)toast('Saved data could not be read. Export original data before changing anything.');if('serviceWorker'in navigator&&location.protocol!=='file:'){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(updateOffline).catch(e=>console.warn('Offline setup failed',e));navigator.serviceWorker.addEventListener('controllerchange',updateOffline);}
