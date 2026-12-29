// GLB inspections retain geometry and acceleration structures in the module
// cache. Release a group before loading the next, including on smaller hosts.
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

for(const start of [314,405,484,572]){
 const file=fileURLToPath(new URL('./test-regional-'+start+'.mjs',import.meta.url))
 execFileSync(process.execPath,[file],{stdio:'inherit'})
}
