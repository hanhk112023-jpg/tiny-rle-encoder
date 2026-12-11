import{readdirSync as R,readFileSync as F,writeFileSync as W}from'fs'
let f=R('/input')[0]
W('/output/'+f.slice(0,-3)+'.out',F('/input/'+f,'utf8').split('\n').slice(1).map(x=>x.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
