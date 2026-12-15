#!/usr/bin/env python3
"""Enregistre la vidéo de l'accueil (assets/video/) à partir des deux prototypes.

1. Servir le dépôt : python3 -m http.server 8765
2. Lancer : python3 outils/enregistrer_video.py   (Playwright et Chrome requis ;
   `playwright install ffmpeg` une fois pour l'enregistrement vidéo)
3. Assembler et encoder avec ffmpeg :
   ffmpeg -ss 0.6 -i /tmp/rec/a.webm -ss 0.6 -i /tmp/rec/b.webm -filter_complex \
     "[0:v]fps=24,scale=390:844:flags=lanczos,setsar=1,format=yuv420p,trim=duration=7.3,setpts=PTS-STARTPTS[a];\
      [1:v]fps=24,scale=390:844:flags=lanczos,setsar=1,format=yuv420p,trim=duration=9.1,setpts=PTS-STARTPTS[b];\
      [a][b]xfade=transition=fade:duration=0.35:offset=6.95,fade=t=in:st=0:d=0.3:color=0xf4f6f6,\
      fade=t=out:st=15.7:d=0.35:color=0xf4f6f6[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 21 \
     -pix_fmt yuv420p -movflags +faststart assets/video/tablee-demo.mp4
   ffmpeg -i assets/video/tablee-demo.mp4 -an -c:v libvpx-vp9 -b:v 0 -crf 32 assets/video/tablee-demo.webm
   ffmpeg -ss 1.4 -i assets/video/tablee-demo.mp4 -frames:v 1 -q:v 3 assets/video/tablee-demo-poster.jpg
"""
import asyncio, os, shutil
from playwright.async_api import async_playwright
B="http://localhost:8765"
FULL="""(()=>{const st=document.createElement('style');st.textContent='html,body{margin:0;background:#f4f6f6!important;min-height:100vh}body{display:block!important}.note{display:none!important}.phone{width:100vw!important;height:100vh!important;max-height:none!important;border-radius:0!important;box-shadow:none!important}.status span:first-child{visibility:hidden}.status::before{content:"12:04";position:absolute;left:26px;font-size:13px;font-weight:600}.status{position:relative}#tap{position:fixed;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(31,42,46,.18);border:2px solid rgba(31,42,46,.35);pointer-events:none;opacity:0;transform:scale(.6);transition:opacity .18s,transform .25s;z-index:99}';document.head.appendChild(st);const t=document.createElement('div');t.id='tap';document.body.appendChild(t);})()"""
async def tap(pg, sel, pause=650):
    box=await (pg.locator(sel).first).bounding_box()
    x=box['x']+box['width']/2; y=box['y']+box['height']/2
    await pg.evaluate(f"(()=>{{const t=document.getElementById('tap');t.style.left='{x}px';t.style.top='{y}px';t.style.opacity=1;t.style.transform='scale(1)';setTimeout(()=>{{t.style.opacity=0;t.style.transform='scale(.6)'}},320)}})()")
    await pg.wait_for_timeout(260)
    await pg.locator(sel).first.click()
    await pg.wait_for_timeout(pause)
async def seg(br, url, flow, name):
    ctx=await br.new_context(viewport={"width":390,"height":844},device_scale_factor=1,record_video_dir="/tmp/rec/",record_video_size={"width":390,"height":844})
    pg=await ctx.new_page()
    await pg.goto(url, wait_until="networkidle"); await pg.evaluate(FULL); await pg.wait_for_timeout(1100)
    await flow(pg)
    path=await pg.video.path(); await ctx.close(); shutil.move(path, f"/tmp/rec/{name}.webm")
async def flowA(pg):  # semaine → plat → précommande → confirmation
    await tap(pg,"#days .day:nth-child(2) .pill",900)
    await pg.mouse.wheel(0,120); await pg.wait_for_timeout(500); await pg.mouse.wheel(0,-120); await pg.wait_for_timeout(300)
    await tap(pg,"#dishes .dish:nth-child(2)",700)
    await tap(pg,"#reserve",1500)
    await tap(pg,"#s3 .btn.ghost",1100)
async def flowB(pg):  # solde → recharge auto → simulation → confirmation
    await pg.wait_for_timeout(300)
    await tap(pg,"#cta",700)
    await tap(pg,"[data-group=seuil] [data-v='10']",450)
    await tap(pg,"[data-group=montant] [data-v='30']",650)
    await tap(pg,"#s2 .btn.primary",600)
    await tap(pg,"#simulate",2700)
    await tap(pg,"#done",1500)
async def main():
    os.makedirs("/tmp/rec", exist_ok=True)
    async with async_playwright() as p:
        br=await p.chromium.launch(executable_path="/usr/local/bin/google-chrome",args=["--no-sandbox"])
        await seg(br,f"{B}/animateur/prototype-reference/index.html",flowA,"a")
        await seg(br,f"{B}/demo/prototype/index.html",flowB,"b")
        await br.close()
asyncio.run(main())
