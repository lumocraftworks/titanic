"""Index numbered A/B/C accommodation and A reservations by actual schedule."""
import csv,json,re
from collections import Counter
from pathlib import Path
root=Path(__file__).resolve().parents[1]
nav=json.loads((root/'dist/form/routes.json').read_text())
out=root/'docs/spaces'
rows=[]
for r in csv.DictReader((out/'spaces.csv').open()):
    if r['id'] in ('A028','A029','A030'):
        rows.append([r['id'],r['name'],r['fore_m'],r['aft_m'],r['port_bound_m'],r['starboard_bound_m'],
                     '', '', '', '14b · stepped reservation','see numbered entries and study 289'])
for name,a,b,l,r in nav['house289']['rooms']:
    leaf,=[d for d in nav['leaves'] if d.get('study')==289 and d['label']==name]
    rows.append([name,'bedroom',*[round(x,4) for x in [a,b,l,r]],1,'','',
                 '14b fit / empty volume','Bed | Basin | Sofa | Desk | Press | verify individual fit'])
furniture=nav['fit28']+nav['forwardFit']+nav['midFit']
# Optional close-up joinery lives outside forwardFit. Keep a dressing
# table distinct from a writing desk in this register.
furniture += [(n,'Press' if style=='Wardrobe' else style,x,s) for n,style,x,s,*_ in nav['fit392']]
for k in ('forwardCabins','midRooms','parlours','accommodation','suiteRooms'):
    for label,a,b,l,r,*rest in nav[k]:
        if not re.fullmatch('[BC]-[0-9]+( bedroom| sitting room)?',label):continue
        name=label.split()[0]
        use='sitting' if name in ('B-51','B-52','C-55','C-62') else 'bedroom'
        items=Counter(style for n,style,x,s,*_ in furniture if n==name and l<x<r and a<s<b)
        if k=='suiteRooms':items.update(Bed=2,Sofa=1,Basin=1,Table=1,Seat=1)
        if k=='parlours':
            if use=='sitting':items.update(Sofa=1,Table=1)
            else:items.update(Bed=2,Basin=1)
        leaves=sum(d['label']==name for d in nav['leaves'])
        todo=[]
        if not leaves:todo.append('match entrance by position')
        if use=='bedroom':
            for t in ['Bed','Basin','Sofa','Desk','Press']:
                if not items[t]:todo.append(t)
        todo.append('verify individual fit')
        back=next(('cabinet' if back else 'lower only' for n,x,s,back in nav['washstands67'] if n==name),'')
        rows.append([name,use,*[round(x,4) for x in [a,b,l,r]],leaves,
                     ' '.join(f'{t}({items[t]})' for t in sorted(items)),back,
                     '14b fit / comparative fixtures',' | '.join(todo)])
assert len(rows)==len({r[0] for r in rows})==275
with (out/'cabins67.csv').open('w',newline='') as file:
    writer=csv.writer(file,lineterminator='\n')
    writer.writerow('record,use,fore_m,aft_m,port_m,starboard_m,exact_label_leaves,selected_fittings,washstand67,basis,review'.split(','))
    writer.writerows(sorted(rows,key=lambda r:(r[0][0],int(r[0].strip('ABC-')))))
print(Counter(r[1] for r in rows))
