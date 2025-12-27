"use strict";exports.id=5806,exports.ids=[5806],exports.modules={27849:(a,b,c)=>{function d(a,b){a.accDescr&&b.setAccDescription?.(a.accDescr),a.accTitle&&b.setAccTitle?.(a.accTitle),a.title&&b.setDiagramTitle?.(a.title)}c.d(b,{S:()=>d}),(0,c(68480).K2)(d,"populateCommonDb")},75806:(a,b,c)=>{c.d(b,{diagram:()=>q});var d=c(27849),e=c(25193),f=c(98075),g=c(68480),h=c(15555),i=g.UI.packet,j=class{constructor(){this.packet=[],this.setAccTitle=g.SV,this.getAccTitle=g.iN,this.setDiagramTitle=g.ke,this.getDiagramTitle=g.ab,this.getAccDescription=g.m7,this.setAccDescription=g.EI}static{(0,g.K2)(this,"PacketDB")}getConfig(){let a=(0,e.$t)({...i,...(0,g.zj)().packet});return a.showBits&&(a.paddingY+=10),a}getPacket(){return this.packet}pushWord(a){a.length>0&&this.packet.push(a)}clear(){(0,g.IU)(),this.packet=[]}},k=(0,g.K2)((a,b)=>{(0,d.S)(a,b);let c=-1,e=[],f=1,{bitsPerRow:h}=b.getConfig();for(let{start:d,end:i,bits:j,label:k}of a.blocks){if(void 0!==d&&void 0!==i&&i<d)throw Error(`Packet block ${d} - ${i} is invalid. End must be greater than start.`);if((d??=c+1)!==c+1)throw Error(`Packet block ${d} - ${i??d} is not contiguous. It should start from ${c+1}.`);if(0===j)throw Error(`Packet block ${d} is invalid. Cannot have a zero bit field.`);for(i??=d+(j??1)-1,j??=i-d+1,c=i,g.Rm.debug(`Packet block ${d} - ${c} with label ${k}`);e.length<=h+1&&b.getPacket().length<1e4;){let[a,c]=l({start:d,end:i,bits:j,label:k},f,h);if(e.push(a),a.end+1===f*h&&(b.pushWord(e),e=[],f++),!c)break;({start:d,end:i,bits:j,label:k}=c)}}b.pushWord(e)},"populate"),l=(0,g.K2)((a,b,c)=>{if(void 0===a.start)throw Error("start should have been set during first phase");if(void 0===a.end)throw Error("end should have been set during first phase");if(a.start>a.end)throw Error(`Block start ${a.start} is greater than block end ${a.end}.`);if(a.end+1<=b*c)return[a,void 0];let d=b*c-1,e=b*c;return[{start:a.start,end:d,label:a.label,bits:d-a.start},{start:e,end:a.end,label:a.label,bits:a.end-e}]},"getNextFittingBlock"),m={parser:{yy:void 0},parse:(0,g.K2)(async a=>{let b=await (0,h.qg)("packet",a),c=m.parser?.yy;if(!(c instanceof j))throw Error("parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");g.Rm.debug(b),k(b,c)},"parse")},n=(0,g.K2)((a,b,c,d)=>{let e=d.db,h=e.getConfig(),{rowHeight:i,paddingY:j,bitWidth:k,bitsPerRow:l}=h,m=e.getPacket(),n=e.getDiagramTitle(),p=i+j,q=p*(m.length+1)-(n?0:i),r=k*l+2,s=(0,f.D)(b);for(let[a,b]of(s.attr("viewbox",`0 0 ${r} ${q}`),(0,g.a$)(s,q,r,h.useMaxWidth),m.entries()))o(s,b,a,h);s.append("text").text(n).attr("x",r/2).attr("y",q-p/2).attr("dominant-baseline","middle").attr("text-anchor","middle").attr("class","packetTitle")},"draw"),o=(0,g.K2)((a,b,c,{rowHeight:d,paddingX:e,paddingY:f,bitWidth:g,bitsPerRow:h,showBits:i})=>{let j=a.append("g"),k=c*(d+f)+f;for(let a of b){let b=a.start%h*g+1,c=(a.end-a.start+1)*g-e;if(j.append("rect").attr("x",b).attr("y",k).attr("width",c).attr("height",d).attr("class","packetBlock"),j.append("text").attr("x",b+c/2).attr("y",k+d/2).attr("class","packetLabel").attr("dominant-baseline","middle").attr("text-anchor","middle").text(a.label),!i)continue;let f=a.end===a.start,l=k-2;j.append("text").attr("x",b+(f?c/2:0)).attr("y",l).attr("class","packetByte start").attr("dominant-baseline","auto").attr("text-anchor",f?"middle":"start").text(a.start),f||j.append("text").attr("x",b+c).attr("y",l).attr("class","packetByte end").attr("dominant-baseline","auto").attr("text-anchor","end").text(a.end)}},"drawWord"),p={byteFontSize:"10px",startByteColor:"black",endByteColor:"black",labelColor:"black",labelFontSize:"12px",titleColor:"black",titleFontSize:"14px",blockStrokeColor:"black",blockStrokeWidth:"1",blockFillColor:"#efefef"},q={parser:m,get db(){return new j},renderer:{draw:n},styles:(0,g.K2)(({packet:a}={})=>{let b=(0,e.$t)(p,a);return`
	.packetByte {
		font-size: ${b.byteFontSize};
	}
	.packetByte.start {
		fill: ${b.startByteColor};
	}
	.packetByte.end {
		fill: ${b.endByteColor};
	}
	.packetLabel {
		fill: ${b.labelColor};
		font-size: ${b.labelFontSize};
	}
	.packetTitle {
		fill: ${b.titleColor};
		font-size: ${b.titleFontSize};
	}
	.packetBlock {
		stroke: ${b.blockStrokeColor};
		stroke-width: ${b.blockStrokeWidth};
		fill: ${b.blockFillColor};
	}
	`},"styles")}}};