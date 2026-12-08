(function(){
const overlay=document.createElement('div');
overlay.id='rankOverlay';
overlay.innerHTML='<button id="rankClose" type="button" aria-label="Close leaderboard">×</button><div id="rankStage"><img id="rankPaper" src="06-08-dynamic.svg" alt="Leaderboard"><div id="rankLines"></div></div>';
document.body.appendChild(overlay);
const stage=overlay.querySelector('#rankStage');
const lines=overlay.querySelector('#rankLines');
let data=null;
let onClose=null;
let loading=null;
function resize(){stage.style.setProperty('--boardScale',Math.min(innerWidth/1366,innerHeight/1030,1.4))}
function render(rows){
  data=rows;
  lines.replaceChildren();
  const display=selectRankRows(rows);
  display.forEach((item,i)=>{
    const line=document.createElement('div');
    line.className='rankLine'+(item.is_you?' you':'')+(item.gap?' gap':'');
    line.style.top=(205+i*42)+'px';
    const values=item.gap?['···','','','','','','']:[
      item.rank,item.is_you?'YOU':'PLAYER '+item.rank,item.clicks,item.starting,
      Number(item.efficiency).toFixed(2),'60s',
      '+'+item.positive_events+' / -'+item.negative_events
    ];
    values.forEach(value=>{const span=document.createElement('span');span.textContent=String(value??'');line.appendChild(span)});
    lines.appendChild(line);
  });
}
async function load(){
  if(data||loading)return loading;
  loading=(async()=>{
    try{
      const key='sb_publishable_E7og2HYdBat7egSfzdUmGg_16175d4P';
      const code=(sessionStorage.getItem('presto_leaderboard_code')||'').trim().toUpperCase();
      const response=await fetch('https://vulpizivyyxsfwnbhsnr.supabase.co/rest/v1/rpc/get_public_leaderboard',{
        method:'POST',headers:{'Content-Type':'application/json',apikey:key,Authorization:'Bearer '+key},
        body:JSON.stringify({p_access_code:code||null})
      });
      if(!response.ok)throw new Error(await response.text());
      const rows=await response.json();
      if(!Array.isArray(rows))throw new Error('Invalid leaderboard data');
      render(rows);
    }catch(error){console.error('Leaderboard loading failed:',error)}
    finally{loading=null}
  })();
  return loading;
}
function show(callback){
  onClose=callback||null;
  resize();
  overlay.classList.add('open');
  load();
}
function hide(){
  if(!overlay.classList.contains('open'))return;
  overlay.classList.remove('open');
  const callback=onClose;
  onClose=null;
  if(callback)setTimeout(callback,500);
}
overlay.querySelector('#rankClose').addEventListener('click',hide);
window.addEventListener('resize',resize);
window.addEventListener('keydown',event=>{if(event.key==='Escape'&&overlay.classList.contains('open')){event.preventDefault();hide()}});
window.CanonicalLeaderboard={show,hide,setData:render};
resize();
})();
