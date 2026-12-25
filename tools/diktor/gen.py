import sys,json,os,hashlib,warnings,torch,numpy as np,soundfile as sf
warnings.filterwarnings('ignore');torch.set_num_threads(1)
from norm import uz,ru
W=int(sys.argv[1]);N=3
P=json.load(open('../packs.json'));A=sorted({k for v in P.values() for k in v})
L=lambda f:torch.package.PackageImporter(f).load_pickle('tts_models','model')
mr,mu=L('v5_6_ru.pt'),L('cis.pt');mr.to('cpu');mu.to('cpu')
os.makedirs('clips',exist_ok=True);bad=0
def say(m,t,sp):
    parts=[t]
    if len(t)>450:
        parts=[];c=''
        for x in __import__('re').split(r'(?<=[.!?,]) ',t):
            if len(c)+len(x)>400:parts.append(c);c=x
            else:c=(c+' '+x).strip()
        parts.append(c)
    return np.concatenate([m.apply_tts(text=p,speaker=sp,sample_rate=24000).numpy() for p in parts])
for i,k in enumerate(A):
    if i%N!=W:continue
    f='clips/'+hashlib.md5(k.encode()).hexdigest()+'.wav'
    if os.path.exists(f):continue
    t=(uz if k[0]=='u' else ru)(k[2:])
    if not t:continue
    try:
        a=say(mu,t,'uzb_saida') if k[0]=='u' else say(mr,t,'eugene' if k[0]=='m' else 'xenia')
        e=np.abs(a);j=np.where(e>.012)[0];a=a[max(0,j[0]-600):j[-1]+1400]
        r=np.sqrt(np.mean(a[np.abs(a)>.02]**2));a=a*min(.13/r,.95/np.abs(a).max())
        sf.write(f,a.astype('float32'),24000,subtype='PCM_16')
    except Exception as x:
        bad+=1;print('ERR',k,'|',t,repr(x)[:120],flush=True)
print('done',W,bad)
