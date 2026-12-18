// Walk the same cross passage from both longitudinal alleys.
export function routes316(){
 return [[-3.61,24.49],[-2.47,24.49],[-.44,24.49],[1.625,24.49],[-1.09,29.61]]
   .flatMap(([x,s])=>[-6.125,6.05].map(u=>[[u,27.6,'d'],[u,26.38,'d'],[x,26.38,'d'],[x,s,'d']]))
}
