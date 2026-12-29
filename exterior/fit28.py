"""Reversible comparative furniture layouts. See docs/sprint28.md."""
from math import atan2,cos,sin,tau

# Pullman provision is separate from the usual complement.
PULLMAN={1,2,3,4,5,6,45,47,49,50,51,52,53,54,56,58,60,97,103,105,107,109,111,114,116,118,122,124}
SINGLES={40,42,44,46,45,47,49,50,51,52,53,54,56,58,60,124,142}

def places(n):
    if n in [55,62]:return 0
    if n in SINGLES:return 1
    if n<=6 or n==41 or 55<=n<=94 or n in [96,98,100,102,97,103,105,107,109,111,113,114,116,118,120,122]:return 2
    return 3

def study(nav):
    import baths407, baths423
    nav['cabinStarts']=[]
    nav['fit28']=[]
    nav['serviceStarts']=[]
    def pieces(name,a,b,l,r,k):
        # Local +y faces away from the wall. Keep a clear rectangle at
        # every threshold and a turning space at the main entrance.
        access=[]
        for _,s,x,w,label,axis in nav['roomDoors']:
            if a-.001<=s<=b+.001 and l-.001<=x<=r+.001:
                dx=1 if x==l else -1 if x==r else 0
                ds=1 if s==a else -1 if s==b else 0
                access.append((label!=name,x,s,dx,ds))
        access.sort()
        assert access,name
        blocked=[]
        for _,x,s,dx,ds in access:
            blocked.append((x+.47*dx,s+.47*ds,1.04 if dx else .9,1.04 if ds else .9))
        _,x,s,dx,ds=access[0]
        X,S=x+.48*dx,s+.48*ds
        if name=='Starboard Marconi and postal staff':
            # The entrance steps in from the rectangular room envelope.
            nav['serviceStarts'].append([name,5.60,S,-2.72])
        elif name=='Starboard maids and valets station':
            nav['serviceStarts'].append([name,4.85,S,-1.57079632679])
        elif name=='Starboard maids and valets saloon':
            nav['serviceStarts'].append([name,X,127.51,.28])
        elif k=='C':
            nav['cabinStarts'].append([name,X,S,atan2((r+l)/2-X,S-(a+b)/2)])
        else:
            nav['serviceStarts'].append([name,X,S,atan2((r+l)/2-X,S-(a+b)/2)])
        def place(style,length,depth,tall=False):
            edges=[(a,b,-1,0),(a,b,1,0),(l,r,1,1),(l,r,-1,1)]
            special=k=='C' and 55<n<=94 and n!=62
            if special and style=='Bed':edges=edges[2:]+edges[:2]
            for u,v,sign,axis in edges:
                if v-u<length+.20:continue
                low,high=u+.10+length/2,v-.10-length/2
                candidates=[low,high,(u+v)/2]
                if special and style=='Bed' and axis and l>0:candidates[:2]=[high,low]
                if k=='C':candidates.extend(low+i*.1 for i in range(1,int((high-low)*10)+1))
                for t in candidates:
                    if axis:
                        x,s=t,(a+.10+depth/2 if sign<0 else b-.10-depth/2)
                        w,h=length,depth
                    else:
                        x,s=(l+.10+depth/2 if sign>0 else r-.10-depth/2),t
                        w,h=depth,length
                    if x-w/2<l+.09 or x+w/2>r-.09 or s-h/2<a+.09 or s+h/2>b-.09:continue
                    if any(abs(x-u)<(w+W)/2+.053 and abs(s-v)<(h+H)/2+.035 for u,v,W,H in blocked):continue
                    if tall and abs(x)+w/2>12.15 and any(abs(o['s']-s)<h/2+.4 and o['hand']*x>0 for o in nav['cabinLights']):continue
                    if abs(x-X)<w/2+.30 and abs(s-S)<h/2+.30:continue
                    blocked.append((x,s,w,h))
                    nav['fit28'].append([name,style,x,s,w,h,sign,axis])
                    nav['obstacles'].append(['C',s-h/2,s+h/2,x-w/2,x+w/2])
                    return True
            return False
        def fixed(style,x,s,w,h,sign,axis,*,aft=None):
            nav['fit28'].append([name,style,x,s,w,h,sign,axis])
            nav['obstacles'].append(['C',s-h/2,s+(h/2 if aft is None else aft),x-w/2,x+w/2])
        if name=='Starboard surgery':
            # Restore the landing. Keep the desk, bed and seat beside
            # the outer wall. Move the press and basin into the surgery.
            fixed('Desk',13.19,152.59,.56,1.14,-1,0)
            fixed('Seat',13.225,157.455,.49,.49,-1,0)
            fixed('Press',10.11,152.52,.51,.79,1,0)
            fixed('Bed',13.05,154.86,.84,1.97,-1,0)
            fixed('Basin',10.10,153.66,.44,.64,1,0)
            return
        if name in baths423.FITS:
            fixed(*baths423.FITS[name])
            return
        if name in baths407.FITS:
            fixed(*baths407.FITS[name])
            return
        # 396. The service room beside this narrow pantry keeps one press.
        if name=='Starboard pantry':
            fixed('Press',3.655,b-.42,.51,.64,1,0)
            fixed('Basin',3.625,a+.44,.45,.68,1,0)
            fixed('Desk',5.14,b-.405,1.42,.61,1,1)
            return
        if name=='Starboard Marconi and postal staff':
            # Shared dining, opposing settees and an end chair. The table
            # uses the same geometry as the adjoining staff saloon.
            fixed('Dining table',5.14,112.43,.82,1.56,-1,0)
            fixed('Press',3.655,111.11,.51,.79,1,0)
            fixed('Sofa',3.92,112.62,.66,1.75,1,0)
            fixed('Sofa',6.36,112.62,.66,1.75,-1,0)
            fixed('Seat',5.14,113.47,.44,.44,1,1)
            return
        if name=='Port barber shop':
            from barber398 import layout
            layout(fixed)
            return
        if name.endswith('shared washroom') or name.endswith('ladies lavatory'):
            fixed('Basin',r-.33 if l>0 else l+.33,(a+b)/2,.46,.62,-1 if l>0 else 1,0)
            return
        if name.endswith('basin recess'):
            for x in (1.68,2.72):fixed('Basin',x,b-.33,.62,.46,1,1)
            return
        if 'midship WC ' in name:
            fixed('WC',(l+r)/2,b-.48,.55,.75,1,1)
            return
        if 'aft WC ' in name or 'ladies WC ' in name:
            # Study 277. Keep the full fitting reservation. The aft-bank
            # rim projects .075 + .206 m toward the doorway, leaving
            # at least .019 m inside the walking obstacle.
            fixed('WC',(l+r)/2,a+.48,.55,.75,-1,1,aft=.30 if 'aft WC ' in name else None)
            return
        if name.endswith('sanitary lobby'):
            fixed('Basin',r-.33 if l>0 else l+.33,b-.49,.46,.62,-1 if l>0 else 1,0)
            return
        if name=='Starboard doctor bedroom':
            fixed('Bed',l+.49,(a+b)/2,.76,1.97,1,0)
            return
        if name=='Starboard steward':
            # Study 400. Keep the seat and full-length bed in the shorter bay.
            fixed('Bed',l+.49,(a+b)/2,.78,1.97,1,0)
            fixed('Press',4.83,a+.355,.79,.51,-1,1)
            fixed('Desk',5.85,a+.33,.88,.46,-1,1)
            fixed('Seat',4.8,b-.33,.46,.46,1,1)
            fixed('Basin',5.55,b-.315,.62,.43,1,1)
            return
        if name in ['Port restaurant manager','Port chief steward','Starboard assistant doctor']:
            assert place('Bed',1.97,.78),name
            place('Press',.79,.51,True)
            place('Basin',.62,.43)
            place('Desk',.88,.46)
            place('Seat',.46,.46)
            return
        if name=='Starboard doctor':
            # 498. Move both pieces 18 mm toward their respective linings.
            fixed('Desk',5.692,156.005,1.06,.53,-1,1)
            fixed('Press',6.723,156.105,.45,.73,-1,0)
            return
        if name.endswith('light locker'):
            fixed('Shelf',r-.21 if l>0 else l+.21,(a+b)/2,.22,.8,-1 if l>0 else 1,0)
            return
        # Study 253. Preserve the bed types but turn the furniture
        # around the relocated crossings. No fixture schedule survives here.
        hand=1 if l>0 else -1
        if name in ('C-20','C-21'):
            fixed('Bed',hand*10.465,a+.52,1.97,.84,-1,1)
            fixed('Bed',hand*12.13,b-1.085,.84,1.97,-hand,0)
            fixed('Basin',hand*9.72,(a+b)/2,.48,.73,hand,0)
            fixed('Press',hand*11.15,b-.355,.79,.51,1,1)
            fixed('Seat',hand*11.31,a+1.31,.49,.49,-1,1)
            return
        if name in ('C-22','C-23','C-24','C-25'):
            u,v=sorted((abs(l),abs(r)))
            fixed('Bed',hand*(u+.52),a+1.085,.84,1.97,hand,0)
            fixed('Bed',hand*(v-.52),a+1.085,.84,1.97,-hand,0)
            outer=name in ('C-24','C-25')
            fixed('Basin',hand*(11.31 if outer else u+.485),b-.34,.73,.48,1,1)
            fixed('Press',hand*(u+.495 if outer else v-.495),b-.355,.79,.51,1,1)
            fixed('Seat',hand*12.65 if outer else (l+r)/2,b-.345,.49,.49,1,1)
            return
        if name in ('C-26','C-27'):
            fixed('Bed',hand*9.90,(a+b)/2,.84,1.97,hand,0)
            fixed('Bed',hand*12.72,(a+b)/2,.84,1.97,-hand,0)
            fixed('Basin',hand*11.79,a+.34,.73,.48,-1,1)
            fixed('Press',hand*10.79,a+.355,.79,.51,-1,1)
            fixed('Seat',hand*11.975,b-.345,.49,.49,1,1)
            return
        if name in ('C-28','C-29','C-34','C-35'):
            fixed('Bed',hand*6.97,(a+b)/2,.84,1.97,hand,0)
            fixed('Bed',hand*8.86,(a+b)/2,.84,1.97,-hand,0)
            fixed('Basin',hand*7.915,b-.34,.73,.48,1,1)
            return
        if name in ('C-30','C-31','C-32','C-33','C-36','C-37'):
            # Paired fore-and-aft beds on either hand of the branch door.
            for j in [1,-1]:
                fixed('Bed',(9.855 if j==1 else 12.765)*(1 if l>0 else -1),(a+b)/2,.75,1.97,j*(1 if l>0 else -1),0)
            aft=name in ('C-32','C-33')
            fixed('Basin',(l+r)/2,a+.315 if aft else b-.315,.62,.43,-1 if aft else 1,1)
            return
        if name=='C-39':
            # The upper now folds aft, clear of the light at 50.05.
            width=.84
            centre=r-1.085
            for j in [1,-1]:
                fixed('Bed',centre,a+.1+width/2 if j<0 else b-.1-width/2,1.97,width,j,1)
            fixed('Basin',r-.315,(a+b)/2,.43,.62,-1,0)
            fixed('Desk',l+1.10,a+.355,1.04,.51,-1,1)
            fixed('Seat',l+1.10,b-.355,.49,.49,1,1)
            return
        if name=='Starboard bath and WC 39':
            fixed('Bath',r-.47,(a+b)/2,.73,1.55,-1,0)
            fixed('WC',l+.46,b-.48,.57,.76,1,1)
            return
        if name in ('C-11','C-12','C-14','C-15','C-16','C-17','C-18','C-19'):
            # Study 238. Keep the stacked pair inboard and a clear centre
            # aisle from the common branch. Reverse C-14/15 about mid-room.
            hand=1 if l>0 else -1
            u,v=sorted([abs(l),abs(r)])
            rev=name in ('C-14','C-15')
            d=-1 if rev else 1
            for x,sign in ((u+.52,hand),(v-.52,-hand)):
                aft=rev or (b-a<3 and sign==-hand)
                narrow=name in ('C-16','C-17') and sign==-hand
                fixed('Bed',hand*(x+.07 if narrow else x),b-1.085 if aft else a+1.085,.70 if narrow else .84,1.97,sign,0)
            end=a if rev else b
            if b-a<3:
                # Stagger the lowers. Turn the smaller press toward the
                # aisle, with a seat ahead of the single and basin aft.
                fixed('Basin',hand*(u+1.75),b-.34,.62,.48,1,1)
                fixed('Press',hand*(u+.32),b-.40,.44,.58,hand,0)
                fixed('Seat',hand*(v-.345),a+.345,.49,.49,-hand,0)
                return
            fixed('Basin',hand*(v-.485),end-d*.34,.73,.48,d,1)
            fixed('Press',hand*(u+.495),end-d*.355,.79,.51,d,1)
            fixed('Seat',(l+r)/2,end-d*.345,.49,.49,d,1)
            return
        if name in ('C-9','C-10'):
            # Study 207. Figure 106 staggers No. 3 forward and puts
            # the D.T. and W along the same wall as the stacked pair.
            hand=1 if l>0 else -1
            fixed('Bed',hand*6.97,b-1.085,.84,1.97,hand,0)
            fixed('Bed',hand*8.86,a+1.085,.84,1.97,-hand,0)
            fixed('Desk',hand*6.785,a+.955,.47,.57,hand,0)
            fixed('Basin',(l+r)/2,b-.34,.73,.48,1,1)
            fixed('Press',hand*6.795,a+.35,.49,.50,hand,0)
            fixed('Seat',hand*8.82,b-.345,.49,.49,1,1)
            return
        if name in ('C-7','C-8'):
            # Study 203. The two lowers end together at the after wall.
            # Draw the inboard one first to carry the stowed No. 2.
            hand=1 if l>0 else -1
            fixed('Bed',hand*9.9675,b-1.085,.76,1.97,hand,0)
            fixed('Bed',hand*12.18,b-1.085,.74,1.97,-hand,0)
            fixed('Desk',hand*11.56,b-.335,.44,.47,1,1)
            fixed('Basin',(l+r)/2,a+.34,.73,.48,-1,1)
            fixed('Press',hand*10,a+.345,.73,.49,-1,1)
            fixed('Seat',hand*11.825,a+.345,.49,.49,-1,1)
            return
        if name in ('C-1','C-2','C-3','C-4','C-5','C-6'):
            # Study 199. Fig 106 puts the D.T. ahead of the bed at the
            # after end and paired W marks behind its forward companion.
            hand=1 if l>=0 else -1
            aft=hand*(-1 if name in ('C-3','C-4') else 1)
            def near(side,gap):return r-gap if side>0 else l+gap
            # No. 1 takes the optional folded No. 2 and stays outboard.
            for side in (hand,-hand):
                fixed('Bed',near(side,.52),b-1.085 if side==aft else a+1.085,.84,1.97,-side,0)
            fixed('Desk',near(aft,.545),a+.335,.89,.47,-1,1)
            fixed('Basin',(l+r)/2,a+.34,.73,.48,-1,1)
            fixed('Press',near(-aft,.465),b-.355,.73,.51,1,1)
            return
        # Study 195. Compare Fig 92 by the forward bath bank. The first
        # emitted bed carries the optional No. 2 above the outboard No. 1.
        if name in ('C-111','C-118'):
            hand=1 if name=='C-111' else -1
            fixed('Bed',hand*2.53,a+1.085,.84,1.97,-hand,0)
            fixed('Bed',hand*.52,a+1.085,.84,1.97,hand,0)
            fixed('Basin',r-.34,b-.465,.48,.73,-1,0)
            fixed('Press',l+.355,b-.495,.51,.79,1,0)
            fixed('Desk',hand*1.525,a+.335,.89,.47,-1,1)
            return
        # Study 126. Keep the original sizes while clearing the revised entrances.
        if name in ('C-107','C-114'):
            hand=1 if l>0 else -1
            fixed('Bed',hand*4.135,b-.52,1.97,.84,1,1)
            fixed('Sofa',hand*5.04,a+.43,1.78,.66,-1,1)
            fixed('Basin',hand*6.69,a+.465,.48,.73,-hand,0)
            fixed('Press',hand*5.575,b-.355,.79,.51,1,1)
            fixed('Seat',hand*6.685,a+1.17,.49,.49,-hand,0)
            return
        if name in ('C-109','C-116'):
            hand=1 if l>0 else -1
            fixed('Bed',hand*3.57,a+1.085,.84,1.97,hand,0)
            fixed('Sofa',hand*6.60,b-.973,.66,1.78,-hand,0)
            fixed('Basin',hand*6.69,a+.447,.48,.73,-hand,0)
            fixed('Press',hand*5.04,a+.355,.79,.51,-1,1)
            fixed('Seat',hand*4.34,b-.345,.49,.49,hand,0)
            return
        # Study 125. Retain the longitudinal tubs in the two outer bays.
        if name in ('Port private bath 114','Starboard private bath 107'):
            hand=1 if l==0 else -1
            divider=next(row[4] if hand>0 else row[3] for row in nav['bathReserves125']
                         if row[3]*hand>0 or row[4]*hand>0)
            fixed('Bath',divider+hand*.465,(a+b)/2,.73,1.55,hand,0)
            return
        # Study 120. Keep the tubs against the after wall and the
        # inboard strips unassigned. No basin is proved inside either bath.
        if name in ('Port private bath 120','Starboard private bath 113'):
            hand=1 if l==0 else -1
            fixed('Bath',hand*2.025,b-.445,1.65,.71,hand,1)
            return
        # Study 115. Starboard service and cabin fit at X646 and X647.
        if name=='Starboard linen press':
            # Keep both cabinets out of the separate 14b bath reservation.
            fixed('Press',5.615,a+.495,.51,.79,1,0)
            # Study 486. Align the inboard ends so the entrance clears
            # the shelf while retaining the bath reservation.
            fixed('Shelf',5.95,b-.285,1.18,.37,1,1)
            return
        if name=='C-115':
            # X646 moved aft. Preserve the two full length beds.
            fixed('Bed',r-.52,b-1.085,.84,1.97,-1,0)
            fixed('Bed',l+.52,a+1.085,.84,1.97,1,0)
            fixed('Basin',l+.34,b-.465,.48,.73,1,0)
            fixed('Press',5.04,b-.355,.79,.51,1,1)
            fixed('Seat',5.04,a+.345,.49,.49,-1,1)
            return
        # Study 111. Preserve both bed heads and the original furniture sizes.
        if name=='C-122':
            fixed('Bed',r-.52,a+1.085,.84,1.97,-1,0)
            fixed('Sofa',l+.43,b-.99,.66,1.78,1,0)
            fixed('Basin',-4.48,b-.34,.73,.48,1,1)
            fixed('Press',-5.46,b-.355,.79,.51,1,1)
            fixed('Seat',l+.345,a+.345,.49,.49,1,0)
            return
        if name=='C-124':
            fixed('Bed',r-1.085,b-.52,1.97,.84,1,1)
            fixed('Basin',-5.565,b-.34,.73,.48,1,1)
            fixed('Press',r-.495,a+.355,.79,.51,-1,1)
            fixed('Desk',(l+r)/2,a+.33,.89,.46,-1,1)
            fixed('Seat',-4.285,a+.345,.49,.49,-1,1)
            return
        if name in ('C-113','C-120'):
            # Study 191. Compare the aft central pair in Shipbuilder fig 92
            # by position, not number. Preserve the after bath thresholds.
            hand=1 if name=='C-113' else -1
            fixed('Bed',hand*.52,a+1.085,.84,1.97,hand,0)
            fixed('Bed',hand*2.555,a+1.085,.79,1.97,-hand,0)
            fixed('Basin',2.71 if hand>0 else -.34,b-.465,.48,.73,-1,0)
            fixed('Press',.355 if hand>0 else -2.695,b-.495,.51,.79,1,0)
            fixed('Seat',hand*2.705,b-1.195,.49,.49,-hand,0)
            return
        if name=='C-41':
            # Keep the original furniture dimensions and open an aisle to the press.
            fixed('Bed',l+.4665,a+1.05,.733,1.90,1,0)
            fixed('Basin',r-.34,b-.465,.48,.73,-1,0)
            fixed('Press',r-.355,a+1.38,.51,.79,-1,0)
            fixed('Seat',l+.345,b-.345,.49,.49,1,0)
            return
        if name in ('C-45','C-47','C-49','C-51','C-53','C-52','C-54','C-56','C-58','C-60'):
            # 498. Put the desk alongside the chair, away from the press swing.
            hand=1 if l>0 else -1
            aft=name in ('C-45','C-49','C-53','C-52','C-56','C-60')
            fixed('Bed',hand*4.63,b-1.085 if aft else a+1.085,.84,1.97,-hand,0)
            fixed('Basin',hand*3.14,a+.465,.48,.73,hand,0)
            fixed('Press',hand*3.155,(a+b)/2,.51,.79,hand,0)
            fixed('Desk',hand*3.13,b-.60,.46,.89,hand,0)
            fixed('Seat',hand*3.745,b-.345,.49,.49,1,1)
            return
        if name=='C-50':
            # 498. Shorter provisional desk clears the aft cupboard front.
            fixed('Bed',-3.32,24.385,.84,1.97,-1,0)
            fixed('Basin',-3.14,25.815,.48,.73,-1,0)
            fixed('Press',-4.795,25.785,.51,.79,1,0)
            fixed('Desk',-3.795,25.95,.78,.46,1,1)
            fixed('Seat',-4.805,24.79,.49,.49,1,0)
            return
        if name=='Port bath and WC 38':
            # The court label specifies a tub and WC. The compact
            # footprint leaves the approach to both on the inboard side.
            fixed('Bath',l+.455,a+.87,.71,1.54,1,0)
            fixed('WC',r-.385,a+.48,.57,.76,-1,1)
            return
        if name in ('C-40','C-42'):
            # Study 486. Leave the complete handle sweep clear of the foot.
            fixed('Bed',l+.4515,b-1.05,.733,1.90,1,0)
            fixed('Basin',r-.34,b-.465,.48,.73,-1,0)
            fixed('Seat',r-.31,b-1.145,.44,.49,-1,0)
            return
        if name in ('C-95','C-97','C-99','C-101','C-103','C-105',
                    'C-104','C-106','C-108','C-110','C-112'):
            # Study 274. The new casing leaves a 3.17 m pitch. Keep both
            # berth lengths across the room and the entry end free. The
            # sofa provision and hinged berths still follow study 28.
            hand=1 if l>0 else -1
            end,d=(a,-1) if s>(a+b)/2 else (b,1)
            fixed('Bed',hand*4.135,a+.52,1.97,.84,-1,1)
            if int(name[2:]) in PULLMAN:
                fixed('Sofa',hand*4.04,b-.43,1.78,.66,1,1)
            else:fixed('Bed',hand*4.135,b-.52,1.97,.84,1,1)
            fixed('Basin',hand*6.69,(a+b)/2,.48,.73,-hand,0)
            fixed('Press',hand*6.675,end-d*.495,.51,.79,-hand,0)
            fixed('Seat',hand*5.56,end-d*.345,.49,.49,d,1)
            return
        if name=='C-38':
            for j in [-1,1]:
                # Study 486. Shift only the outboard lower toward the lining.
                fixed('Bed',l+.39 if j>0 else r-.42,a+1.1,.64,1.97,j,0)
            fixed('Basin',(l+r)/2,a+.315,.62,.43,-1,1)
            return
        if k=='C':
            n=int(name[2:])
            if n in (69,71,73):
                # 431. Each connecting door swings aft on the outboard jamb.
                # Keep the path past all six berths and the two lobby returns.
                fixed('Bed',12.485,b-.52,1.97,.84,1,1)
                fixed('Bed',12.485,a+.52,1.97,.84,-1,1)
                if n==69:
                    fixed('Basin',8.67,100.63,.48,.73,1,0)
                    fixed('Press',13.215,99.365,.51,.79,-1,0)
                    fixed('Desk',8.66,99.625,.46,.89,1,0)
                    fixed('Seat',11.21,100.805,.49,.49,1,1)
                elif n==71:
                    fixed('Basin',13.23,102.51,.48,.73,-1,0)
                    fixed('Press',13.215,103.34,.51,.79,-1,0)
                    fixed('Desk',8.98,101.48,.89,.46,-1,1)
                    fixed('Sofa',8.76,102.68,.66,1.78,1,0)
                    fixed('Seat',11.23,104.455,.49,.49,1,1)
                else:
                    fixed('Basin',13.23,106.42,.48,.73,-1,0)
                    fixed('Press',8.685,106.435,.51,.79,1,0)
                    fixed('Desk',11.20,105.345,.46,.89,-1,0)
                    fixed('Sofa',9.08,105.23,1.30,.66,-1,1)
                    fixed('Seat',11.88,106.75,.49,.49,1,1)
                return
            if n==75:
                # 423. Keep the second berth inboard and clear the aft connection.
                fixed('Bed',12.485,110.79,1.97,.84,-1,1)
                fixed('Bed',9.415,113.41,1.97,.84,1,1)
                fixed('Basin',13.23,113.465,.48,.73,-1,0)
                fixed('Seat',13.225,112.795,.49,.49,-1,0)
                fixed('Press',13.215,112.10,.51,.79,-1,0)
                fixed('Desk',8.66,112.1,.46,.89,1,0)
                return
            # 419. Both alley gates are aft. Leave the connecting door
            # and C-79 bath clear without shortening any bed.
            if n in (77,79):
                fixed('Bed',12.485,b-.52 if n==77 else a+.52,1.97,.84,1 if n==77 else -1,1)
                fixed('Bed',8.85,a+1.085,.84,1.97,1,0)
                if n==77:
                    fixed('Basin',13.23,114.395,.48,.73,-1,0)
                    fixed('Press',13.215,115.74,.51,.79,-1,0)
                    fixed('Desk',9.95,117.22,.89,.46,1,1)
                    fixed('Sofa',10.03,114.36,1.30,.66,-1,1)
                    fixed('Seat',11.94,115.5,.49,.49,-1,0)
                else:
                    fixed('Basin',9.99,117.89,.73,.48,-1,1)
                    fixed('Press',13.215,119.35,.51,.79,-1,0)
                    fixed('Desk',12.84,120.46,.89,.46,1,1)
                    fixed('Sofa',10.50,120.36,1.44,.66,1,1)
                    fixed('Seat',11.66,118.89,.49,.49,-1,0)
                return
            # 415. Keep both beds and the gap between them. Clear the
            # private door, the reversed alley leaf and the forward bath bay.
            if n==81:
                fixed('Bed',12.485,b-.52,1.97,.84,1,1)
                fixed('Bed',9.415,b-.52,1.97,.84,1,1)
                fixed('Basin',13.23,a+.465,.48,.73,-1,0)
                fixed('Press',13.215,124.855,.51,.79,-1,0)
                fixed('Desk',8.66,125.25,.46,.89,1,0)
                fixed('Sofa',11.53,123.99,1.42,.66,-1,1)
                fixed('Seat',9.54,125.505,.49,.49,1,1)
                return
            # 411. Protect the two cabin swings and the diagonal bath approaches.
            if n in (83,85):
                fixed('Bed',12.485,b-.52,1.97,.84,1,1)
                fixed('Basin',13.23,a+.465,.48,.73,-1,0)
                if n==83:
                    fixed('Bed',8.85,127.865,.84,1.97,1,0)
                    fixed('Press',13.215,128.55,.51,.79,-1,0)
                    fixed('Desk',9.97,127.11,.89,.46,-1,1)
                    fixed('Seat',11.68,128.13,.49,.49,-1,0)
                else:
                    fixed('Bed',10.91,135.115,.84,1.97,-1,0)
                    fixed('Press',13.215,134.015,.51,.79,-1,0)
                    fixed('Seat',13.225,134.765,.49,.49,-1,0)
                    fixed('Desk',8.66,134.76,.46,.89,1,0)
                    fixed('Sofa',10.135,133.15,1.68,.66,-1,1)
                return
            # 404. Keep the approaches to the connecting and private
            # bath doors clear. The two presses stay between the lights.
            if n in (87,89):
                fixed('Bed',12.485,a+.52,1.97,.84,-1,1)
                fixed('Bed',8.85,a+1.085,.84,1.97,1,0)
                fixed('Basin',10.77 if n==87 else 11.10,a+.34,.73,.48,-1,1)
                fixed('Press',13.215,137.695 if n==87 else 141.335,.51,.79,-1,0)
                if n==87:
                    fixed('Desk',13.24,b-.86,.46,.89,-1,0)
                    fixed('Sofa',11.66,b-.43,1.78,.66,1,1)
                else:
                    fixed('Desk',12.84,b-.33,.89,.46,1,1)
                    fixed('Sofa',10.5,b-.43,1.44,.66,1,1)
                fixed('Seat',11.66,a+1.34,.49,.49,-1,0)
                return
            if n==125:
                # Study 400. Keep the press away from the aft-hinged door.
                fixed('Bed',l+.52,a+1.085,.84,1.97,1,0)
                fixed('Bed',r-1.085,b-.52,1.97,.84,1,1)
                fixed('Basin',l+.34,b-.465,.48,.73,1,0)
                fixed('Press',(l+r)/2,a+.355,.79,.51,-1,1)
                fixed('Seat',r-.345,(a+b)/2+.34,.49,.49,-1,0)
                return
            # 396. C-117 and C-119 enter aft, C-121 forward. Offset the
            # chairs from the swing and leave the washstands accessible.
            if n in (117,119,121):
                d=1 if n==121 else -1
                fore,after=(a,b) if d==1 else (b,a)
                fixed('Bed',3.82,fore+d*1.085,.84,1.97,1,0)
                fixed('Bed',5.945,after-d*.52,1.97,.84,d,1)
                fixed('Basin',3.64,after-d*.36,.48,.55,1,0)
                fixed('Press',5.165,fore+d*.355,.79,.51,-d,1)
                fixed('Seat',6.685,(a+b)/2+d*.26,.49,.49,-1,0)
                return
            # 391. Keep the fore-and-aft berth first for the hinged upper.
            # Reflect the transverse bed and press around the cabin centre
            # when the entrance shifts aft. Leave the doorway sweep clear.
            if n in (126,128,130,132,134,136):
                d=1 if n in (126,130,134) else -1
                fore,after=(a,b) if d==1 else (b,a)
                fixed('Bed',-3.82,fore+d*1.085,.84,1.97,-1,0)
                fixed('Bed',-5.945,after-d*.52,1.97,.84,d,1)
                fixed('Basin',-3.64,after-d*.36,.48,.55,-1,0)
                fixed('Press',-5.165,fore+d*.355,.79,.51,-d,1)
                fixed('Seat',-6.685,(a+b)/2+d*.10,.49,.49,1,0)
                return
            if n in [55,62]:
                place('Sofa',1.85,.72)
                place('Desk',1.06,.55)
                place('Seat',.49,.49)
            else:
                def berth(tall=False):
                    return place('Bed',1.97,.84,tall) or place('Bed',1.90,.733,tall) or place('Bed',1.81,.69,tall)
                bed=berth(places(n)==3) or berth()
                assert bed,name
                if places(n)==3:
                    berth() or place('Sofa',1.78,.66)
                elif n not in SINGLES and (55<=n<=94 or n in [96,98,100,102]):
                    place('Bed',1.97,.84) or place('Sofa',1.78,.66)
                elif n not in SINGLES:
                    place('Sofa',1.78,.66)
            # Study 82. Keep the gap in front of each washstand usable.
            if n in (12,18):
                fixed('Basin',l+.34,b-.465,.48,.73,1,0)
                fixed('Press',-11.19,b-.355,.79,.51,1,1)
                fixed('Seat',(l+r)/2,a+.345,.49,.49,-1,1)
                return
            # Study 106. Face the aisle at the foot of the inboard bed.
            hand=1 if l>0 else -1
            if n==142:
                # Keep the washstand beside the head of the bed, facing aft.
                fixed('Basin',-5.10,a+.34,.73,.48,-1,1)
                fixed('Press',l+.495,b-.355,.79,.51,1,1)
                fixed('Sofa',-4.32,b-.43,1.78,.66,1,1)
                fixed('Desk',l+.33,(a+b)/2,.46,.89,1,0)
                fixed('Seat',-5.65,b-.345,.49,.49,1,1)
                return
            place('Basin',.73,.48)
            place('Press',.79,.51,True)
            if n in (123,125,127,144,146,148):
                fixed('Seat',hand*5.105,a+.345,.49,.49,-1,1)
                return
            if n==116:
                # Match the open position between stand and entrance in C-109.
                fixed('Seat',l+.345,a+1.145,.49,.49,1,0)
                return
            if n==115:
                fixed('Seat',(l+r)/2,a+.345,.49,.49,-1,1)
                return
            if n in SINGLES:place('Sofa',1.78,.66)
            if n in SINGLES or 55<n<95 and n!=62:place('Desk',.89,.46)
            if n==91:
                # 407. Clear the approach to the private bath.
                fixed('Sofa',11.53,a+.43,1.78,.66,-1,1)
                fixed('Seat',10.95,b-.345,.49,.49,1,1)
                return
            if n==90:
                # Mirror C-83 to leave the basin front clear.
                fixed('Seat',-9.675,a+.345,.49,.49,-1,1)
                return
            if n==67:
                # Leave room for both wardrobe leaves at the forward end.
                fixed('Sofa',10.50,a+.43,1.78,.66,-1,1)
                fixed('Seat',11.88,b-1.29,.49,.49,1,1)
                return
            if 55<n<95 and n!=62:place('Sofa',1.78,.66)
            if n<=6:fixed('Seat',(l+r)/2,a+.345,.49,.49,-1,1)
            elif n not in (55,62):place('Seat',.49,.49)
        elif 'WC' in name or 'lavatory' in name:
            place('WC',.57,.76)
            if 'bath' in name:place('Bath',1.54,.71)
            place('Basin',.62,.43)
        elif 'bath' in name or 'washroom' in name:
            place('Bath',1.55,.73) or place('Basin',.62,.43)
            if name.endswith('bathroom'):place('Basin',.62,.43)
        elif 'wardrobe' in name:
            # Study 494. Leave room for the swinging entrance even with
            # both shallow cupboard fronts open. Keep the 680 mm frontage.
            hand=1 if l>0 else -1
            fixed('Press',hand*8.545,a+.44,.30,.68,hand,0)
        elif any(t in name for t in ['wardrobe','linen','store','closet','pantry','service']):
            place('Press',.79,.51,True)
            if 'pantry' in name:
                place('Basin',.68,.45)
                place('Desk',1.42,.61)
            if 'linen' in name or 'store' in name:place('Shelf',1.18,.37)
        else:
            place('Desk',1.14,.56)
            place('Seat',.49,.49)
            if name=='Starboard maids and valets saloon':
                # Keep the existing press by the forward survey line.
                fixed('Press',3.155,117.855,.51,.79,1,0)
            else:place('Press',.79,.51,True)
            if 'doctor' in name or 'surgery' in name:place('Bed',1.97,.84)
            if 'surgery' in name:place('Basin',.64,.44)
            if 'saloon' in name:
                # Study 394. The aft entrance needs a clear return. Pair the
                # two side sofas across the room between the tables.
                assert name=='Starboard maids and valets saloon'
                for hand in (-1,1):
                    fixed('Sofa',4.915-1.685*hand,123.18,.66,1.78,hand,0)
                fixed('Sofa',5.115,128.57,1.78,.66,1,1)
                for station in (120.28,125.55):
                    fixed('Dining table',4.85,station,.86,2.1,1,0)
                    for hand in (-1,1):
                        for delta in (-.65,0,.65):
                            fixed('Seat',4.85+hand*.87,station+delta,.45,.46,-hand,0)
    for room in nav['accommodation']:
        if room[0]=='Port pantry passage':
            nav['serviceStarts'].append([room[0],-5.50,117.46,tau/4])
        elif room[-1] not in 'RV':pieces(*room)

