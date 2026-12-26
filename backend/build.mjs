import {readFileSync as read,writeFileSync as write,mkdirSync as mkdir,copyFileSync as copy} from 'node:fs'
const dir=process.argv[2]||'.'
for(const name of ['server','.openai','drizzle'])mkdir(dir+'/dist/'+name,{recursive:true})
write(dir+'/dist/server/index.js',['engine.js','levels.js','backend/worker.mjs'].map(n=>read(n,'utf8')).join('\n'))
copy(dir+'/.openai/hosting.json',dir+'/dist/.openai/hosting.json')
copy('backend/0000_scores.sql',dir+'/drizzle/0000_scores.sql')
copy('backend/0000_scores.sql',dir+'/dist/drizzle/0000_scores.sql')
