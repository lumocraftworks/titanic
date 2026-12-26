import {checkBaths} from './bath-check.mjs'
const a=142.76,u=143.64,v=144.69,t=145.50
const gates=[
 ['Starboard bath 89','C256','C254','X570',a,11.75,.86,-1,[11.75,a-.48],[11.75,a+1.10]],
 ['Starboard WC 89','C255','C256','X569',v,12.42,.66,1,[12.42,v-1],[12.42,v+.48]],
 ['Starboard bath 91','C373','C257','X1745',t,9.95,.86,1,[9.95,t+.48],[10.31,144.65]],
 ['Starboard WC 91','C374','C373','X1746',u,9.65,.66,-1,[9.65,u+.81],[9.65,u-.48]]
]
await checkBaths(gates,u,v,10.22,11.85,'bath 91','bath 89',
 [[143.25,'Starboard bath 89'],[145.05,'Starboard WC 89']],[143.445,144.815])
