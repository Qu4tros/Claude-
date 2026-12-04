import struct, zipfile, sys
def u16s(s):
    b=s.encode('utf-16-le'); return struct.pack('<H',len(s))+b+b'\0\0'
def strpool(strs):
    data=b''; offs=[]
    for s in strs: offs.append(len(data)); data+=u16s(s)
    while len(data)%4: data+=b'\0'
    hdr=28; start=hdr+4*len(strs)
    body=b''.join(struct.pack('<I',o) for o in offs)+data
    return struct.pack('<HHIIIIII',1,hdr,hdr+len(body),len(strs),0,0,start,0)+body
ANDROID='http://schemas.android.com/apk/res/android'
IDS={'label':0x01010001,'icon':0x01010002,'name':0x01010003,'exported':0x01010010,'screenOrientation':0x0101001e,'configChanges':0x0101001f,
 'minSdkVersion':0x0101020c,'versionCode':0x0101021b,'versionName':0x0101021c,'targetSdkVersion':0x01010270,'hardwareAccelerated':0x010102d3}
attrnames=list(IDS)
strs=attrnames+['android',ANDROID,'manifest','package','com.lojistik.imparatorluk','1.0','uses-sdk','application','Lojistik İmparatorluğu','activity','.MainActivity',
 'com.lojistik.imparatorluk.MainActivity','uses-permission','android.permission.POST_NOTIFICATIONS','android.permission.INTERNET','receiver','com.lojistik.imparatorluk.NotifReceiver','7.1','intent-filter','action','android.intent.action.MAIN','category','android.intent.category.LAUNCHER']
si=lambda s:strs.index(s)
NS=si(ANDROID)
def A(name,typ,data,raw=None,ns=True):
    return (IDS.get(name,0),struct.pack('<iiiHBBI',NS if ns else -1,si(name),si(raw) if raw is not None else -1,8,0,typ,data))
STR,INT,BOOL,REF=0x03,0x10,0x12,0x01
def start(tag,attrs):
    attrs=sorted(attrs,key=lambda a:(a[0]==0,a[0]))
    body=struct.pack('<iiHHHHHH',-1,si(tag),0x14,0x14,len(attrs),0,0,0)+b''.join(a[1] for a in attrs)
    return struct.pack('<HHIIi',0x102,16,16+len(body),1,-1)+body
def end(tag): return struct.pack('<HHIIiii',0x103,16,24,1,-1,-1,si(tag))
x=b''
x+=struct.pack('<HHIIiii',0x100,16,24,1,-1,si('android'),NS)
x+=start('manifest',[A('versionCode',INT,9),A('versionName',STR,si('7.1'),'7.1'),A('package',STR,si('com.lojistik.imparatorluk'),'com.lojistik.imparatorluk',ns=False)])
x+=start('uses-sdk',[A('minSdkVersion',INT,24),A('targetSdkVersion',INT,34)])+end('uses-sdk')
x+=start('uses-permission',[A('name',STR,si('android.permission.POST_NOTIFICATIONS'),'android.permission.POST_NOTIFICATIONS')])+end('uses-permission')
x+=start('uses-permission',[A('name',STR,si('android.permission.INTERNET'),'android.permission.INTERNET')])+end('uses-permission')
x+=start('application',[A('label',STR,si('Lojistik İmparatorluğu'),'Lojistik İmparatorluğu'),A('icon',REF,0x7f010000),A('hardwareAccelerated',BOOL,0xffffffff)])
x+=start('activity',[A('name',STR,si('com.lojistik.imparatorluk.MainActivity'),'com.lojistik.imparatorluk.MainActivity'),A('exported',BOOL,0xffffffff),A('screenOrientation',INT,6),A('configChanges',INT,0x4a0)])
x+=start('intent-filter',[])
x+=start('action',[A('name',STR,si('android.intent.action.MAIN'),'android.intent.action.MAIN')])+end('action')
x+=start('category',[A('name',STR,si('android.intent.category.LAUNCHER'),'android.intent.category.LAUNCHER')])+end('category')
x+=end('intent-filter')+end('activity')
x+=start('receiver',[A('name',STR,si('com.lojistik.imparatorluk.NotifReceiver'),'com.lojistik.imparatorluk.NotifReceiver'),A('exported',BOOL,0)])+end('receiver')
x+=end('application')+end('manifest')
x+=struct.pack('<HHIIiii',0x101,16,24,1,-1,si('android'),NS)
rmap=struct.pack('<HHI',0x180,8,8+4*len(attrnames))+b''.join(struct.pack('<I',IDS[n]) for n in attrnames)
body=strpool(strs)+rmap+x
manifest=struct.pack('<HHI',3,8,8+len(body))+body
# resources.arsc
gpool=strpool(['res/mipmap/icon.png','res/mipmap/notif.png'])
tpool=strpool(['mipmap']); kpool=strpool(['icon','notif'])
spec=struct.pack('<HHIBBHI',0x202,16,24,1,0,0,2)+struct.pack('<II',0,0)
cfg=struct.pack('<I',64)+b'\0'*60
thdr=8+1+1+2+4+4+64
typ=struct.pack('<HHIBBHII',0x201,thdr,thdr+8+32,1,0,0,2,thdr+8)+cfg+struct.pack('<II',0,16)+struct.pack('<HHI',8,0,0)+struct.pack('<HBBI',8,0,STR,0)+struct.pack('<HHI',8,0,1)+struct.pack('<HBBI',8,0,STR,1)
name='com.lojistik.imparatorluk'.encode('utf-16-le').ljust(256,b'\0')
phdr=288
pk_body=tpool+kpool+spec+typ
pkg=struct.pack('<HHII',0x200,phdr,phdr+len(pk_body),0x7f)+name+struct.pack('<IIIII',phdr,1,phdr+len(tpool),2,0)+pk_body
arsc_body=gpool+pkg
arsc=struct.pack('<HHII',2,12,12+len(arsc_body),1)+arsc_body
out=sys.argv[1]
with zipfile.ZipFile(out,'w') as z:
    def add(n,data,store=False):
        zi=zipfile.ZipInfo(n,(2026,1,1,0,0,0));zi.compress_type=zipfile.ZIP_STORED if store else zipfile.ZIP_DEFLATED
        if store:
            off=z.fp.tell()+30+len(n.encode())
            zi.extra=b'\0'*((4-off%4)%4)
        z.writestr(zi,data)
    add('AndroidManifest.xml',manifest)
    add('resources.arsc',arsc,True)
    add('classes.dex',open('classes.dex','rb').read())
    add('res/mipmap/icon.png',open('icon.png','rb').read(),True)
    add('res/mipmap/notif.png',open('notif.png','rb').read(),True)
    add('assets/index.html',open('../app/assets/index.html','rb').read())
    add('assets/i18n.js',open('../app/assets/i18n.js','rb').read())
    for f in ['game.js','ext_data.js','ext_core.js','ext_ui.js','ext_biz.js','ext_more.js','ext_life.js','ext_games.js','ext_money.js','ext_world2.js','ext_gal.js','ext_map.js','boot.js']: add('assets/'+f,open('../app/assets/'+f,'rb').read())
print('ok')
