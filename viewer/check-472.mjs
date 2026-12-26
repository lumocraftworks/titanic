import {verifyCabins} from './central472.mjs'

verifyCabins({
 title:'G Deck · Central third-class cabin',
 numbers:['G080','G081','G082','G083','G084','G085','G086','G087'],
 roomStart:339,linkStart:1824,
 access:(j,a,b)=>j<4?{via:-5.53,station:a,stop:b-.38,aisle:'G079'}:
                     {via:-.33,station:b,stop:a+.38,aisle:'G077'},
 lanes(sight,off){
   sight(3.91,-5.53+off,-4.56,-5.53+off)
   sight(-4.56+off,-5.53,-4.56+off,-.33)
   sight(-4.56,-.33+off,4.23,-.33+off)
 }
})
