"""Optional repeat of the comparative print readings. No network access.
Pass a directory holding plancdeck.pdf and planedeck.pdf through planhdeck.pdf. See sprint 343.
"""
from pathlib import Path
import subprocess
import sys

# Expected columns, followed by a row interval for each stroke.
# N, O, after line, No. 6 forward and aft edges on E through Orlop.
samples={
    'c':[(927.5,590,1120),(1679.5,737,963),(1827.5,737,963)],
    'e':[(2422,520,1090),(1612,520,1090),(559,520,1090),
         (1514.5,687,900),(1368.5,687,900),(755,766,827)],
    'f':[(2552,570,948),(1759,570,948),(727,626,864),
         (1669,636,866),(1523.5,636,866)],
    'g':[(2323.5,512,1070),(1517,512,1070),(456,677,867),
         (1418.5,646,907),(1275.5,646,907),(666,665,900)],
    'h':[(2387,302,756),(1589,302,756,10),(744,631,750),
         (1497.5,640,750),(1350,640,750),(816,621,750),
         # Fig. 10 tank top, N, O, P and the return forward of P.
         (2393,930,1190),(1604.5,922,1140),(750,911,955),(1057.5,907,940)]
}

def read(path):
    raw=subprocess.check_output(['pdftoppm','-scale-to-x','13000','-scale-to-y','-1',
        '-singlefile','-gray','-W','3050','-H','1650',str(path)])
    mode,dimensions,maximum,pixels=raw.split(b'\n',3)
    assert (mode,dimensions.split()[0],maximum)==(b'P5',b'3050',b'255')
    return pixels

def stroke(pixels,expected,a,b,r=17):
    # A repeatable optical reading, not an identification of the line.
    columns=range(round(expected)-r,round(expected)+r+1)
    counts=[sum(p<100 for p in pixels[a*3050+j:b*3050+j:3050]) for j in columns]
    strongest=max(counts)
    assert strongest>(b-a)*.5
    core=[j for j,n in zip(columns,counts) if n>=.8*strongest]
    return sum(core)/len(core)

if __name__=='__main__':
    if len(sys.argv)!=2:raise SystemExit('Usage: python3 plan/check343.py PDF_DIRECTORY')
    for deck,rows in samples.items():
        sheet=Path(sys.argv[1])/('plan'+deck+'deck.pdf')
        pixels=read(sheet)
        values=[stroke(pixels,*r) for r in rows]
        print(deck.upper(),*(round(v,1) for v in values))
        for v,(x,a,b,*_) in zip(values,rows):
            assert abs(v-x)<5,(sheet,x,v,a,b)
