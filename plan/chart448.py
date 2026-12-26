"""Fitted E watch returns, hatch projection and spiral landing."""
WATCH='Inquiry · comparative E · watch boundaries and doors fitted'
WASH='Comparative E · crew wash place inferred · fittings and door estimated'

def register(nav,byid,links,spaces,add,fit):
    def reflect(j,a,b,l,r):
        return (a,b,*sorted((j*l,j*r)))
    def reserve(n,kind,name,box,*returns,grade=WATCH):
        key=f'E{n}'
        add('E',*box,kind,name)
        assert spaces[-1]['id']==key
        byid[key]=spaces[-1]
        if returns:fit(n,box,*returns,deck='E')
        byid[key]['grade']=grade
    def edge(n,name,left,right,s,x,width=.86,kind='door',grade=WATCH):
        if n==len(links)+1:links.append(dict(id=f'X{n}'))
        entry=links[n-1]
        assert entry['id']==f'X{n}'
        entry.update(name=name,kind=kind,spaces=[left,right],points=[['E',s,x,'E']],width=width,grade=grade)
    a,h=nav['peak445']
    fit(2,(a,-21.65,-h,h),deck='E')
    byid['E002']['grade']=WATCH
    for n,j in [(3,-1),(4,1)]:
        fit(n,reflect(j,-16.27,-11.73,3.69,5.79),
            reflect(j,-21.65,-16.45,.67,4.11),reflect(j,-16.45,-16.27,3.28,4.11),
            reflect(j,-16.27,-14.35,3.28,3.69),deck='E')
        byid[f'E00{n}']['grade']=WATCH
    reserve(113,'V','No. 1 hatch clearance',(-15.73,-11.73,-2.25,2.25),
            grade='No. 1 hatch · vertical clearance fitted')
    reserve(114,'R','Forward trimmers’ passage',(-21.65,-16.45,-.67,.67),(-16.45,-15.73,-3.28,3.28))
    for j,n,side in [(-1,115,'Port'),(1,116,'Starboard')]:
        reserve(n,'R',side+' hatch passage',reflect(j,-15.73,-14.35,2.25,3.28),reflect(j,-14.35,-11.73,2.25,3.69))
    reserve(117,'R','Firemen’s spiral landing',(-11.73,-9.12,-3.69,3.69))
    for n,row in enumerate(nav['lowerRooms'][331:333],118):
        k,a,b,l,r,label=row
        assert k=='E' and label.endswith('crew wash place')
        reserve(n,'S',label.split(' · ')[1],(a,b,l,r),grade=WASH)
    # Keep each established hatch and spiral identifier at the same point.
    for n in (121,237,238,250,251):
        old=links[n-1]
        assert old['id']==f'X{n}'
        old['spaces']=list(dict.fromkeys(('E113' if n==121 else 'E117') if key in ('E003','E004') else key for key in old['spaces']))
    edge(1067,byid['E002']['name'],'E002','E114',-21.65,0)
    for i,j in enumerate((-1,1)):
        key=f'E00{3+i}'
        edge(1783+i,byid[key]['name'],key,f'E{115+i}',-12.695,j*3.69)
    for i,j in enumerate((-1,1)):
        key=f'E{115+i}'
        edge(1785+i,byid[key]['name']+' to spirals',key,'E117',-11.73,j*2.93,1.366,'open edge')
    edge(1787,'Port turn to forward trimmers','E114','E115',-15.73,-2.93,.956,'open edge')
    for i,j in enumerate((-1,1)):
        key=f'E{118+i}'
        edge(1788+i,byid[key]['name'],'E117',key,-11.14,j*3.69,grade=WASH)
