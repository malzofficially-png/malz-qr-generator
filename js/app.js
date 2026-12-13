'use strict';
const canvas=$('code');
function draw(){
  const bytes=new TextEncoder().encode($('data').value);
  $('size').textContent=bytes.length+' / 1200 bytes';
  $('png').disabled=true;canvas.hidden=true;
  if(!bytes.length||bytes.length>1200){$('state').textContent='Enter between 1 and 1200 UTF-8 bytes.';return;}
  try{
    const qr=new QRCode(0,Number($('level').value));
    qr.addData(String.fromCharCode(...bytes));qr.make();
    const n=qr.getModuleCount(), scale=Math.max(5,Math.ceil(800/(n+8)));
    canvas.width=canvas.height=(n+8)*scale;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#0a1020';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
    $('state').textContent=canvas.width+' × '+canvas.height+' px';
    $('png').disabled=false;canvas.hidden=false;
  }catch{$('state').textContent='Too much text. Try a shorter message.';}
}
$('data').oninput=$('level').onchange=draw;
$('clear').onclick=()=>{$('data').value='';draw();$('data').focus();};
$('png').onclick=()=>canvas.toBlob(blob=>blob?download(blob,'malz-qr.png'):notify('Export failed'));
draw();
