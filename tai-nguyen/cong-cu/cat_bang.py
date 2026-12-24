# Cắt bảng 4x4 nền trắng thành từng hình nền trong suốt, giữ nguyên tỉ lệ 1:1.
# python cat_bang.py <anh> <thu-muc-ra> <ten1,ten2,...> <khungW> <khungH> <neoX> <chanY> [tuy-chon json]
import sys,os,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
src_p,out,names,FW,FH,AX,FY=sys.argv[1:8]; opt=json.loads(sys.argv[8]) if len(sys.argv)>8 else {}
names=names.split(','); FW,FH,AX,FY=map(int,(FW,FH,AX,FY)); os.makedirs(out,exist_ok=True)
src=np.array(Image.open(src_p).convert('RGB')).astype(np.float32); H,W,_=src.shape
R=opt.get('hang',4); C=opt.get('cot',4); T=opt.get('nguong',232)
near=src.min(2)>=T; lab,n=nd.label(near)
border=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}; bg=np.isin(lab,list(border))
# lỗ hở trắng nằm trong dáng: chỉ mở khi được nêu tên (điểm nằm trong lỗ)
cnt=np.bincount(lab.ravel(),minlength=n+1); mo=set()
for q in opt.get('lo',[]):
    x,y=q[0],q[1]; r=q[2] if len(q)>2 else 14
    ids=set(np.unique(lab[max(0,y-r):y+r+1,max(0,x-r):x+r+1]))-{0}-border
    ids={k for k in ids if cnt[k]<=opt.get('loToiDa',400)}
    if not ids: print('  ! khong thay lo quanh',(x,y))
    mo|=ids
if mo: bg|=np.isin(lab,list(mo)); print('mo',len(mo),'khe ho nen')
sz=nd.sum(near,lab,range(1,n+1)); ob=nd.find_objects(lab)
inner=[(int(sz[k-1]),ob[k-1][1].start,ob[k-1][0].start,ob[k-1][1].stop,ob[k-1][0].stop) for k in range(1,n+1) if k not in border and not bg[lab==k].any() and sz[k-1]>=opt.get('baoLo',60)]
print('vung trang kin con giu (dt,x0,y0,x1,y1):',sorted(inner,reverse=True)[:40])
fg=~bg; d=nd.distance_transform_edt(fg); core=d>2.5
idx=nd.distance_transform_edt(~core,return_distances=False,return_indices=True); inn=src[idx[0],idx[1]]
lum=lambda c:(c*np.array([.299,.587,.114],np.float32)).sum(-1)
edge=fg&(d<=2.5); a=np.where(bg,0,1).astype(np.float32); li=np.minimum(lum(inn),90)
mix=np.clip((255-lum(src))/(255-li),0,1); a[edge]=mix[edge]
rgb=src.copy(); est=np.clip((src-(1-a[...,None])*255)/np.maximum(a[...,None],.05),0,255); rgb[edge]=est[edge]; a[a<.12]=0
comp,m=nd.label(a>0,np.ones((3,3))); cs=nd.sum(a>0,comp,range(1,m+1)); ob=nd.find_objects(comp)
own=np.zeros(m+1,int)-1; big={}
for i in range(m):
    if cs[i]<opt.get('bui',14): continue
    s=ob[i]; cy=(s[0].start+s[0].stop)/2; cx=(s[1].start+s[1].stop)/2
    own[i+1]=min(R-1,int(cy//(H/R)))*C+min(C-1,int(cx//(W/C)))
for x,y,k in opt.get('gan',[]):   # gán tay một mảnh vào ô k
    c=comp[y,x];
    if c: own[c]=k
    else: print('  ! gan sai',(x,y,k))
cell=own[comp]; info={}
for k,nm in enumerate(names):
    if not nm or nm=='-': continue
    mk=cell==k
    if not mk.any(): print('  ! o trong',nm); continue
    ys=np.where(mk.any(1))[0]; xs=np.where(mk.any(0))[0]; y0,y1,x0,x1=ys[0],ys[-1]+1,xs[0],xs[-1]+1; w,h=x1-x0,y1-y0
    al=(a*mk)[y0:y1,x0:x1]; im=np.dstack([rgb[y0:y1,x0:x1],al*255]); im[al==0]=0
    body=nd.label(mk,np.ones((3,3)))[0]; bs=np.bincount(body.ravel()); bs[0]=0; main=body==bs.argmax()
    my=np.where(main.any(1))[0]; mx=np.where(main.any(0))[0]
    foot=np.where(main[max(0,my[-1]-14):my[-1]+1].any(0))[0]; fc=(foot[0]+foot[-1]+1)/2; mc=(mx[0]+mx[-1]+1)/2
    mode=opt.get('neo',{}).get(nm,opt.get('neoChung','chan')); ax=fc if mode=='chan' else mc
    lift=opt.get('nhac',{}).get(nm,0); by=(my[-1]+1) if mode!='day' else y1
    X=int(round(AX-(ax-x0))); Y=int(round(FY-(by-y0)-lift))
    X2=min(max(X,1),FW-w-1) if w<=FW-2 else X; Y2=min(max(Y,1),FH-h-1) if h<=FH-2 else Y
    if w>FW-2 or h>FH-2: print('  ! to hon khung',nm,w,h)
    cv=np.zeros((FH,FW,4),np.float32); sx0=max(0,-X2); sy0=max(0,-Y2); ww=min(w-sx0,FW-max(X2,0)); hh=min(h-sy0,FH-max(Y2,0))
    cv[max(Y2,0):max(Y2,0)+hh,max(X2,0):max(X2,0)+ww]=im[sy0:sy0+hh,sx0:sx0+ww]
    Image.fromarray(np.clip(cv,0,255).round().astype(np.uint8)).save(f'{out}/{nm}.png',optimize=True)
    info[nm]=dict(rong=int(w),cao=int(h),lechNeo=int(X2-X),lechChan=int(Y2-Y))
print(json.dumps(info,ensure_ascii=False))
