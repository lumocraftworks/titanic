"""Recess the clear run of profile marks from the study 244 sightline survey."""
import json
from math import cos, sin, tau
from pathlib import Path
from fittings import Parts
from skin import zone

def rise469(deck,s,face):
    # A shallow upward splay at the inner mouth only, in metres.
    return .010 if deck=='G' and face==8.563 and s in (3.60,6.15) else 0

def collars(q,skin,register,sheer):
    marks=json.loads(Path(__file__).with_name('ports244.json').read_text())
    # The starboard hospital lining stands beyond the original 1 m survey
    # depth. Study 288 releases 150.55 m after relocating the ward
    # divider. Keep the original survey as evidence.
    medical={138.65,140.50,142.30,144.15,145.95,146.90,148.70,150.55,152.35,154.20}
    # 449. Read each side separately. Use the inner face of the stepped
    # watch and washroom lining, not the outer hull or the old room box.
    watches={}
    for k in (-1,1):
        for face,stations in (
            (3.163,(-24.70,-23.45,-22.10 if k<0 else -22.05)),
            (4.073,(-20,-18.65,-16.60)),
            (5.753,(-14.55 if k<0 else -14.50,-12.35,-10.85 if k<0 else -10.80,-9.30))
        ):
            for station in stations:watches[k,station]=face
    # 461. Leave the third-class stairs and possible outboard cabins
    # alone. Only join marks opposite a fitted E Deck room lining.
    seamen={}
    for k,face,stations in (
        (-1,8.363,(-3.95,-3.10,-1.45)),
        (-1,8.643,(.25,2.75,4.45)),
        (1,8.643,(.25,1.95,3.60,4.45)),
        (-1,9.903,(7.05,8.90)),
        (1,9.903,(7.10,8.90)),
    ):
        for station in stations:seamen[k,station]=face
    # 453. The hatch flanks have unequal runs and two larger low lights.
    # Keep each recorded diameter and height on its own side.
    firemen={
        -1:{-20.70:.23,-18.65:.22,-16.60:.23,-14.55:.22,-13.15:.36,
            -12.35:.23,-10.85:.23,-9.30:.23},
        1:{-20.70:.23,-18.65:.23,-16.60:.23,-14.50:.23,-13.85:.23,
           -13.10:.35,-12.35:.23,-10.85:.23,-10.05:.23}
    }
    # 457. Seven G lights per side. The landing and wash places share
    # the hatch flank's lining, but the forward wall is farther inboard.
    lower_crew={
        -1:{-20.70:.23,-18.65:.22,-16.60:.23,-14.55:.22,
            -12.35:.23,-10.85:.23,-9.30:.23},
        1:{-20.70:.23,-18.65:.23,-16.60:.23,-14.50:.23,
           -12.35:.23,-10.85:.23,-10.05:.23}
    }
    # 465. Individual stations grouped by the actual F cabin lining.
    # The mail stair flank at 13.50 shares the starboard cabin wall.
    cabins={}
    for k,face,marks_at_face in (
        (-1,7.553,((.25,.22),(1.90,.22),(4.45,.23),(6.15,.25))),
        ( 1,7.643,((.25,.23),(1.95,.23),(4.45,.23),(6.15,.25))),
        (-1,9.523,((8,.25),)),
        ( 1,9.603,((8,.25),(10.75,.25),(11.65,.25),(13.50,.25))),
        (-1,10.893,((19.85,.25),(21.70,.25))),
    ):
        for station,diameter in marks_at_face: cabins[k,station]=(face,diameter)
    # 469. No. 2 accommodation followed by first-class baggage.
    lower_cabins={
        -1:{.25,1.90,3.60,6.15,8.00,9.80},
        1:{.25,1.95,3.60,6.15,10.75}
    }
    # 473. Keep the low double-crescent symbols at 14.40 under review.
    # Signed mouth offsets in metres, positive aft. The post room
    # return and the port washstand would overlap concentric rims.
    court={
        (-1,13.45):(9.883,.22,0), (1,13.50):(9.603,.22,0),
        (1,15.30):(10.123,.23,.100), (-1,15.30):(9.883,.22,0),
        (-1,18.95):(10.373,.22,0), (-1,20.80):(10.373,.22,-.060),
        (1,20.80):(10.123,.22,0)
    }
    # 476. The new outer rooms have three existing profile marks.
    # The fourth at -6.25 starboard already opens into the landing.
    forward_rooms={(1,-8.55):5.883,(-1,-7.80):6.443,(-1,-6.25):6.443}
    # 477. Pair only the ordinary circles. The low double-crescent
    # marks at 196.85 and 196.90 are unresolved. Align both F mouths
    # at 197.760 to clear the washstand rails without shifting glass.
    stern={}
    for k in (-1,1):
        for deck,wide,narrow,d in [('F',6.833,5.903,.25),('G',5.953,5.003,.23)]:
            stbd=deck=='F' and k>0
            stern[deck,k,196]=(wide,d,0)
            stern[deck,k,197.70 if stbd else 197.65]=(wide,d,(.060 if stbd else .110) if deck=='F' else 0)
            stern[deck,k,199.35]=(narrow,d,0)
            stern[deck,k,201.05 if stbd else 201]=(narrow,d,0)
    # 485. Match only ordinary circles. The low, double-crescent
    # symbol at -2.25 remains uncut, like the pair at 14.40.
    # 497. All seventeen forward F room and passage liners now run square.
    room_lights={(atlas[0],k,t):(face,diameter/1000,offset)
                 for study in (485,497,505,509,513)
                 for _,k,t,diameter,face,atlas,_,offset in
                 json.loads(Path(__file__).with_name(f'ports{study}.json').read_text())}
    assert len(room_lights)==51
    prepared=[]
    for row in marks:
        hand,s,z,d,band,note=row
        if note not in ('clear','lining13.463'):continue
        face=13.463 if note=='lining13.463' else None
        if hand==1 and band=='D' and s in medical:
            assert note=='clear'
            face=12.865
        # Study 433. The 1 m survey stopped short of the R36-133…136 lining.
        if hand==1 and band=='E' and s in (38.15,40.0,40.90,42.75,44.55,46.40):
            assert note=='clear'
            face=12.313
        if band=='E' and (hand,s) in watches:
            assert note=='clear' and d==.25
            face=watches.pop((hand,s))
        if band=='E' and (hand,s) in seamen:
            assert note=='clear' and d==.30
            face=seamen.pop((hand,s))
        if band=='F' and (hand,s) in cabins:
            face,expected=cabins.pop((hand,s))
            assert note=='clear' and d==expected
        if band=='G' and s in lower_cabins[hand]:
            lower_cabins[hand].remove(s)
            assert note=='clear' and d==(.22 if hand<0 else .23)
            # 481. Outboard No. 2 rooms, then the transverse spur
            # and after pair, followed by the existing baggage rooms.
            face=8.013 if s<2.85 else 8.563 if s<6.56 else 8.983
        for deck,schedule,forward in [('F',firemen,3.843),('G',lower_crew,3.353)]:
            if band==deck and s in schedule[hand]:
                expected=schedule[hand].pop(s)
                assert note=='clear' and d==expected
                face=forward if s< -16.27 else 4.633
        if band=='G' and (hand,s) in forward_rooms:
            face=forward_rooms.pop((hand,s))
            assert note=='clear' and d==.23
        if (band,hand,s) in room_lights:
            face,expected,aft=room_lights.pop((band,hand,s))
            assert note=='clear' and d==expected
            prepared.append(row+[face,.383*d,aft])
        elif (band,hand,s) in stern:
            face,expected,aft=stern.pop((band,hand,s))
            assert note=='clear' and d==expected
            prepared.append(row+[face,.383*d,aft])
        elif band=='G' and (hand,s) in court:
            face,expected,aft=court.pop((hand,s))
            assert note=='clear' and d==expected
            prepared.append(row+[face,.383*d,aft])
        else:
            prepared.append(row+[face])
    assert not forward_rooms,forward_rooms
    assert not room_lights,room_lights
    assert not stern,stern
    assert not court,court
    assert not watches,watches
    assert not seamen,seamen
    assert not cabins,cabins
    assert not any(lower_cabins.values()),lower_cabins
    assert not any(firemen.values()),firemen
    assert not any(lower_crew.values()),lower_crew
    assert sum(r[6]==12.313 for r in prepared)==6
    assert sum(r[6]==12.865 for r in prepared)==13
    holes=make(q,skin,register,sheer,prepared)
    assert len(holes)==530,len(holes)
    # Apply offsets only to the lining. The loft keeps its original cut.
    offsets={}
    for hole,row in zip(holes,prepared):
        shift=row[8] if len(row)>8 else 0
        lift=rise469(row[4],hole[1],hole[4])
        if shift or lift:offsets[hole]=(shift,lift)
    assert len(offsets)==12
    return holes,offsets

