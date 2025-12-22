const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<input id="m" type="number" value="1" step="0.01" /><select id="mode"><option value="m2ft">meters -> feet</option><option value="ft2m">feet -> meters</option><option value="kg2lb">kg -> lb</option><option value="lb2kg">lb -> kg</option></select>';
function run(){const v=Number(document.getElementById('m').value||0);const mode=document.getElementById('mode').value;let r=0;if(mode==='m2ft')r=v*3.28084;if(mode==='ft2m')r=v/3.28084;if(mode==='kg2lb')r=v*2.20462;if(mode==='lb2kg')r=v/2.20462;out.textContent=`Input: ${v}\nResult: ${r.toFixed(4)}`;}
ui.addEventListener('input',run);run();
