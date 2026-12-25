# 🔊 tugmalari uchun: har matnga bitta kichik mp3 (nomi — vaHash)
import json,os,hashlib,subprocess
from concurrent.futures import ThreadPoolExecutor
O='/home/user/Rustili-/audio/w';os.makedirs(O,exist_ok=True)
def b36(n):
    s=''
    while n:n,r=divmod(n,36);s='0123456789abcdefghijklmnopqrstuvwxyz'[r]+s
    return s.rjust(7,'0')
def h(s):
    a,b=0x811c9dc5,0x1234567;M=0xffffffff;u=s.encode('utf-16-le')
    for i in range(0,len(u),2):
        c=u[i]|u[i+1]<<8;a=((a^c)*0x01000193)&M;b=((b^c)*0x01000193)&M;b=(b^(b>>13))&M
    return (b36(a)+b36(b))[:11]
def one(k):
    f='clips/'+hashlib.md5(k.encode()).hexdigest()+'.wav'
    if not os.path.exists(f):return None
    o=f'{O}/{h(k)}.mp3'
    if not os.path.exists(o):subprocess.run(['ffmpeg','-y','-v','error','-i',f,'-b:a','32k','-map_metadata','-1',o],check=True)
    return h(k)
if __name__=='__main__':
    W=json.load(open('../words.json'));r=[x for x in ThreadPoolExecutor(4).map(one,W) if x]
    assert len(set(r))==len(r),'hash toʻqnashuvi'
    json.dump(r,open(O+'/index.json','w'),separators=(',',':'));print(len(r),'fayl; yozuvsiz',len(W)-len(r))
