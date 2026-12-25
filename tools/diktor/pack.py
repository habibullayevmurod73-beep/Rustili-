# Har video uchun: gaplar orasida 0.2 s jimlik bilan bitta mp3 + vaqt jadvali
import json,os,hashlib,subprocess,sys,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
P=json.load(open('../packs.json'));O='/home/user/Rustili-/audio';os.makedirs(O,exist_ok=True)
def one(k):
    out=[np.zeros(4800,'float32')];t=.2;m={}
    for c in P[k]:
        f='clips/'+hashlib.md5(c.encode()).hexdigest()+'.wav'
        if not os.path.exists(f):continue
        a,_=sf.read(f,dtype='float32');m[c]=[round(t-.05,2),round(len(a)/24000+.13,2)]
        out+=[a,np.zeros(4800,'float32')];t+=len(a)/24000+.2
    x=np.concatenate(out)
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-b:a','32k',f'{O}/{k}.mp3'],input=x.astype('float32').tobytes(),check=True)
    json.dump(m,open(f'{O}/{k}.json','w'),ensure_ascii=False,separators=(',',':'));return k,round(t),len(P[k])-len(m)
r=list(ThreadPoolExecutor(3).map(one,P));print('soat',sum(x[1] for x in r)/3600,'eng uzun',sorted(r,key=lambda x:-x[1])[:3],'yozuvsiz',sum(x[2] for x in r))
