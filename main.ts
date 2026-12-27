import{readdirSync as d,readFileSync as r,writeFileSync as w}from"fs"
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output"
for(let f of d(I))if(f.endsWith(".in")){let s=r(I+"/"+f,"utf8");w(O+"/"+f.slice(0,-3)+".out",s.split("\n").map(l=>[...l].reverse().join("")).join("\n")+(s&&!s.endsWith("\n")?"\n":""))}
