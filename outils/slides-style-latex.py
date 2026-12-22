import re,json,base64,gzip,sys
R='/home/claude/physiquechimie/'
def restyle(src,dst,jsfile=None):
    s=open(src,encoding='utf-8').read()
    b=lambda f:'data:font/woff2;base64,'+base64.b64encode(open(R+'fonts/'+f,'rb').read()).decode()
    css=open(R+'styles.css',encoding='utf-8').read()
    face=''.join(l+'\n' for l in css.split('\n') if l.startswith('@font-face{ font-family:LMRoman'))
    face=re.sub(r'url\(fonts/([^)]+)\)',lambda m:f'url("{b(m[1])}")',face)
    ST='LMRoman,Georgia,serif'; kal=lambda x:re.sub(r"'?Kalam'?(\s*,\s*'?Segoe Print'?)?(\s*,\s*cursive)?",ST,x)
    mt=re.search(r'(<script type="__bundler/template">\s*)(.*?)(\s*</script>)',s,re.S); t=json.loads(mt[2])
    kid=set()
    def ff(m):
        if 'Kalam' in m[0]: kid.update(re.findall(r'url\("([^"]+)"\)',m[0])); return ''
        return m[0]
    t=re.sub(r'@font-face \{.*?\}\n?',ff,t,flags=re.S)
    t=t.replace('<style>','<style>'+face+'section h1,section h2{text-wrap:balance}\n',1)
    t=re.sub(r"<script>\s*(?:/\*(?:(?!\*/).)*\*/\s*)?\(function \(\) \{\s*if \(window\.__\w+Retry\).*?</script>\s*",'',t,flags=re.S)  # script d'aperçu, inutile ici : il affichait une barre d'erreur
    t=t.replace('sc-camel-e-v =','e<span>V</span> =').replace('sc-camel-m-a =','m<span>A</span> =')
    head,body=t[:t.index('<section')],t[t.index('<section'):]
    body=kal(body); head=head.replace('Kalam,cursive',ST).replace("'Kalam'",'LMRoman')
    G='linear-gradient(rgba(242,237,225,0.09) 1px,transparent 1px),linear-gradient(90deg,rgba(242,237,225,0.09) 1px,transparent 1px)'
    glow='radial-gradient(ellipse 1500px 760px at 50% 0,rgba(232,164,104,0.14),transparent 70%)'
    body=body.replace('background:#16261f;background-image:'+G+';background-size:96px 96px,96px 96px;','background:#18261f;background-image:'+glow+','+G.replace('0.09','0.045')+';background-size:100% 100%,96px 96px,96px 96px;background-repeat:no-repeat,repeat,repeat;')
    body=body.replace('background:#1d3229;padding:70px','background:#1d3229;background-image:'+glow+';padding:70px')
    body=re.sub(r'<h2 style="',r'<h2 style="color:#f0b57c;',body)
    # numéro de partie et surtitres : italique
    body=re.sub(r'(<div style=")(font-family:LMRoman,Georgia,serif;font-size:(?:30|40|190)px;)',r'\1font-style:italic;\2',body)
    U='A-ZÀÂÇÉÈÊËÎÏÔÙÛŒ'
    def cap(m):
        x=m[1]
        if not [w for w in re.findall('['+U+']{5,}',x) if w!='VSEPR']: return m[0]
        x=re.sub('(?<![₀-₉'+U+'])['+U+"]+(?![₀-₉⁰-⁹⁺⁻"+U+'])',lambda w:w[0].lower(),x)
        i=re.search('[^\\W\\d_]',x).start(); x=x[:i]+x[i].upper()+x[i+1:]
        return '>'+x.replace(' · modèle',' : modèle').replace(' — ',' : ')+'<'
    body=re.sub('>([^<>]+)<',cap,body)
    body=re.sub(r'(<h[12][^>]*>)(.*?)(</h[12]>)',lambda m:m[1]+m[2].replace(' — ',' : ')+m[3],body,flags=re.S)
    body=body.replace('Spectrophotométrie UV-visible colorées','Spectrophotométrie <span style="white-space:nowrap">UV-visible</span>'); head=head.replace('Spectrophotométrie UV-visible colorées','Spectrophotométrie UV-visible')
    t=re.sub(r'(<title>Chapitre \w+) — (.*?) — Diapos de cours — (.*?)</title>',r'\1. \2 (\3)</title>',head)+body
    tj=json.dumps(t,ensure_ascii=False).replace('</','<\\u002F')
    s=s[:mt.start(2)]+tj+s[mt.end(2):]
    mm=re.search(r'(<script type="__bundler/manifest">\s*)(.*?)(\s*</script>)',s,re.S); M=json.loads(mm[2]); n=0
    for k in kid: M.pop(k,None)
    for k,v in M.items():
        if 'javascript' not in v.get('mime',''): continue
        d=base64.b64decode(v['data']); d=gzip.decompress(d) if v.get('compressed') else d; x=d.decode()
        if 'Kalam' in x or (jsfile and '/* 3b. Bilan de puissance' in x):
            if jsfile and '/* 3b. Bilan de puissance' in x: x=open(jsfile,encoding='utf-8').read()
            
            if 'const CH1K = (' in x: x=re.sub(r'(?m)^(?:const|let) ','var ',x)  # script lancé deux fois : pas de redéclaration
            n+=1; x=kal(x).replace('d.res, { "font-size": 36 }','d.res, { "font-size": d.res.indexOf("\\n") < 0 && d.res.length > 12 ? 31 : 36 }').encode(); v['data']=base64.b64encode(gzip.compress(x) if v.get('compressed') else x).decode()
    s=s[:mm.start(2)]+json.dumps(M)+s[mm.end(2):]
    s=s.replace('Kalam, cursive','Georgia,serif').replace('Kalam,cursive','Georgia,serif')
    open(dst,'w',encoding='utf-8').write(s); print(len(kid),'polices retirées',n,'scripts',len(s)//1024,'Ko', 'Kalam restant',s.count('Kalam'))
if __name__=='__main__': restyle(sys.argv[1],sys.argv[2])
