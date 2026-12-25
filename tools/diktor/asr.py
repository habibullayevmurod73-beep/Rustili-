import sys,json,hashlib,random,re,difflib,os
from faster_whisper import WhisperModel
from norm import uz,ru
lang=sys.argv[1];n=int(sys.argv[2])
P=json.load(open('../packs.json'));A=sorted({k for v in P.values() for k in v if (k[0]=='u')==(lang=='uz') and len(k)>22});random.seed(9);random.shuffle(A)
m=WhisperModel('uzs' if lang=='uz' else 'wh',device='cpu',compute_type='int8',cpu_threads=2,local_files_only=True)
from norm import cyr
Z=lambda s:re.sub(r"[^\w ]","",s.lower().replace('ё','е').replace("'","ʻ").replace("‘","ʻ").replace("’","ʻ")).split()
import subprocess,numpy as np
load=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,dtype='float32')
R=[];c=0
for k in A:
    f='clips/'+hashlib.md5(k.encode()).hexdigest()+'.wav'
    if not os.path.exists(f):continue
    s,_=m.transcribe(load(f),language=lang,beam_size=1);h=' '.join(x.text for x in s).strip();t=(uz if lang=='uz' else ru)(k[2:])
    hh=cyr(h.replace("'","ʻ").replace("‘","ʻ").replace("’","ʻ")) if lang=='uz' else h
    r=difflib.SequenceMatcher(None,''.join(Z(t)),''.join(Z(hh))).ratio();R.append((r,t,h));c+=1
    if c>=n:break
R.sort();print(lang,'oʻrtacha moslik',round(sum(x[0] for x in R)/len(R),3),'soni',len(R))
for x in R[:12]:print(round(x[0],2),x[1],'|',x[2])
