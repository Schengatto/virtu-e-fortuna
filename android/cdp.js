// esegue un'espressione dentro la WebView di prova
(async()=>{const L=await(await fetch('http://127.0.0.1:9222/json')).json(),w=new WebSocket(L[0].webSocketDebuggerUrl);await new Promise(r=>w.onopen=r);
 w.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression:process.argv[2],awaitPromise:true,returnByValue:true,userGesture:true}}));
 const m=JSON.parse((await new Promise(r=>w.onmessage=r)).data);console.log(JSON.stringify(m.result?.exceptionDetails?.exception?.description||m.result?.result?.value));process.exit(0)})().catch(e=>{console.log('CDP',e.message);process.exit(0)});
