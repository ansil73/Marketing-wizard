function mwTheme(value){const pref=['light','dark'].includes(value)?value:'system';document.documentElement.dataset.mode=pref==='system'?(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):pref;document.documentElement.dataset.preference=pref}
try{mwTheme(localStorage.mwTheme)}catch{mwTheme('system')}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>mwTheme(document.documentElement.dataset.preference))
