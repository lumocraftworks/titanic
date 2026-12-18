export function routes33(q){
 const x=q.lamp[3],axis=q.bathStair[0],cross=q.passage.doors.find(([key])=>key==='e')[1]
 const descent=q.bathStair[2]-q.bathStair[3]/2
 const [inner,poolDoor,front]=q.passage.bathPassage
 const line=(front+q.passage.bathUpperF)/2,[start,end]=q.passage.bathCubicles
 const bay=(end-start)/13,stall=(front-end)/2
 const bath=points=>points.map(([x,s])=>[x,s,'Bath'])
 return [
 [[5.8,57.1,'d'],[4.65,57.1,'d'],[4.65,50.7,'d'],[5.8,50.7,'d'],[5.8,20.68,'d'],[3.98,20.68,'d'],
  [3.98,16,'CourtE'],[5.26,16,'CourtE'],[5.26,20.68,'CourtE'],[3.98,20.68,'CourtE'],
  [3.98,16,'Gallery'],[4.94,16,'Gallery'],[4.94,20.32,'Gallery'],[-2.32,20.32,'Gallery'],[2.21,20.32,'Gallery'],[2.21,21.45,'Gallery'],
  [-2.48,21.45,'Racquet'],[-2.48,18,'Racquet'],[2.5,18,'Racquet'],[2.5,12.23,'Racquet'],[-2.5,12.23,'Racquet']],
 [[0,cross,'e'],[descent,cross,'e'],[descent,axis,'8'],...bath([[2.35,axis],[inner,axis],[inner,line],[poolDoor,line],[poolDoor,51.08],[7.48,51.08],[7.48,39.91],[12.705,39.91],[12.705,51.00],[7.48,51.00],[7.48,51.08]])],
 bath([[2.35,axis],[7.36,axis],[7.36,61.47],[7.84,61.47],[7.84,63.2]]),
 bath([[7.36,axis],[7.36,q.turkish.arch],[poolDoor,q.turkish.arch],[poolDoor,66.37],[9.3,66.37],[9.3,71.89],[11.99,71.89]]),
 ...[q.turkish.electric,...q.turkish.wash].map(s=>bath([[poolDoor,q.turkish.arch],[poolDoor,s],[10.71,s]])),
 bath([[poolDoor,51.08],[poolDoor,q.turkish.arch],[poolDoor,66.37]]),
 bath([[7.84,63.2],[6.99,63.2]]),
 ...Array.from({length:13},(_,i)=>bath([[7.48,start+(i+.5)*bay+.1],[6.35,start+(i+.5)*bay+.1]])),
 ...[end+.5*stall,end+1.5*stall].map(s=>bath([[7.48,s],[6.35,s]])),
 [[x,1.36,'W'],[x,-1.07,'L'],[-9.74,-1.07,'L']]]
}