def furnish(nav,batches,deck):
    from fittings import Parts
    from skin import zone
    study(nav)
    nav['pullman']=[]
    nav['upper29']=[]
    loose(nav,batches,deck,nav['fit28'],'C')
    # Threshold plates and door stops. Leave the swing clear in inspection mode.
    for _,s,x,width,name,axis in nav['roomDoors']+[nav['link410'],nav['link411'],nav['link415'],nav['link419'],nav['link423'],*nav['links431']]:
        d=Parts(batches,'PassageTrim',zone(s),(x,s,deck(x,s,'C')),(0,1) if axis=='x' else (1,0))
        if name=='Starboard surgery':width+=.184
        d.box('buff',0,0,.003,width,.145,.009,True)
        for j in [-1,1]:
            for z in [.24,1.83]:
                d.rod('buff',(j*(width/2-.034),0,z),(j*(width/2-.034),0,z+.14),.019,True)

# Study 235. Compare only this forward group to figure 109.
THREE235=('C-9','C-10','C-11','C-12','C-14','C-15','C-16','C-17','C-18','C-19')

# Study 248. Extend the fitted type only through C-29.
THREE248=THREE235+tuple('C-'+str(i) for i in range(20,30))

FITTED265=THREE248+tuple('C-'+str(i) for i in range(30,41))+('C-42',)

