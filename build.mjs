import {cpSync,mkdirSync} from 'node:fs'; mkdirSync('dist',{recursive:true}); for(const p of ['index.html','src']) cpSync(p,'dist/'+p,{recursive:true});

import {copyFileSync as copyTown} from 'node:fs';
copyTown('town.png','dist/town.png');
