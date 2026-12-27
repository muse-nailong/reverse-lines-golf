import{readFileSync as r}from"fs"
process.stdout.write(r(0,"utf8").split("\n").map(l=>[...l].reverse().join("")).join("\n"))
