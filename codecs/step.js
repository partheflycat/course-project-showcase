importScripts('./occt-import-js.js')
self.onmessage=async({data})=>{
 try{const occt=await occtimportjs()
 self.postMessage(occt.ReadStepFile(new Uint8Array(data),null))}
 catch{self.postMessage({success:false})}
}
