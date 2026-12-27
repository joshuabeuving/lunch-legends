import {cpSync,mkdirSync} from 'node:fs'; mkdirSync('dist',{recursive:true}); for(const p of ['index.html','src']) cpSync(p,'dist/'+p,{recursive:true});

import {copyFileSync as copyTown} from 'node:fs';
copyTown('town.png','dist/town.png');

copyTown('c1978827c51a733807d222e013df341f440569ff9366838dd1197dffb7f04e8a.png','dist/banting-comic.png');
