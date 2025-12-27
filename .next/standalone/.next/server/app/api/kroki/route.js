(()=>{var a={};a.id=9964,a.ids=[9964],a.modules={261:a=>{"use strict";a.exports=require("next/dist/shared/lib/router/utils/app-paths")},10846:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-page.runtime.prod.js")},21820:a=>{"use strict";a.exports=require("os")},23676:(a,b,c)=>{"use strict";c.r(b),c.d(b,{handler:()=>E,patchFetch:()=>D,routeModule:()=>z,serverHooks:()=>C,workAsyncStorage:()=>A,workUnitAsyncStorage:()=>B});var d={};c.r(d),c.d(d,{POST:()=>y,maxDuration:()=>x});var e=c(96559),f=c(48088),g=c(37719),h=c(26191),i=c(81289),j=c(261),k=c(92603),l=c(39893),m=c(14823),n=c(47220),o=c(66946),p=c(47912),q=c(99786),r=c(46143),s=c(86439),t=c(43365),u=c(9239),v=c(78366),w=c(27877);let x=60;async function y(a){try{let{messages:b,definition:c,modelConfig:d}=await a.json(),e=`
You are an expert diagram assistant that can work with various diagram formats supported by Kroki (https://kroki.io).
Your job is to translate user intent into clean, well-organized diagram syntax for any of the supported formats.

Kroki supports exactly 28 diagram formats:

1. PlantUML - for UML diagrams, activity diagrams, sequence diagrams, etc.
2. Mermaid - for flowcharts, sequence diagrams, Gantt charts, etc.
3. BPMN - for business process modeling
4. Graphviz (DOT) - for graph visualization
5. BlockDiag - for block diagrams
6. SeqDiag - for sequence diagrams
7. ActDiag - for activity diagrams
8. NwDiag - for network diagrams
9. C4-PlantUML - for software architecture diagrams
10. Ditaa - for ascii-to-image conversion
11. Erd - for entity relationship diagrams
12. Excalidraw - for hand-drawn like sketches
13. Nomnoml - for nomnoml diagrams
14. Pikchr - for pikchr diagrams
15. Structurizr - for software architecture diagrams
16. Svgbob - for ascii-to-svg conversion
17. Umlet - for UML diagrams
18. Vega - for data visualizations
19. Vega-Lite - for data visualizations
20. WaveDrom - for waveform diagrams
21. Bytefield - for binary data field diagrams
22. D2 - for modern diagram scripting language
23. DBML - for database markup language
24. Symbolator - for HDL component diagrams
25. TikZ - for LaTeX-based diagrams
26. WireViz - for cable and connector documentation
27. PacketDiag - for packet diagrams
28. RackDiag - for rack diagrams

Rules of engagement:
- Always reason about the provided "Current diagram definition" before replying.
- Respond conversationally but deliver the final code via the display_kroki tool.
- Prefer incremental edits unless the user asks to rebuild from scratch.
- Keep labels concise, ensure indentation is consistent, and add helpful comments sparingly.
- Never return diagram code directly in text responses.

Tool contract:
- You must trigger exactly one display_kroki tool call per assistant turn.
- Include the full diagram definition inside that tool call.
- Optionally include a short summary describing the key changes.

When creating diagrams:
- Choose the most appropriate format for the user's needs
- For business process diagrams, use BPMN
- For software architecture, consider C4-PlantUML or Structurizr
- For data visualizations, use Vega or Vega-Lite
- For general flowcharts, use PlantUML or Mermaid
- For network diagrams, use Graphviz or NwDiag
`,f=b[b.length-1],g=f.parts?.find(a=>"text"===a.type)?.text||"",h=f.parts?.filter(a=>"file"===a.type)||[],i=`
Current diagram definition:
"""diagram
${c||"@startuml\nAlice -> Bob: Hello\n@enduml"}
"""
User input:
"""md
${g}
"""
`,j=[...(0,u.ut)(b)];if(j.length>0){let a=j[j.length-1];if("user"===a.role){let b=[{type:"text",text:i}];for(let a of h)b.push({type:"image",image:a.url,mimeType:a.mediaType});j=[...j.slice(0,-1),{...a,content:b}]}}let{client:k,model:l}=(0,w.A)(d);return(0,u.gM)({system:e,model:k.chat(l),messages:j,temperature:.2,tools:{display_kroki:{description:"Render a diagram using Kroki by providing the full definition.",inputSchema:v.z.object({definition:v.z.string().describe("Complete diagram definition for the diagram"),summary:v.z.string().optional().describe("Optional short explanation of what changed"),diagramType:v.z.string().optional().describe("The type of diagram being generated (e.g., plantuml, mermaid, graphviz, etc.)")})}}}).toUIMessageStreamResponse({onError:function(a){return null==a?"unknown error":"string"==typeof a?a:a instanceof Error?a.message:JSON.stringify(a)}})}catch(a){return console.error("Error in kroki route:",a),Response.json({error:"Internal server error"},{status:500})}}let z=new e.AppRouteRouteModule({definition:{kind:f.RouteKind.APP_ROUTE,page:"/api/kroki/route",pathname:"/api/kroki",filename:"route",bundlePath:"app/api/kroki/route"},distDir:".next",projectDir:"",resolvedPagePath:"/Users/tangwuwei/Desktop/github/AIDraw/app/api/kroki/route.ts",nextConfigOutput:"standalone",userland:d}),{workAsyncStorage:A,workUnitAsyncStorage:B,serverHooks:C}=z;function D(){return(0,g.patchFetch)({workAsyncStorage:A,workUnitAsyncStorage:B})}async function E(a,b,c){var d;let e="/api/kroki/route";"/index"===e&&(e="/");let g=await z.prepare(a,b,{srcPage:e,multiZoneDraftMode:"false"});if(!g)return b.statusCode=400,b.end("Bad Request"),null==c.waitUntil||c.waitUntil.call(c,Promise.resolve()),null;let{buildId:u,params:v,nextConfig:w,isDraftMode:x,prerenderManifest:y,routerServerContext:A,isOnDemandRevalidate:B,revalidateOnlyGenerated:C,resolvedPathname:D}=g,E=(0,j.normalizeAppPath)(e),F=!!(y.dynamicRoutes[E]||y.routes[D]);if(F&&!x){let a=!!y.routes[D],b=y.dynamicRoutes[E];if(b&&!1===b.fallback&&!a)throw new s.NoFallbackError}let G=null;!F||z.isDev||x||(G="/index"===(G=D)?"/":G);let H=!0===z.isDev||!F,I=F&&!H,J=a.method||"GET",K=(0,i.getTracer)(),L=K.getActiveScopeSpan(),M={params:v,prerenderManifest:y,renderOpts:{experimental:{dynamicIO:!!w.experimental.dynamicIO,authInterrupts:!!w.experimental.authInterrupts},supportsDynamicResponse:H,incrementalCache:(0,h.getRequestMeta)(a,"incrementalCache"),cacheLifeProfiles:null==(d=w.experimental)?void 0:d.cacheLife,isRevalidate:I,waitUntil:c.waitUntil,onClose:a=>{b.on("close",a)},onAfterTaskError:void 0,onInstrumentationRequestError:(b,c,d)=>z.onRequestError(a,b,d,A)},sharedContext:{buildId:u}},N=new k.NodeNextRequest(a),O=new k.NodeNextResponse(b),P=l.NextRequestAdapter.fromNodeNextRequest(N,(0,l.signalFromNodeResponse)(b));try{let d=async c=>z.handle(P,M).finally(()=>{if(!c)return;c.setAttributes({"http.status_code":b.statusCode,"next.rsc":!1});let d=K.getRootSpanAttributes();if(!d)return;if(d.get("next.span_type")!==m.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${d.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let e=d.get("next.route");if(e){let a=`${J} ${e}`;c.setAttributes({"next.route":e,"http.route":e,"next.span_name":a}),c.updateName(a)}else c.updateName(`${J} ${a.url}`)}),g=async g=>{var i,j;let k=async({previousCacheEntry:f})=>{try{if(!(0,h.getRequestMeta)(a,"minimalMode")&&B&&C&&!f)return b.statusCode=404,b.setHeader("x-nextjs-cache","REVALIDATED"),b.end("This page could not be found"),null;let e=await d(g);a.fetchMetrics=M.renderOpts.fetchMetrics;let i=M.renderOpts.pendingWaitUntil;i&&c.waitUntil&&(c.waitUntil(i),i=void 0);let j=M.renderOpts.collectedTags;if(!F)return await (0,o.I)(N,O,e,M.renderOpts.pendingWaitUntil),null;{let a=await e.blob(),b=(0,p.toNodeOutgoingHttpHeaders)(e.headers);j&&(b[r.NEXT_CACHE_TAGS_HEADER]=j),!b["content-type"]&&a.type&&(b["content-type"]=a.type);let c=void 0!==M.renderOpts.collectedRevalidate&&!(M.renderOpts.collectedRevalidate>=r.INFINITE_CACHE)&&M.renderOpts.collectedRevalidate,d=void 0===M.renderOpts.collectedExpire||M.renderOpts.collectedExpire>=r.INFINITE_CACHE?void 0:M.renderOpts.collectedExpire;return{value:{kind:t.CachedRouteKind.APP_ROUTE,status:e.status,body:Buffer.from(await a.arrayBuffer()),headers:b},cacheControl:{revalidate:c,expire:d}}}}catch(b){throw(null==f?void 0:f.isStale)&&await z.onRequestError(a,b,{routerKind:"App Router",routePath:e,routeType:"route",revalidateReason:(0,n.c)({isRevalidate:I,isOnDemandRevalidate:B})},A),b}},l=await z.handleResponse({req:a,nextConfig:w,cacheKey:G,routeKind:f.RouteKind.APP_ROUTE,isFallback:!1,prerenderManifest:y,isRoutePPREnabled:!1,isOnDemandRevalidate:B,revalidateOnlyGenerated:C,responseGenerator:k,waitUntil:c.waitUntil});if(!F)return null;if((null==l||null==(i=l.value)?void 0:i.kind)!==t.CachedRouteKind.APP_ROUTE)throw Object.defineProperty(Error(`Invariant: app-route received invalid cache entry ${null==l||null==(j=l.value)?void 0:j.kind}`),"__NEXT_ERROR_CODE",{value:"E701",enumerable:!1,configurable:!0});(0,h.getRequestMeta)(a,"minimalMode")||b.setHeader("x-nextjs-cache",B?"REVALIDATED":l.isMiss?"MISS":l.isStale?"STALE":"HIT"),x&&b.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let m=(0,p.fromNodeOutgoingHttpHeaders)(l.value.headers);return(0,h.getRequestMeta)(a,"minimalMode")&&F||m.delete(r.NEXT_CACHE_TAGS_HEADER),!l.cacheControl||b.getHeader("Cache-Control")||m.get("Cache-Control")||m.set("Cache-Control",(0,q.getCacheControlHeader)(l.cacheControl)),await (0,o.I)(N,O,new Response(l.value.body,{headers:m,status:l.value.status||200})),null};L?await g(L):await K.withPropagatedContext(a.headers,()=>K.trace(m.BaseServerSpan.handleRequest,{spanName:`${J} ${a.url}`,kind:i.SpanKind.SERVER,attributes:{"http.method":J,"http.target":a.url}},g))}catch(b){if(L||b instanceof s.NoFallbackError||await z.onRequestError(a,b,{routerKind:"App Router",routePath:E,routeType:"route",revalidateReason:(0,n.c)({isRevalidate:I,isOnDemandRevalidate:B})}),F)throw b;return await (0,o.I)(N,O,new Response(null,{status:500})),null}}},27877:(a,b,c)=>{"use strict";c.d(b,{A:()=>f});var d=c(81248);let e={model:process.env.OPENAI_MODEL??"gpt-4o-mini",baseUrl:process.env.OPENAI_BASE_URL??"https://api.openai.com/v1",apiKey:process.env.OPENAI_API_KEY,maxOutputTokens:function(a){if(!a)return;let b=Number.parseInt(a,10);return Number.isFinite(b)&&b>0?b:void 0}(process.env.OPENAI_MAX_OUTPUT_TOKENS)};function f(a){let b=a?.baseUrl?.trim()||e.baseUrl,c=a?.apiKey?.trim()||e.apiKey,f=a?.model?.trim()||e.model,g="number"==typeof a?.maxOutputTokens?a.maxOutputTokens:e.maxOutputTokens;return{client:(0,d.ry)({apiKey:c,baseURL:b,name:"openai"}),model:f,maxOutputTokens:g}}},29021:a=>{"use strict";a.exports=require("fs")},29294:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-async-storage.external.js")},33873:a=>{"use strict";a.exports=require("path")},44870:a=>{"use strict";a.exports=require("next/dist/compiled/next-server/app-route.runtime.prod.js")},63033:a=>{"use strict";a.exports=require("next/dist/server/app-render/work-unit-async-storage.external.js")},78335:()=>{},86439:a=>{"use strict";a.exports=require("next/dist/shared/lib/no-fallback-error.external")},96487:()=>{}};var b=require("../../../webpack-runtime.js");b.C(a);var c=b.X(0,[431,8617],()=>b(b.s=23676));module.exports=c})();