def make(q,skin,register,sheer,marks):
    holes=[]
    for hand,s,z,D,deck,review,face,*limit in marks:
        # The review stores the measured pane centre. Recover the precise
        # drawing datum independently so rounding cannot move the sleeve.
        ports=register['port' if hand<0 else 'starboard']['ports']
        [(u,h,d)]=[(u,h,d) for u,h,d in ports if u==s and abs(sheer(u)+h-z)<.002 and abs(d-D)<.001]
        z=sheer(s)+h
        r=d*(.31 if d>.60 else .383)
        if limit:r=min(r,limit[0])
        # Studies 250–251. Splay the inboard mouth only, in station metres.
        # Parts uses a local axis facing forward on starboard.
        shift=-hand*limit[1] if len(limit)>1 else 0
        assert not shift or face is not None
        assert z-r>q.water
        holes.append((hand,s,z,r,face))
        # Stream the interior sleeve and lip by deck. Let each sample
        # follow the hull even on the sharply curved forward runs.
        part=Parts(skin.batches,'Port244.'+deck,zone(s),(0,s,z),(0,-hand))
        # Inscribe the visible sleeve inside the coarse structural cut.
        # Its outer lip hides the corners without changing the loft budget.
        lift=rise469(deck,s,face)
        n=24
        bore=r*cos(tau/16)
        def back(u,v):
            return -face+.008 if face else -skin.x(s-hand*u,z+v)+.036
        sleeve,lip=[],[]
        for i in range(n):
            u,v=cos(i*tau/n),sin(i*tau/n)
            x=skin.x(s-hand*bore*u,z+bore*v)
            edge=(shift+bore*u,back(bore*u,bore*v),bore*v+lift)
            sleeve.extend([(bore*u,-x-.03,bore*v),edge])
            lip.extend([edge,(shift+1.14*r*u,back(1.14*r*u,1.14*r*v),1.14*r*v+lift)])
        strip=[(i,i+1,(i+3)%(2*n),(i+2)%(2*n)) for i in range(0,2*n,2)]
        part.add('iron',sleeve,strip,True)
        part.add('buff',lip,strip,True)
        # Seat the hinge ends and fasteners against the local lining,
        # even where the side slopes sharply near the ends of the ship.
        part.name='Detail.Port244.'+deck
        tips=[(shift+u,back(u,r)+.006,r+lift) for u in (-.39*r,.39*r)]
        part.rod('iron',*tips,min(.014,r*.125),True,8)
        for sign in [-1,1]:
            u=sign*r*1.04
            y=back(u,0)
            part.box('buff',shift+u,y+.009,lift-.023,.021,.026,.046,True)
            part.rod('iron',(shift+u,y+.02,lift),(shift+u,y+.028,lift),.007,True,6)
    return holes


def splayed(q,skin,register,sheer,rows):
    # Follow the actual sleeve axis through both faces of the lining.
    # The outer steel cut remains centred on the profile station.
    from ports237 import subtract
    holes=make(q,skin,register,sheer,rows)
    lined=[]
    for (k,s,z,r,face),row in zip(holes,rows):
        offset=row[8]
        slope=-offset/(skin.x(s,z)+.030-face+.008)
        lined.append((k,s+offset+slope*.008,z,r,face,slope))
    v,f=skin.batches['shell','chalk']
    f[:]=[p for p,_ in subtract(v,[(p,False) for p in f],lined,segments=12)]
    return holes