def loose(nav,batches,deck,inventory,level):
    from fittings import Parts
    from skin import zone
    from craft34 import cushion,bed_trim
    from detail382 import SINGLES,bed_end
    import detail386
    from sanitary67 import washstand,bath
    from fixtures395 import capture
    from detail33 import seat,turn
    for name,style,x,s,w,h,sign,axis in inventory:
        length,depth=(w,h) if axis else (h,w)
        # Keep moving presses in the parent section. Static C fittings can
        # stream by 16 m bays and be culled on each side of the passage.
        separate=level=='C' and style!='Press'
        section=f'room-{zone(s)}-{int(s//16)}' if separate else zone(s)
        # Keep shared fixture styles on separate levels. Otherwise the
        # combined bounds of B and Boat force both into every deck load.
        group=f'Cabin.{int(s//8)}.{"P" if x<0 else "S"}' if separate else f'Accommodation.{style}.{level}'
        part=Parts(batches,group,section,(x,s,deck(x,s,level)),(sign,0) if axis else (0,sign))
        def box(m,u,v,z,l,d,H):part.box(m,u,v,z,l,d,H,True)
        def rod(m,u,v,z,H,r):part.rod(m,(u,v,z),(u,v,z+H),r,True,10)
        L,D=length/2,depth/2
        if level=='C' and name in FITTED265:
            from cab243 import dress
            dress(part,style,L,D,'Joinery243' if name in THREE235 else 'Joinery248' if name in THREE248 else 'Joinery252')
            if style=='Basin':
                from cab248 import fittings
                fittings(part,L,D)
                if name in ('C-28','C-29','C-30','C-31','C-32','C-33','C-34','C-35','C-36','C-37','C-38','C-40'):
                    from cab252 import guard
                    guard(part,L,D)
        if style=='Dining table':
            from dining402 import table
            table(part,length,depth)
        elif style=='Sofa' and name in ('Starboard Marconi and postal staff','Starboard maids and valets saloon','Port barber shop'):
            from dining402 import settee
            settee(part,length,depth)
        elif style in ('Barber counter','Barber chair'):
            from barber398 import counter,chair
            (counter if style=='Barber counter' else chair)(part)
        elif style=='Shelf':
            for z in [.13,.49,.85]:box('deck',0,0,z,length,depth,.035)
            for j in (-1,1):box('deck',j*(L-.019),0,0,.038,depth,.89)
        elif style in ('Bed','Sofa'):
            bed=style=='Bed'
            if level=='B' and name in SINGLES:
                if bed:
                    from detail388 import trim
                    detail386.rack(part,name,inventory,D,nav['obstacles'])
                    trim(part,name,deck,nav)
                    from detail392 import furnish as single_furniture
                    single_furniture(batches,nav,deck,name,inventory)
                else:detail386.settee(part,L,D)
            box('deck',0,0,.21,length-.06,depth-.06,.13)
            cushion(part,'chalk' if bed else 'deck',0,0,.34,length-.085,depth-.086,.155)
            cabin=int(name[2:]) if name.startswith('C-') and name[2:].isdigit() else None
            optional=cabin in PULLMAN
            usual=cabin and places(cabin)==3
            if bed and (optional or usual) and name not in nav['pullman']+nav['upper29']:
                # Inferred folded panel, hinges and latch. Keep the bed clear.
                nav['pullman' if optional else 'upper29'].append(name)
                box('deck',0,-D+.056,1.233,length-.035,.092,.69)
                box('chalk',0,-D+.107,1.303,length-.164,.02,.55)
                for j in [-1,1]:
                    u=j*(L-.18)
                    part.rod('buff',(u-.091,-D+.112,1.26),(u+.091,-D+.112,1.26),.024,True)
                    box('buff',u,-D+.12,1.864,.055,.026,.094)
                # Fixed pivot rail, framed underside and paired retaining straps.
                part.rod('iron',(-L+.045,-D+.125,1.255),(L-.045,-D+.125,1.255),.015,True)
                for j in [-1,1]:
                    box('deck',j*(L-.135),-D+.129,1.32,.039,.03,.52)
                    box('buff',j*(L-.265),-D+.136,1.72,.036,.017,.196)
                    for z in [1.74,1.89]:box('iron',j*(L-.265),-D+.148,z,.021,.008,.021)
                for z in [1.32,1.81]:box('deck',0,-D+.129,z,length-.25,.03,.035)
                part.rod('buff',(-.092,-D+.138,1.82),(.092,-D+.138,1.82),.014,True)
                if name in FITTED265:
                    from cab214 import brackets
                    brackets(part,L,D)
                    from cab231 import lining
                    lining(part,D)
                    # Hanging end fittings beneath the folded berth, fig. 109.
                    # Use the lower edge of the hinge sleeve as the support.
                    for j in (-1,1):
                        u=j*(L-.18)
                        part.rod('buff',(u,-D+.112,1.112),(u,-D+.112,1.247),.005,True,7)
                        part.rod('buff',(u,-D+.112,1.097),(u,-D+.112,1.128),.012,True,8)
                        part.rod('iron',(u,-D+.112,1.101),(u,-D+.112,1.109),.013,True,8)
            elif bed and name in ('C-28','C-29','C-34','C-35'):
                from cab252 import rack
                rack(part,D)
            if bed:
                cushion(part,'chalk',-.13,0,.495,length-.4,depth-.064,.052)
                cushion(part,'chalk',L-.28,0,.494,.38,depth-.19,.132)
            else:
                box('deck',0,.014-D,.42,length-.07,.084,.48)
                for j in [-1,1]:cushion(part,'chalk',j*L*.48,.03,.49,L-.092,depth-.19,.067)
            single=bed and level=='B' and name in SINGLES
            openwork=single or (bed and name in FITTED265)
            scribed=openwork or name in ('C-1','C-2','C-3','C-4','C-5','C-6','C-7','C-8','C-111','C-118','C-113','C-120')
            # Study 403. The standard ends are rigid. Retain the individual
            # deck contact and end fittings on openwork and scribed beds.
            frame=f'frame-{round(length*1000)}x{round(depth*1000)}' if bed and not scribed and level in ('B','C') else None
            with capture(part,name,frame):
                for j in [-1,1]:
                    H=.92 if j==1 and bed else .66
                    if not openwork:box('deck',j*(L-.04),0,.36,.05,depth-.11,H-.395)
                    for k in [-1,1]:
                        u,v=j*(L-.04),k*(D-.04)
                        foot=0
                        if scribed:
                            assert bed
                            dx,ds=(u,-v) if axis else (v,u)
                            foot=deck(x+sign*dx,s+sign*ds,level)-deck(x,s,level)-.002
                        rod('deck',u,v,foot,H-foot,.032)
                        rod('buff',u,v,H,.041,.037)
                    if bed:
                        if single:bed_end(part,name,inventory,L,D,H,j)
                        elif openwork and D<.42:
                            # Scale end joinery to the two existing post centres.
                            expected=.35 if name in ('C-16','C-17') else .32 if name=='C-38' else .3665 if name in ('C-40','C-42') else .375
                            assert abs(D-expected)<.001
                            end=Parts(batches,group,section,part.origin,part.axis[:2])
                            end.left*=(D-.04)/.38
                            bed_trim(end,L,.42,H,j,True)
                        else:bed_trim(part,L,D,H,j,openwork)
                        if not openwork:
                            box('deck',j*(L-.068),0,.407,.021,depth-.21,H-.485)
                            box('deck',j*(L-.04),0,H-.064,.074,depth-.08,.057)
                        for k in [-1,1]:
                            rod('deck',u,k*(D-.04),H-.12,.04,.039)
                        if name.startswith('C-') and 55<=int(name[2:])<=94:
                            box('chalk',0,j*(D-.04),.052,length-.17,.024,.196)
                            for i in range(-10,11):
                                box('chalk',i*.083,j*(D-.025),.052,.038,.017,.193)
        elif style=='Press':
            from doors29 import record
            box('deck',0,-D+.026,0,length-.058,.038,1.95)
            for z in [.06,.4,1.81,1.94]:box('deck',0,-.047,z,length,depth-.119,.052)
            for j in [-1,1]:
                box('deck',j*(L-.024),-.047,.08,.045,depth-.119,1.86)
                u=j*L*.49
                panel=Parts(batches,'PressLeaf',zone(s),part.origin+part.axis*u+part.left*(D-.071),part.axis[:2])
                panel.origin.z+=.162
                record(panel,L-.037,1.695,name+' wardrobe','press',j>0)
                panel.box('deck',0,0,0,L-.037,.056,1.695,True)
                for z in [.098,.858]:panel.box('deck',0,.032,z,L-.129,.023,.672,True)
                a=j*.055-u
                panel.rod('buff',(a,.048,.758),(a,.048,.863),.015,True)
        elif style=='Desk' and name in ('C-1','C-2','C-3','C-4','C-5','C-6','C-111','C-118'):
            from desk195 import dresser
            dresser(part,deck,x,s)
        elif style in ['Desk','Basin','Seat']:
            z=.43 if style=='Seat' else .78
            for j in [-1,1]:
                for k in [-1,1]:
                    foot=0
                    if name in FITTED265 or name in ('C-7','C-8') or (style=='Basin' and name in ('B-7','B-8','B-9','B-10')):
                        u,v=sign*j*(L-.06),sign*k*(D-.055)
                        dx,ds=(u,-v) if axis else (v,u)
                        foot=deck(x+dx,s+ds,level)-deck(x,s,level)-.002
                    turn(part,'deck',j*(L-.06),k*(D-.055),[(foot,.032),(.055,.036),(.107,.023),
                        (z-.132,.027),(z-.104,.041),(z-.074,.027),(z,.033)],7)
            seat(part,'chalk' if style=='Basin' else 'deck',0,0,z,length,depth,.049,.041,.008)
            numbered=style=='Basin' and level in ('B','C') and name.startswith(level+'-') and name[2:].isdigit()
            if numbered:
                # Do not put a cupboard across outboard windows or B16/17's existing mirrors.
                back=(abs(x)<11.5 or name=='C-38') and name not in ('B-16','B-17')
                if name in ('C-9','C-10'):
                    from cab214 import glass
                    washstand(part,L,D,False)
                    glass(part,L,D)
                else:
                    washstand(part,L,D,back,compact=name in FITTED265 and D<.23)
                if level=='B' and name in SINGLES:detail386.cabinet(part,L,D,back,name)
                nav.setdefault('washstands67',[]).append([name,x,s,back])
            elif style=='Seat':
                if name in FITTED265:
                    from cab231 import chair
                    chair(part)
                else:
                    for j in [-1,1]:rod('deck',j*.185,-.19,z,.506,.024)
                    box('deck',0,-.185,.56,.376,.069,.335)
                    box('deck',0,-.185,.89,.334,.065,.045)
                cushion(part,'deck',0,0,.478,.45,.41,.047)
            else:
                box('deck',0,-.015,.55,length-.04,depth-.065,.205)
                box('deck',0,D-.037,.568,length-.094,.026,.165)
                part.rod('buff',(0,D-.024,.65),(0,D-.008,.65),.031,True,12)
                if name in ('C-7','C-8','C-9','C-10'):
                    # Compact dressing glass on two shoulders.
                    for side in (-1,1):
                        rod('deck',side*.17,-.184,.829,.989,.023)
                        rod('buff',side*.17,-.184,1.818,.039,.026)
                    box('deck',0,-.184,1.006,.32,.044,.788)
                    box('iron',0,-.159,1.045,.28,.011,.706)
                    from mirrors220 import plate
                    plate(part,-.1535,1.045,.28,.706,'Compact dresser')
                    for z in (1.006,1.752):box('deck',0,-.181,z,.39,.066,.042)
            if style=='Basin':
                with capture(part,name):
                    profile=[(.125,.829),(.169,.909),(.176,.936),(.159,.943),(.145,.911),(.108,.86),(.019,.85)]
                    part.sweep('chalk',[[(r*cos(i*tau/20),.024+r*sin(i*tau/20),z)
                                         for i in range(20)] for r,z in profile],True)
                    rod('buff',0,.024,.848,.005,.021)
                    for j in [-1,1]:
                        turn(part,'buff',j*.12,-.173,[(.829,.032),(.84,.031),(.856,.017)],10)
                        part.pipe('buff',[(j*.12,-.173,.82),(j*.12,-.173,1.04),(j*.12,-.103,1.04),
                              (j*.12,-.084,1.037),(j*.12,-.072,1.026),(j*.12,-.07,1.008)],.013,True,8)
                        rod('buff',j*.12,-.173,1.04,.048,.012)
                        part.rod('buff',(j*.12-.045,-.173,1.088),(j*.12+.045,-.173,1.088),.009,True,8)
        elif style=='WC' and name in ('Port bath and WC 14','Starboard bath and WC 15','Port bath and WC 38'):
            from cabin221 import closet
            closet(part,L,D)
        elif style=='WC':
            box('chalk',0,-.253,.434,.45,.16,.39)
            for z,r,H in [(0,.13,.28),(.28,.193,.13),(.41,.206,.046)]:
                rod('deck' if z>.4 else 'chalk',0,.075,z,H,r)
        elif style=='Bath' and level in ('B','C'):
            with capture(part,name,f'tub-{round(length*1000)}x{round(depth*1000)}'):
                bath(part,L,D)
            nav.setdefault('baths67',[]).append([level,name,x,s])
        elif style=='Bath':
            box('chalk',0,0,.128,length,depth,.075)
            for j in [-1,1]:
                box('chalk',0,j*(D-.036),.193,length,.07,.364)
                box('chalk',j*(L-.036),0,.193,.07,depth,.364)
                for k in [-1,1]:rod('buff',j*L*.83,k*D*.73,0,.13,.04)
            part.pipe('buff',[(.72,0,.55),(.72,0,.71),(.57,0,.71),(.57,0,.64)],.023,True)
