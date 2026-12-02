"""Gera os vídeos da primeira tela (computador e celular) a partir das perspectivas oficiais da página.
Uso: python3 video_v4.py <repo> d img1,img2,... | m img1,img2,..."""
import subprocess,sys,os
R,which,lst=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
def build(seq,W,H,out,dur=4.2,fade=1.2,fps=30):
    inputs=[];filt=[];n=len(seq)
    for i,name in enumerate(seq):
        zin=i%3!=2; dx=[0.4,-0.4,0.3,-0.3][i%4]
        inputs+=['-loop','1','-t',str(dur),'-i',f'{R}/assets/img/{name}.webp']
        fr=int(dur*fps); z0,z1=(1.0,1.10) if zin else (1.10,1.0)
        filt.append(f"[{i}:v]scale={W*4}:{H*4}:force_original_aspect_ratio=increase:flags=lanczos,crop={W*4}:{H*4},zoompan=z='{z0}+({z1}-{z0})*on/{fr}':x='(iw-iw/zoom)/2+({dx})*(iw-iw/zoom)/2*on/{fr}':y='(ih-ih/zoom)/2':d=1:s={W}x{H}:fps={fps},trim=duration={dur},setpts=PTS-STARTPTS,format=yuv420p[v{i}]")
    prev='v0';t=dur
    for i in range(1,n):
        off=t-fade;filt.append(f"[{prev}][v{i}]xfade=transition=fade:duration={fade}:offset={off:.2f}[x{i}]");prev=f'x{i}';t=off+dur
    os.makedirs(f'{R}/assets/video',exist_ok=True)
    cmd=['ffmpeg','-y','-loglevel','error']+inputs+['-filter_complex',';'.join(filt),'-map',f'[{prev}]','-an','-c:v','libx264','-preset','veryfast','-crf','29','-pix_fmt','yuv420p','-movflags','+faststart',out]
    subprocess.run(cmd,check=True);print(out,round(t,1),'s',round(os.path.getsize(out)/1e6,2),'MB')
if which=='d': build(lst,1280,544,f'{R}/assets/video/hero-desktop-3.mp4')
else: build(lst,720,1080,f'{R}/assets/video/hero-mobile-3.mp4')
