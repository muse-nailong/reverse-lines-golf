import{readdirSync as d,readFileSync as r,writeFileSync as w}from"fs"
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output"
for(let f of d(I))if(f.endsWith(".in"))w(O+"/"+f.slice(0,-3)+".out",r(I+"/"+f,"utf8").split("\n").map(l=>[...l].reverse().join("")).join("\n"))
