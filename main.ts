import{readdirSync,readFileSync,writeFileSync}from"node:fs";
const file=readdirSync("/input")[0];
const data=readFileSync("/input/"+file);
for(let i=0;i<data.length;i++){const c=data[i]|32;if(c>96&c<123)data[i]^=32}
writeFileSync("/output/"+file.slice(0,-3)+".out",data);
