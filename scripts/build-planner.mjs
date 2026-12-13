import {spawnSync} from 'node:child_process';
import {existsSync,mkdirSync,cpSync,rmSync,readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(import.meta.dirname,'..'),source=resolve(process.argv[2]||process.env.FURNITURE_DESIGNER_DIR||resolve(root,'../furniture-designer'));
const pkg=JSON.parse(readFileSync(resolve(source,'package.json'),'utf8'));
if(pkg.name!=='furniture-designer')throw Error('Select the existing furniture-designer repository.');
function npm(args,cwd){const r=spawnSync(process.execPath,[process.env.npm_execpath,...args],{cwd,stdio:'inherit'});if(r.status!==0)throw Error('npm '+args.join(' ')+' failed: '+r.status);}
npm([existsSync(resolve(source,'package-lock.json'))?'ci':'install','--no-audit','--no-fund'],source);
npm(['run','build','--','--base','./'],source);
const built=resolve(source,'dist'),target=resolve(root,'public/planner-app');
if(!existsSync(resolve(built,'index.html')))throw Error('Planner build missing index.html');
rmSync(target,{recursive:true,force:true});mkdirSync(target,{recursive:true});cpSync(built,target,{recursive:true});
console.log('Integrated planner:',target);
