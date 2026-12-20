import pathlib, re
p = pathlib.Path('index.html')
t = p.read_text()

perfect_tool = """
<!-- PERFECT BACKGROUND REMOVER START -->
<div id="perfectBgTool" style="max-width:600px;margin:auto;background:#fff;border-radius:20px;padding:20px;box-shadow:0 10px 30px rgba(0,0,0,0.1);font-family:sans-serif;">
  <h2 style="text-align:center;">✨ Perfect Background Remover</h2>
  <p style="text-align:center;color:#666;">100% Free • No Signup • Auto Size • HD Quality</p>

  <div id="dropZone" onclick="document.getElementById('bgInputPerfect').click()" style="border:2px dashed #7c3aed;border-radius:16px;padding:30px;text-align:center;cursor:pointer;background:#f5f3ff;">
    <div style="font-size:40px;">📸</div>
    <b>Photo Yahan Daalo</b><br><small>Click karo ya Drag karke chhoro<br>Koi bhi size ho, tool khud maintain karega</small>
    <input type="file" id="bgInputPerfect" accept="image/*" hidden onchange="previewPerfect(this)">
  </div>

  <p id="bgStatusPerfect" style="text-align:center;font-weight:bold;color:#7c3aed;"></p>
  <div id="progressBarPerfect" style="display:none;height:8px;background:#eee;border-radius:10px;overflow:hidden;"><div id="progressFillPerfect" style="height:100%;width:0%;background:linear-gradient(90deg,#7c3aed,#2563eb);"></div></div>

  <div style="display:flex;gap:10px;margin-top:15px;">
    <button onclick="removeBgPerfect()" style="flex:1;padding:14px;border:none;border-radius:12px;background:linear-gradient(90deg,#7c3aed,#2563eb);color:#fff;font-weight:bold;font-size:16px;">✨ Background Hatao</button>
    <button onclick="location.reload()" style="padding:14px 18px;border:1px solid #ddd;border-radius:12px;background:#fff;">🔄 Nayi Photo</button>
  </div>

  <div style="margin-top:20px;">
    <p><b>👀 Pehle / Baad - Slider ghumao</b></p>
    <div id="compareBox" style="position:relative;width:100%;aspect-ratio:1/1;background:#eee;border-radius:16px;overflow:hidden;display:none;">
      <img id="bgAfterPerfect" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background-image:linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%);background-size:20px 20px;">
      <div id="beforeWrap" style="position:absolute;inset:0;overflow:hidden;width:50%;"><img id="bgBeforePerfect" style="width:100%;height:100%;object-fit:contain;max-width:none;"></div>
      <input type="range" min="0" max="100" value="50" oninput="document.getElementById('beforeWrap').style.width=this.value+'%'" style="position:absolute;inset:0;width:100%;opacity:0;">
      <div style="position:absolute;top:0;bottom:0;left:50%;width:3px;background:#fff;pointer-events:none;"></div>
    </div>
  </div>

  <div id="downloadBox" style="display:none;margin-top:15px;gap:10px;">
    <button onclick="downloadPerfect('png')" style="flex:1;padding:13px;border:none;border-radius:12px;background:#16a34a;color:#fff;font-weight:bold;">⬇️ PNG Download</button>
    <button onclick="downloadPerfect('jpg')" style="flex:1;padding:13px;border:none;border-radius:12px;background:#111;color:#fff;font-weight:bold;">⬇️ JPG Download</button>
  </div>
  <p style="text-align:center;color:#888;font-size:12px;margin-top:10px;">Photo kabhi server pe nahi jati, sab kuch tumhare mobile me hi hota hai - 100% Private</p>
</div>
<script src="https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.5.5/dist/index.umd.js"></script>
<script>
let perfectBlob = null;
let perfectBeforeUrl = '';
async function autoResizePerfect(file, maxSize=1200){
  return new Promise((res)=>{
    const img = new Image();
    img.onload=()=>{
      let w=img.width,h=img.height;
      if(w>maxSize||h>maxSize){ if(w>h){h=h*maxSize/w;w=maxSize;} else{w=w*maxSize/h;h=maxSize;} }
      const c=document.createElement('canvas'); c.width=w; c.height=h;
      c.getContext('2d').drawImage(img,0,0,w,h);
      c.toBlob(b=>res(b),'image/jpeg',0.92);
    };
    img.src=URL.createObjectURL(file);
  });
}
function previewPerfect(input){
  const f=input.files[0]; if(!f) return;
  perfectBeforeUrl=URL.createObjectURL(f);
  document.getElementById('bgBeforePerfect').src=perfectBeforeUrl;
  document.getElementById('bgAfterPerfect').src=perfectBeforeUrl;
  document.getElementById('compareBox').style.display='block';
  document.getElementById('bgStatusPerfect').innerText='Photo mil gayi ✅ Ab Background Hatao dabao';
}
async function removeBgPerfect(){
  const f=document.getElementById('bgInputPerfect').files[0];
  if(!f) return alert('Pehle photo select karo bhai');
  document.getElementById('bgStatusPerfect').innerText='Size maintain ho raha hai...';
  document.getElementById('progressBarPerfect').style.display='block';
  document.getElementById('progressFillPerfect').style.width='30%';
  try{
    const small=await autoResizePerfect(f,1200);
    document.getElementById('progressFillPerfect').style.width='60%';
    document.getElementById('bgStatusPerfect').innerText='AI Background hata raha hai... thora wait karo...';
    perfectBlob=await ImglyBackgroundRemoval.removeBackground(small);
    document.getElementById('progressFillPerfect').style.width='100%';
    document.getElementById('bgAfterPerfect').src=URL.createObjectURL(perfectBlob);
    document.getElementById('downloadBox').style.display='flex';
    document.getElementById('bgStatusPerfect').innerText='Ho gaya! 🎉 Perfect! Ab Download kar lo';
  }catch(e){
    document.getElementById('bgStatusPerfect').innerText='Net slow hai, ek dafa refresh karke dobara try karo.';
  }
}
function downloadPerfect(type){
  if(!perfectBlob) return;
  const a=document.createElement('a'); a.href=URL.createObjectURL(perfectBlob);
  a.download = type==='png' ? 'no-background.png' : 'no-background.jpg'; a.click();
}
</script>
<!-- PERFECT BACKGROUND REMOVER END -->
"""

# purana wala agar hai to replace, warna body ke start me daal do
if 'PERFECT BACKGROUND REMOVER START' in t:
    t = re.sub(r'<!-- PERFECT BACKGROUND REMOVER START -->.*?<!-- PERFECT BACKGROUND REMOVER END -->', perfect_tool, t, flags=re.DOTALL)
    print('update ho gaya')
else:
    # purane bg remover ko dhoond ke replace karne ki koshish
    if 'id="bgRemoverTool"' in t or 'Background Remover' in t:
        # simple: body ke start me naya wala laga do, purana chhupa do
        t = t.replace('<body>', '<body>\n' + perfect_tool, 1)
        print('naya perfect tool add ho gaya')
    else:
        t = t.replace('<body>', '<body>\n' + perfect_tool, 1)
        print('naya perfect tool add ho gaya')

p.write_text(t)
print('DONE PERFECT!')
