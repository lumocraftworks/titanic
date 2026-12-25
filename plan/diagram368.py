"""Draw the inboard D cabins, cargo extents and boundary registration."""
import json
from pathlib import Path

root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
q=json.loads((root/'exterior/controls.json').read_text())
hatches=[row for row in nav['cargo37'] if row[0] in (5,6)]
u,v=hatches[0][7],hatches[1][6]
centre=round((u+v)/2,2)
scale=79
ink='#17394a'
passage='#c9e6e2'
orange='#ae4f1d'
grey='#e3e9eb'
out=['''<svg xmlns="http://www.w3.org/2000/svg" width="1210" height="800" viewBox="0 0 1210 800" role="img">
<title>D Deck · Inboard cabins and the stepped after boundary</title>
<rect width="1210" height="800" fill="#fcfaf4"/>
<style>text {font-family:Arial,sans-serif;fill:#17394a;font-size:16px}.heading {font-size:25px;font-weight:bold}.tag {font-size:15px;font-weight:bold}.small {font-size:14px}</style>''']
def x(n):return 380+scale*n
def y(n):return 422+scale*(n-centre)
def text(U,V,label,align='middle',key='normal'):
    out.append(f'<text x="{U:.1f}" y="{V:.1f}" text-anchor="{align}" class="{key}">{label}</text>')
def rect(X,Y,w,h,fill,edge='none'):
    out.append(f'<rect x="{X:.1f}" y="{Y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}" stroke="{edge}"/>')
def box(l,r,a,b,color,edge='none'):
    rect(x(l),y(a),scale*(r-l),scale*(b-a),color,edge)
def line(l,r,s,c,w):
    out.append(f'<path d="M{x(l):.1f} {y(s):.1f} H{x(r):.1f}" stroke="{c}" stroke-width="{w}"/>')
text(44,48,'D Deck   /   Four rooms between the hatch trunks','start','heading')
text(1165,46,'PORT     ·     BOW ↑     ·     STARBOARD','end','tag')
text(380,91,'FITTED PLAN     /     SCALE IN METRES','middle','tag')
box(-4.2,4.2,centre-.40,centre+.40,passage)
for l,r in [(-4.2,-2.90),(2.90,4.2)]:box(l,r,centre-3.70,centre+3.70,passage)
for sign,num in [(-1,5),(1,6)]:
    a,b=sorted((u if sign<0 else v,centre+sign*3.70))
    box(-2.7432,2.7432,a,b,'#ebdec8',ink)
    text(x(0),y((a+b)/2)+5,f'NO. {num}     /     PROJECTED HATCH','middle','tag')
    a,b=sorted((u if sign<0 else v,centre+sign*.4))
    box(.04,.86,a,b,grey)
    text(x(.45),y((a+b)/2)+6,'?','middle','heading')
for label,a,b,l,r in nav['rooms368']:
    box(l,r,a,b,'#fff',ink)
    text(x(-1.45 if l<0 else 2.25),y((a+b)/2)+5,'4' if l<0 else '2','middle','heading')
for _,kind,X,S,w,d,_ in nav['fit368']:
    box(X-w/2,X+w/2,S-d/2,S+d/2,'#557989' if kind=='Pair' else '#a4d5c9',ink)
for d in nav['leaves']:
    if d.get('study')!=368:continue
    line(d['x']-d['w']/2,d['x']+d['w']/2,d['s'],orange,5)
text(x(0),y(centre)+6,'←     Cross passage     /     193.43 m     →')
line(-4.2,-2.2,centre+4.05,ink,4)
text(x(-3.2),y(centre+4.05)+23,'2 m')
text(710,751,'Numbers give modeled sleeping places','end','small')
text(710,771,'?   Unidentified enclosed strip','end','small')
text(765,92,'HOW TO READ THE FIT','start','tag')
for j,(color,label) in enumerate([(passage,'Alley or cross passage'),(orange,'Opening with working door'),('#557989','Two stacked berths'),('#a4d5c9','Washstand against the end wall')]):
    rect(766,120+j*31,24,14,color)
    text(807,133+j*31,label,'start')
text(765,285,'AFTER LIMITS     /     STATIONS IN METRES','start','tag')
text(765,315,'Frame projection and current model','start')
for j,(title,col,fit) in enumerate([('Outboard sanitary rooms',828,hatches[1][7]),('Third-class entrance hall',790,q['lower']['aftRooms'][0])]):
    station=q['frameZero']+(3405.69-col)*.9144/22.08461
    baseline=380+j*119
    text(765,baseline-17,title,'start','tag')
    for i,(color,value) in enumerate([(orange,station),('#557989',fit)]):
        width=(value-198)*85
        rect(765,baseline+i*25,width,12,color)
        text(775+width,baseline+12+i*25,f'{value:.2f}','start','small')
text(765,583,'Orange   /   plate      •      Blue   /   model','start','small')
text(765,612,'Bar lengths measured from station 198.00 m.','start','small')
text(765,662,'The bath end and the hall are different features.','start')
text(765,687,'Shifting the entire after row to the hall would','start')
text(765,712,'erase the stepped arrangement. Both limits','start')
text(765,737,'remain provisional.','start')
(root/'docs/plan-368.svg').write_text('\n'.join(out+['</svg>','']))
