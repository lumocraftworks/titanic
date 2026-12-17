"""F Deck linen spaces. Comparative layout and inferred equipment in study 167."""
from fittings import Parts
from skin import zone

def fit(w):
    assert w.hand==-1 and w.k=='f'
    def level(x,s):
        return w.deck(x,s,w.k)+w.z(s)-w.q.levels[w.k]

    def unit(kind,offset,s,width,length,top):
        x=w.x(offset)
        a,b=(38.82,47.35) if kind=='Drying' else (47.35,55.88)
        assert a+.051<s-length/2 and s+length/2<b-.051
        assert 6+.051<offset-width/2 and offset+width/2<12.82-.051
        w.nav.setdefault('linen167',[]).append([w.k,x,s,width,length,kind])
        w.nav['obstacles'].append([w.k,s-length/2,s+length/2,x-width/2,x+width/2])
        # Local u increases aft, v points inboard. Keep rails horizontal and
        # meet the actual camber and passage grade under each separate post.
        z=level(x,s)
        t=Parts(w.batches,'Linen'+kind+'167',zone(s),(x,s,z),(0,1))
        U,V=length/2-.065,width/2-.065
        for i in (-1,1):
            for j in (-1,1):
                u,v=i*U,j*V
                foot=level(x+v,s+u)-z
                t.box('iron',u,v,foot-.002,.093,.093,.025,True)
                t.box('deck',u,v,foot+.019,.058,.058,top-foot-.019,True)
                t.box('iron',u,v,foot+.023,.067,.067,.046,True)
                t.box('deck',u,v,top-.036,.072,.072,.042,True)
        return t,U,V

    # Trial freestanding clothes horses. No heat source, fan or belt drive inferred.
    for s in (41.20,44.97):
        t,U,V=unit('Drying',10.32,s,3.22,1.48,1.91)
        for j in (-1,1):
            v=j*V
            for z in (.175,1.785):
                t.box('deck',0,v,z,2*U,.056,.076,True)
            t.girder('deck',(-U,v,.22),(U,v,1.812),.034,.038,True)
            t.box('deck',j*U,0,.183,.055,2*V,.061,True)
            t.girder('deck',(U,j*V,.75),(U,j*(V-.51),.22),.037,.037,True)
        for index in range(-3,4):
            u=index*.194
            t.rod('deck',(u,-V,1.823),(u,V,1.823),.022,True,12)
            for j in (-1,1):
                t.rod('iron',(u,j*(V-.055),1.823),(u,j*(V-.026),1.823),.029,True,12)

    # Two shelf units in the part marked LINEN. A clear lane runs behind both.
    for s in (52.08,54.60):
        t,U,V=unit('Shelf',11.42,s,.68,1.94,1.96)
        for i in range(5):
            z=.16+i*.42
            t.box('deck',0,0,z,2*U+.04,2*V+.03,.036,True)
            t.box('deck',0,V,z+.029,2*U,.029,.049,True)
            t.box('deck',0,-V,z+.028,2*U,.026,.082,True)
            for j in (-1,1):
                t.box('deck',j*U,0,z-.041,.042,2*V,.043,True)
        t.girder('deck',(-U,-V,.235),(U,-V,1.89),.039,.04,True)

    # Separate return bins in the narrower SOILED LINEN strip.
    for offset in (8.55,10.92):
        t,U,V=unit('Bin',offset,49.32,1.12,.94,.91)
        t.box('deck',0,0,.115,2*U+.036,2*V+.036,.038,True)
        for j in (-1,1):
            for i in range(7):
                z=.153+i*.101
                t.box('deck',j*U,0,z,.026,2*V,.09,True)
                t.box('deck',0,j*V,z,2*U,.026,.09,True)
            t.box('deck',j*U,0,.858,.049,2*V,.049,True)
            t.box('deck',0,j*V,.858,2*U,.049,.049,True)
            t.rod('iron',(j*(U+.047),-.112,.795),(j*(U+.047),.112,.795),.011,True,10)
            for v in (-.109,.109):
                t.rod('iron',(j*U,v,.795),(j*(U+.047),v,.795),.011,True)
