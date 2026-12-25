import re
from num2words import num2words
U1="nol bir ikki uch toʻrt besh olti yetti sakkiz toʻqqiz".split();U10=" oʻn yigirma oʻttiz qirq ellik oltmish yetmish sakson toʻqson".split(" ")
def un(n):
    n=int(n)
    if n<10:return U1[n]
    if n<100:return U10[n//10]+(" "+U1[n%10] if n%10 else "")
    if n<1000:return (U1[n//100]+" " if n>=200 else "")+"yuz"+(" "+un(n%100) if n%100 else "")
    if n<10**6:return ((un(n//1000)+" ") if n>=2000 else ("bir " if n<1000 else ""))+"ming"+(" "+un(n%1000) if n%1000 else "")
    return ((un(n//10**6)+" ")+"million"+(" "+un(n%10**6) if n%10**6 else ""))
def uo(n):
    w=un(n);return w+("nchi" if w[-1] in "aeiou" else "inchi")
ABU={"SMS":"es em es","OAV":"ommaviy axborot vositalari","IT":"ay ti","XIX":"oʻn toʻqqizinchi","XX":"yigirmanchi","XXI":"yigirma birinchi","XV":"oʻn beshinchi","II":"ikkinchi","III":"uchinchi","IELTS":"ayelts","TORFL":"torfl","CRISPR":"krispr","BMT":"be em te","MDH":"em de he"}
def common(s):
    s=s.replace("\u0301","");s=re.sub(r"[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200d]"," ",s)
    s=re.sub(r"\[[^\]]*\]?"," ",s);s=s.replace("]"," ")
    s=re.sub(r"(?<=\w)\([^()\s]{1,6}\)","",s)          # Рад(а), читай(те)
    s=re.sub(r"[«»\"“”„*_#|]","",s)
    s=s.replace("…",", ");s=re.sub(r"[·•]",". ",s);s=re.sub(r"\s*[→↔⇒=/]\s*",", ",s);s=re.sub(r"[()]",", ",s)
    s=re.sub(r"\s+[—–-]\s+|[—–]|^\s*-\s+|\s+-\s*$",", ",s);s=s.replace(";",",")
    return s
def tidy(s):
    s=re.sub(r"\s+"," ",s)
    s=re.sub(r"\s+([,.!?:])",r"\1",s)
    for _ in range(4):
        s=re.sub(r"([,:])[\s,:]*(?=[,.!?:])","",s) if re.search(r"[,:]\s*[,.!?:]",s) else s
        s=re.sub(r"([.!?])\s*[,:.]+",r"\1",s)
    s=re.sub(r"\.{2,}",".",s);s=re.sub(r"^[\s,.!?:\-]+","",s).strip()
    s=re.sub(r"([,.!?:])(?=[^\s\d,.!?:])",r"\1 ",s);s=s.replace(":",",")
    if not re.search(r"\w",s):return ""
    if s[-1] not in ".!?,":s+="."
    if s[-1]==",":s=s[:-1]+","
    return s
CY=[("yoʻ","йў"),("oʻ","ў"),("gʻ","ғ"),("sh","ш"),("ch","ч"),("ya","я"),("yo","ё"),("yu","ю"),("ye","е"),("a","а"),("b","б"),("c","с"),("d","д"),("e","е"),("f","ф"),("g","г"),("h","ҳ"),("i","и"),("j","ж"),("k","к"),("l","л"),("m","м"),("n","н"),("o","о"),("p","п"),("q","қ"),("r","р"),("s","с"),("t","т"),("u","у"),("v","в"),("w","в"),("x","х"),("y","й"),("z","з")]
def cyr(w):
    o="";i=0;w=w.lower()
    while i<len(w):
        if w[i]=="ʼ":
            if o and i+1<len(w) and o[-1] not in "сғў":o+="ъ"
            i+=1;continue
        if w[i]=="e" and (i==0 or w[i-1] in "aeiouʻ"):o+="э";i+=1;continue
        for a,b in CY:
            if w.startswith(a,i):o+=b;i+=len(a);break
        else:
            o+=w[i];i+=1
    return o
def uz(s):
    s=re.sub(r"([oOgG])['‘`ʼ’](?=\w|\b)",r"\1ʻ",s) if False else s
    s=s.replace("’","ʼ").replace("‘","ʻ");s=s.replace("0%","0 foiz") if False else s
    s=common(s)
    s=re.sub(r"(\d+)\s*%",lambda m:un(m[1])+" foiz",s)
    s=re.sub(r"\b([ABC])([12])(\.\d)?\b",lambda m:{"A":"a","B":"be","C":"se"}[m[1]]+" "+un(m[2]),s)
    s=re.sub(r"(\d+)\s+(?=\d{3}\b)",r"\1",s)
    s=re.sub(r"(\d+):(\d\d)",lambda m:un(m[1])+" "+un(m[2]),s)
    s=re.sub(r"^\s*(\d+)\.\s",lambda m:uo(m[1])+", ",s);s=re.sub(r"^\s*(\d+)\.$",lambda m:uo(m[1]),s)
    s=re.sub(r"(\d+)-(?=\s|[a-zA-Z])",lambda m:uo(m[1])+" ",s);s=re.sub(r"(\d+)[.,](\d+)",lambda m:un(m[1])+" butun "+un(m[2]),s)
    s=re.sub(r"\d+",lambda m:un(m[0]),s)
    s=re.sub(r"\b[A-Z]{2,}\b",lambda m:ABU.get(m[0],m[0]),s);s=s.replace("+"," ")
    s=re.sub(r"[A-Za-zʻʼáíó]+",lambda m:cyr(m[0].translate(str.maketrans("áíó","aio"))),s)
    s=s.replace("%"," foiz").replace("ы","и") if False else s
    return tidy(s)
CASE={"Им":"именительный","Р":"родительный","Д":"дательный","В":"винительный","Т":"творительный","П":"предложный"}
LET=dict({"ё":"йо"}.items() | dict(zip("бвгджзйклмнпрстфхцчшщъь",["бэ","вэ","гэ","дэ","жэ","зэ","и краткое","ка","эль","эм","эн","пэ","эр","эс","тэ","эф","ха","цэ","че","ша","ща","твёрдый знак","мягкий знак"])).items())
LAT={"IT":"айти","CRISPR":"криспр","PR":"пиар","CV":"си ви"}
def ru(s):
    t=s.strip(" «».,:;()+—↔→")
    if t in CASE and "." in s:return CASE[t]+"."
    s=re.sub(r"(\+|/|,|\()\s*(Им|Р|Д|В|Т|П)\.",lambda m:m[1]+" "+CASE[m[2]],s)
    if len(t)==1 and t.lower() in LET:return LET[t.lower()]+"."
    s=re.sub(r"\bНСВ\b","несовершенный вид",s);s=re.sub(r"\bСВ\b","совершенный вид",s);s=re.sub(r"\bИК\b","и ка",s);s=re.sub(r"\bСМС\b","эсэмэс",s);s=re.sub(r"\bСМИ\b","сми",s)
    s=re.sub(r"^(\d+)\s+(?=(тысяча|двести|девяносто|пятьдесят|шестьдесят|семьдесят|восемьдесят|триста|четыреста|пятьсот)$)","",s)
    s=s.replace("XIX веке","девятнадцатом веке").replace("Терминал B","Терминал бэ").replace("с 1 по 14 июля","с первого по четырнадцатое июля")
    s=re.sub(r"\d+\s+(?=[а-яё]*(дцать|один|два|три|четыре|пять|шесть|семь|восемь|девять|десять|сорок|сто|десят))","",s)
    s=common(s)
    for k,v in LAT.items():s=re.sub(rf"\b{k}\b",v,s)
    s=re.sub(r"[A-Za-zʻʼáíó]+"," ",s)
    s=re.sub(r"^\s*(\d+)\.\s",lambda m:num2words(int(m[1]),lang="ru",to="ordinal")+", ",s)
    s=re.sub(r"(\d+):(\d\d)",r"\1 \2",s);s=re.sub(r"(\d)\s+(?=\d{3}\b)",r"\1",s)
    s=re.sub(r"(\d+)-?(м|м|году|года|й|е|го)\b(?=\s|$)",lambda m:m[0],s)
    def yr(m):
        o=num2words(int(m[1]),lang="ru",to="ordinal");g=m[2]
        end={"году":"ом","году,":"ом","года":"ого","год":"ый"}[g]
        base=o[:-2];w=o.split()[-1]
        if w=="третий":o=o[:-2]+{"ом":"ьем","ого":"ьего","ый":"ий"}[end]
        else:o=base+end
        return o+" "+g
    s=re.sub(r"\b(\d{4})\s+(году|года|год)\b",yr,s)
    s=re.sub(r"\d+",lambda m:num2words(int(m[0]),lang="ru"),s).replace("+"," ").replace("%"," процентов ")
    s=re.sub(r"(?<!\w)-|-(?!\w)"," ",s)
    s=tidy(s);b=s.strip(" .,!?").lower()
    if len(b)==1 and b in LET:return LET[b]+"."
    return s
