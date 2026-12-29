var T3L=(()=>{var dv=Object.create;var mo=Object.defineProperty;var pv=Object.getOwnPropertyDescriptor;var mv=Object.getOwnPropertyNames;var gv=Object.getPrototypeOf,xv=Object.prototype.hasOwnProperty;var yv=(a,e)=>()=>{try{return e||a((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},vv=(a,e)=>{for(var t in e)mo(a,t,{get:e[t],enumerable:!0})},Qf=(a,e,t,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let l of mv(e))!xv.call(a,l)&&l!==t&&mo(a,l,{get:()=>e[l],enumerable:!(s=pv(e,l))||s.enumerable});return a};var _v=(a,e,t)=>(t=a!=null?dv(gv(a)):{},Qf(e||!a||!a.__esModule?mo(t,"default",{value:a,enumerable:!0}):t,a)),Sv=a=>Qf(mo({},"__esModule",{value:!0}),a);var am=yv((rm,Mc)=>{var sm=(()=>{var a=Object.defineProperty,e=Object.getOwnPropertyDescriptor,t=Object.getOwnPropertyNames,s=Object.prototype.hasOwnProperty,l=(n,i)=>{for(var r in i)a(n,r,{get:i[r],enumerable:!0})},u=(n,i,r,o)=>{if(i&&typeof i=="object"||typeof i=="function")for(let c of t(i))!s.call(n,c)&&c!==r&&a(n,c,{get:()=>i[c],enumerable:!(o=e(i,c))||o.enumerable});return n},f=n=>u(a({},"__esModule",{value:!0}),n),p={};l(p,{BoundingBox:()=>Se,Font:()=>Yf,Glyph:()=>Xs,Path:()=>We,_parse:()=>fe,load:()=>uv,loadSync:()=>hv,parse:()=>cv});var m=0,x=-3;function v(){this.table=new Uint16Array(16),this.trans=new Uint16Array(288)}function M(n,i){this.source=n,this.sourceIndex=0,this.tag=0,this.bitcount=0,this.dest=i,this.destLen=0,this.ltree=new v,this.dtree=new v}var S=new v,T=new v,C=new Uint8Array(30),L=new Uint16Array(30),A=new Uint8Array(30),w=new Uint16Array(30),B=new Uint8Array([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),G=new v,N=new Uint8Array(320);function W(n,i,r,o){var c,h;for(c=0;c<r;++c)n[c]=0;for(c=0;c<30-r;++c)n[c+r]=c/r|0;for(h=o,c=0;c<30;++c)i[c]=h,h+=1<<n[c]}function k(n,i){var r;for(r=0;r<7;++r)n.table[r]=0;for(n.table[7]=24,n.table[8]=152,n.table[9]=112,r=0;r<24;++r)n.trans[r]=256+r;for(r=0;r<144;++r)n.trans[24+r]=r;for(r=0;r<8;++r)n.trans[168+r]=280+r;for(r=0;r<112;++r)n.trans[176+r]=144+r;for(r=0;r<5;++r)i.table[r]=0;for(i.table[5]=32,r=0;r<32;++r)i.trans[r]=r}var E=new Uint16Array(16);function O(n,i,r,o){var c,h;for(c=0;c<16;++c)n.table[c]=0;for(c=0;c<o;++c)n.table[i[r+c]]++;for(n.table[0]=0,h=0,c=0;c<16;++c)E[c]=h,h+=n.table[c];for(c=0;c<o;++c)i[r+c]&&(n.trans[E[i[r+c]]++]=c)}function Q(n){n.bitcount--||(n.tag=n.source[n.sourceIndex++],n.bitcount=7);var i=n.tag&1;return n.tag>>>=1,i}function H(n,i,r){if(!i)return r;for(;n.bitcount<24;)n.tag|=n.source[n.sourceIndex++]<<n.bitcount,n.bitcount+=8;var o=n.tag&65535>>>16-i;return n.tag>>>=i,n.bitcount-=i,o+r}function K(n,i){for(;n.bitcount<24;)n.tag|=n.source[n.sourceIndex++]<<n.bitcount,n.bitcount+=8;var r=0,o=0,c=0,h=n.tag;do o=2*o+(h&1),h>>>=1,++c,r+=i.table[c],o-=i.table[c];while(o>=0);return n.tag=h,n.bitcount-=c,i.trans[r+o]}function ce(n,i,r){var o,c,h,d,g,y;for(o=H(n,5,257),c=H(n,5,1),h=H(n,4,4),d=0;d<19;++d)N[d]=0;for(d=0;d<h;++d){var b=H(n,3,0);N[B[d]]=b}for(O(G,N,0,19),g=0;g<o+c;){var _=K(n,G);switch(_){case 16:var P=N[g-1];for(y=H(n,2,3);y;--y)N[g++]=P;break;case 17:for(y=H(n,3,3);y;--y)N[g++]=0;break;case 18:for(y=H(n,7,11);y;--y)N[g++]=0;break;default:N[g++]=_;break}}O(i,N,0,o),O(r,N,o,c)}function J(n,i,r){for(;;){var o=K(n,i);if(o===256)return m;if(o<256)n.dest[n.destLen++]=o;else{var c,h,d,g;for(o-=257,c=H(n,C[o],L[o]),h=K(n,r),d=n.destLen-H(n,A[h],w[h]),g=d;g<d+c;++g)n.dest[n.destLen++]=n.dest[g]}}}function ae(n){for(var i,r,o;n.bitcount>8;)n.sourceIndex--,n.bitcount-=8;if(i=n.source[n.sourceIndex+1],i=256*i+n.source[n.sourceIndex],r=n.source[n.sourceIndex+3],r=256*r+n.source[n.sourceIndex+2],i!==(~r&65535))return x;for(n.sourceIndex+=4,o=i;o;--o)n.dest[n.destLen++]=n.source[n.sourceIndex++];return n.bitcount=0,m}function oe(n,i){var r=new M(n,i),o,c,h;do{switch(o=Q(r),c=H(r,2,0),c){case 0:h=ae(r);break;case 1:h=J(r,S,T);break;case 2:ce(r,r.ltree,r.dtree),h=J(r,r.ltree,r.dtree);break;default:h=x}if(h!==m)throw new Error("Data error")}while(!o);return r.destLen<r.dest.length?typeof r.dest.slice=="function"?r.dest.slice(0,r.destLen):r.dest.subarray(0,r.destLen):r.dest}k(S,T),W(C,L,4,3),W(A,w,2,1),C[28]=0,L[28]=258;function xe(n,i,r,o,c){return Math.pow(1-c,3)*n+3*Math.pow(1-c,2)*c*i+3*(1-c)*Math.pow(c,2)*r+Math.pow(c,3)*o}function ie(){this.x1=Number.NaN,this.y1=Number.NaN,this.x2=Number.NaN,this.y2=Number.NaN}ie.prototype.isEmpty=function(){return isNaN(this.x1)||isNaN(this.y1)||isNaN(this.x2)||isNaN(this.y2)},ie.prototype.addPoint=function(n,i){typeof n=="number"&&((isNaN(this.x1)||isNaN(this.x2))&&(this.x1=n,this.x2=n),n<this.x1&&(this.x1=n),n>this.x2&&(this.x2=n)),typeof i=="number"&&((isNaN(this.y1)||isNaN(this.y2))&&(this.y1=i,this.y2=i),i<this.y1&&(this.y1=i),i>this.y2&&(this.y2=i))},ie.prototype.addX=function(n){this.addPoint(n,null)},ie.prototype.addY=function(n){this.addPoint(null,n)},ie.prototype.addBezier=function(n,i,r,o,c,h,d,g){let y=[n,i],b=[r,o],_=[c,h],P=[d,g];this.addPoint(n,i),this.addPoint(d,g);for(let D=0;D<=1;D++){let $=6*y[D]-12*b[D]+6*_[D],z=-3*y[D]+9*b[D]-9*_[D]+3*P[D],q=3*b[D]-3*y[D];if(z===0){if($===0)continue;let at=-q/$;0<at&&at<1&&(D===0&&this.addX(xe(y[D],b[D],_[D],P[D],at)),D===1&&this.addY(xe(y[D],b[D],_[D],P[D],at)));continue}let ue=Math.pow($,2)-4*q*z;if(ue<0)continue;let Te=(-$+Math.sqrt(ue))/(2*z);0<Te&&Te<1&&(D===0&&this.addX(xe(y[D],b[D],_[D],P[D],Te)),D===1&&this.addY(xe(y[D],b[D],_[D],P[D],Te)));let Fe=(-$-Math.sqrt(ue))/(2*z);0<Fe&&Fe<1&&(D===0&&this.addX(xe(y[D],b[D],_[D],P[D],Fe)),D===1&&this.addY(xe(y[D],b[D],_[D],P[D],Fe)))}},ie.prototype.addQuad=function(n,i,r,o,c,h){let d=n+.6666666666666666*(r-n),g=i+2/3*(o-i),y=d+1/3*(c-n),b=g+1/3*(h-i);this.addBezier(n,i,d,g,y,b,c,h)};var Se=ie;function re(){this.commands=[],this.fill="black",this.stroke=null,this.strokeWidth=1}var _e={};function Pe(n,i){let[r,o=0]=String(n).split(/e/i);return+(r+"e"+(+o+i))}function Xe(n,i){let r=Math.floor(n),o=n-r;if(_e[i]||(_e[i]={}),_e[i][o]!==void 0){let h=_e[i][o];return r+h}let c=Pe(Math.round(Pe(o,i)),-i);return _e[i][o]=c,r+c}function dt(n){let i=[[]],r=0,o=0;for(let c=0;c<n.length;c+=1){let h=i[i.length-1],d=n[c],g=h[0],y=h[1],b=h[h.length-1],_=n[c+1];h.push(d),d.type==="M"?(r=d.x,o=d.y):d.type==="L"&&(!_||_.type==="Z")?Math.abs(d.x-r)>1||Math.abs(d.y-o)>1||h.pop():d.type==="L"&&b&&b.x===d.x&&b.y===d.y?h.pop():d.type==="Z"&&(g&&y&&b&&g.type==="M"&&y.type==="L"&&b.type==="L"&&b.x===g.x&&b.y===g.y&&(h.shift(),h[0].type="M"),c+1<n.length&&i.push([]))}return n=[].concat.apply([],i),n}function pe(n){return Object.assign({},{decimalPlaces:2,optimize:!0,flipY:!0,flipYBase:void 0,scale:1,x:0,y:0},n)}function Be(n){return parseInt(n)===n&&(n={decimalPlaces:n,flipY:!1}),Object.assign({},{decimalPlaces:2,optimize:!0,flipY:!0,flipYBase:void 0},n)}re.prototype.fromSVG=function(n,i={}){typeof SVGPathElement<"u"&&n instanceof SVGPathElement&&(n=n.getAttribute("d")),i=pe(i),this.commands=[];let r="0123456789",o="MmLlQqCcZzHhVv",c="SsTtAa",h="-+",d={},g=[""],y=!1;function b(z){return z.filter(q=>q.length).map(q=>{let ue=parseFloat(q);return(i.decimalPlaces||i.decimalPlaces===0)&&(ue=Xe(ue,i.decimalPlaces)),ue})}function _(z){if(!this.commands.length)return z;let q=this.commands[this.commands.length-1];for(let ue=0;ue<z.length;ue++)z[ue]+=q[ue&1?"y":"x"];return z}function P(){if(d.type===void 0)return;let z=d.type.toUpperCase(),q=z!=="Z"&&d.type.toUpperCase()!==d.type,ue=b(g);if(g=[""],!ue.length&&z!=="Z")return;q&&z!=="H"&&z!=="V"&&(ue=_.apply(this,[ue]));let Te=this.commands.length&&this.commands[this.commands.length-1].x||0,Fe=this.commands.length&&this.commands[this.commands.length-1].y||0;switch(z){case"M":this.moveTo(...ue);break;case"L":this.lineTo(...ue);break;case"V":for(let at=0;at<ue.length;at++){let bt=0;q&&(bt=this.commands.length&&this.commands[this.commands.length-1].y||0),this.lineTo(Te,ue[at]+bt)}break;case"H":for(let at=0;at<ue.length;at++){let bt=0;q&&(bt=this.commands.length&&this.commands[this.commands.length-1].x||0),this.lineTo(ue[at]+bt,Fe)}break;case"C":this.bezierCurveTo(...ue);break;case"Q":this.quadraticCurveTo(...ue);break;case"Z":(this.commands.length<1||this.commands[this.commands.length-1].type!=="Z")&&this.close();break}if(this.commands.length)for(let at in this.commands[this.commands.length-1])this.commands[this.commands.length-1][at]===void 0&&(this.commands[this.commands.length-1][at]=0)}for(let z=0;z<n.length;z++){let q=n.charAt(z),ue=g[g.length-1];if(r.indexOf(q)>-1)g[g.length-1]+=q;else if(h.indexOf(q)>-1)if(!d.type&&!this.commands.length&&(d.type="L"),q==="-")!d.type||ue.indexOf("-")>0?y=!0:ue.length?g.push("-"):g[g.length-1]=q;else if(!d.type||ue.length>0)y=!0;else continue;else if(o.indexOf(q)>-1)d.type?(P.apply(this),d={type:q}):d.type=q;else{if(c.indexOf(q)>-1)throw new Error("Unsupported path command: "+q+". Currently supported commands are "+o.split("").join(", ")+".");` ,	
\r\f\v`.indexOf(q)>-1?g.push(""):q==="."?!d.type||ue.indexOf(q)>-1?y=!0:g[g.length-1]+=q:y=!0}if(y)throw new Error("Unexpected character: "+q+" at offset "+z)}P.apply(this),i.optimize&&(this.commands=dt(this.commands));let D=i.flipY,$=i.flipYBase;if(D===!0&&i.flipYBase===void 0){let z=this.getBoundingBox();$=z.y1+z.y2}for(let z in this.commands){let q=this.commands[z];for(let ue in q)["x","x1","x2"].includes(ue)?this.commands[z][ue]=i.x+q[ue]*i.scale:["y","y1","y2"].includes(ue)&&(this.commands[z][ue]=i.y+(D?$-q[ue]:q[ue])*i.scale)}return this},re.fromSVG=function(n,i){return new re().fromSVG(n,i)},re.prototype.moveTo=function(n,i){this.commands.push({type:"M",x:n,y:i})},re.prototype.lineTo=function(n,i){this.commands.push({type:"L",x:n,y:i})},re.prototype.curveTo=re.prototype.bezierCurveTo=function(n,i,r,o,c,h){this.commands.push({type:"C",x1:n,y1:i,x2:r,y2:o,x:c,y:h})},re.prototype.quadTo=re.prototype.quadraticCurveTo=function(n,i,r,o){this.commands.push({type:"Q",x1:n,y1:i,x:r,y:o})},re.prototype.close=re.prototype.closePath=function(){this.commands.push({type:"Z"})},re.prototype.extend=function(n){if(n.commands)n=n.commands;else if(n instanceof Se){let i=n;this.moveTo(i.x1,i.y1),this.lineTo(i.x2,i.y1),this.lineTo(i.x2,i.y2),this.lineTo(i.x1,i.y2),this.close();return}Array.prototype.push.apply(this.commands,n)},re.prototype.getBoundingBox=function(){let n=new Se,i=0,r=0,o=0,c=0;for(let h=0;h<this.commands.length;h++){let d=this.commands[h];switch(d.type){case"M":n.addPoint(d.x,d.y),i=o=d.x,r=c=d.y;break;case"L":n.addPoint(d.x,d.y),o=d.x,c=d.y;break;case"Q":n.addQuad(o,c,d.x1,d.y1,d.x,d.y),o=d.x,c=d.y;break;case"C":n.addBezier(o,c,d.x1,d.y1,d.x2,d.y2,d.x,d.y),o=d.x,c=d.y;break;case"Z":o=i,c=r;break;default:throw new Error("Unexpected path command "+d.type)}}return n.isEmpty()&&n.addPoint(0,0),n},re.prototype.draw=function(n){let i=this._layers;if(i&&i.length){for(let o=0;o<i.length;o++)this.draw.call(i[o],n);return}let r=this._image;if(r){n.drawImage(r.image,r.x,r.y,r.width,r.height);return}n.beginPath();for(let o=0;o<this.commands.length;o+=1){let c=this.commands[o];c.type==="M"?n.moveTo(c.x,c.y):c.type==="L"?n.lineTo(c.x,c.y):c.type==="C"?n.bezierCurveTo(c.x1,c.y1,c.x2,c.y2,c.x,c.y):c.type==="Q"?n.quadraticCurveTo(c.x1,c.y1,c.x,c.y):c.type==="Z"&&this.stroke&&this.strokeWidth&&n.closePath()}this.fill&&(n.fillStyle=this.fill,n.fill()),this.stroke&&(n.strokeStyle=this.stroke,n.lineWidth=this.strokeWidth,n.stroke())},re.prototype.toPathData=function(n){n=Be(n);function i(g){let y=Xe(g,n.decimalPlaces);return Math.round(g)===y?""+y:y.toFixed(n.decimalPlaces)}function r(){let g="";for(let y=0;y<arguments.length;y+=1){let b=i(arguments[y]);y>0&&!b.startsWith("-")&&(g+=" "),g+=b}return g}let o=this.commands;n.optimize&&(o=JSON.parse(JSON.stringify(this.commands)),o=dt(o));let c=n.flipY,h=n.flipYBase;if(c===!0&&h===void 0){let g=new re;g.extend(o);let y=g.getBoundingBox();h=y.y1+y.y2}let d="";for(let g=0;g<o.length;g+=1){let y=o[g];y.type==="M"?d+="M"+r(y.x,c?h-y.y:y.y):y.type==="L"?d+="L"+r(y.x,c?h-y.y:y.y):y.type==="C"?d+="C"+r(y.x1,c?h-y.y1:y.y1,y.x2,c?h-y.y2:y.y2,y.x,c?h-y.y:y.y):y.type==="Q"?d+="Q"+r(y.x1,c?h-y.y1:y.y1,y.x,c?h-y.y:y.y):y.type==="Z"&&(d+="Z")}return d},re.prototype.toSVG=function(n,i){this._layers&&this._layers.length&&console.warn("toSVG() does not support colr font layers yet"),this._image&&console.warn("toSVG() does not support SVG glyphs yet"),i||(i=this.toPathData(n));let r='<path d="';return r+=i,r+='"',this.fill!==void 0&&this.fill!=="black"&&(this.fill===null?r+=' fill="none"':r+=' fill="'+this.fill+'"'),this.stroke&&(r+=' stroke="'+this.stroke+'" stroke-width="'+this.strokeWidth+'"'),r+="/>",r},re.prototype.toDOMElement=function(n,i){this._layers&&this._layers.length&&console.warn("toDOMElement() does not support colr font layers yet"),i||(i=this.toPathData(n));let r=document.createElementNS("http://www.w3.org/2000/svg","path");return r.setAttribute("d",i),this.fill!==void 0&&this.fill!=="black"&&(this.fill===null?r.setAttribute("fill","none"):r.setAttribute("fill",this.fill)),this.stroke&&(r.setAttribute("stroke",this.stroke),r.setAttribute("stroke-width",this.strokeWidth)),r};var We=re;function it(n){throw new Error(n)}function ke(n,i){n||it(i)}var ye={fail:it,argument:ke,assert:ke},Bt=32768,rt=2147483648,_t=-32768,Rt=32767+1/65536,ve={},ne={},he={};function ze(n){return function(){return n}}ne.BYTE=function(n){return ye.argument(n>=0&&n<=255,"Byte value should be between 0 and 255."),[n]},he.BYTE=ze(1),ne.CHAR=function(n){return[n.charCodeAt(0)]},he.CHAR=ze(1),ne.CHARARRAY=function(n){(n===null||typeof n>"u")&&(n="",console.warn("CHARARRAY with undefined or null value encountered and treated as an empty string. This is probably caused by a missing glyph name."));let i=[];for(let r=0;r<n.length;r+=1)i[r]=n.charCodeAt(r);return i},he.CHARARRAY=function(n){return typeof n>"u"?0:n.length},ne.USHORT=function(n){return[n>>8&255,n&255]},he.USHORT=ze(2),ne.SHORT=function(n){return n>=Bt&&(n=-(2*Bt-n)),[n>>8&255,n&255]},he.SHORT=ze(2),ne.UINT24=function(n){return[n>>16&255,n>>8&255,n&255]},he.UINT24=ze(3),ne.ULONG=function(n){return[n>>24&255,n>>16&255,n>>8&255,n&255]},he.ULONG=ze(4),ne.LONG=function(n){return n>=rt&&(n=-(2*rt-n)),[n>>24&255,n>>16&255,n>>8&255,n&255]},he.LONG=ze(4),ne.FLOAT=function(n){if(n>Rt||n<_t)throw new Error(`Value ${n} is outside the range of representable values in 16.16 format`);let i=Math.round(n*65536)<<0;return ne.ULONG(i)},he.FLOAT=he.ULONG,ne.FIXED=ne.ULONG,he.FIXED=he.ULONG,ne.FWORD=ne.SHORT,he.FWORD=he.SHORT,ne.UFWORD=ne.USHORT,he.UFWORD=he.USHORT,ne.F2DOT14=function(n){return ne.USHORT(n*16384)},he.F2DOT14=he.USHORT,ne.LONGDATETIME=function(n){return[0,0,0,0,n>>24&255,n>>16&255,n>>8&255,n&255]},he.LONGDATETIME=ze(8),ne.TAG=function(n){return ye.argument(n.length===4,"Tag should be exactly 4 ASCII characters."),[n.charCodeAt(0),n.charCodeAt(1),n.charCodeAt(2),n.charCodeAt(3)]},he.TAG=ze(4),ne.Card8=ne.BYTE,he.Card8=he.BYTE,ne.Card16=ne.USHORT,he.Card16=he.USHORT,ne.OffSize=ne.BYTE,he.OffSize=he.BYTE,ne.SID=ne.USHORT,he.SID=he.USHORT,ne.NUMBER=function(n){return n>=-107&&n<=107?[n+139]:n>=108&&n<=1131?(n=n-108,[(n>>8)+247,n&255]):n>=-1131&&n<=-108?(n=-n-108,[(n>>8)+251,n&255]):n>=-32768&&n<=32767?ne.NUMBER16(n):ne.NUMBER32(n)},he.NUMBER=function(n){return ne.NUMBER(n).length},ne.NUMBER16=function(n){return[28,n>>8&255,n&255]},he.NUMBER16=ze(3),ne.NUMBER32=function(n){return[29,n>>24&255,n>>16&255,n>>8&255,n&255]},he.NUMBER32=ze(5),ne.REAL=function(n){let i=n.toString(),r=/\.(\d*?)(?:9{5,20}|0{5,20})\d{0,2}(?:e(.+)|$)/.exec(i);if(r){let h=parseFloat("1e"+((r[2]?+r[2]:0)+r[1].length));i=(Math.round(n*h)/h).toString()}let o="";for(let h=0,d=i.length;h<d;h+=1){let g=i[h];g==="e"?o+=i[++h]==="-"?"c":"b":g==="."?o+="a":g==="-"?o+="e":o+=g}o+=o.length&1?"f":"ff";let c=[30];for(let h=0,d=o.length;h<d;h+=2)c.push(parseInt(o.substr(h,2),16));return c},he.REAL=function(n){return ne.REAL(n).length},ne.NAME=ne.CHARARRAY,he.NAME=he.CHARARRAY,ne.STRING=ne.CHARARRAY,he.STRING=he.CHARARRAY,ve.UTF8=function(n,i,r){let o=[],c=r;for(let h=0;h<c;h++,i+=1)o[h]=n.getUint8(i);return String.fromCharCode.apply(null,o)},ve.UTF16=function(n,i,r){let o=[],c=r/2;for(let h=0;h<c;h++,i+=2)o[h]=n.getUint16(i);return String.fromCharCode.apply(null,o)},ne.UTF16=function(n){let i=[];for(let r=0;r<n.length;r+=1){let o=n.charCodeAt(r);i[i.length]=o>>8&255,i[i.length]=o&255}return i},he.UTF16=function(n){return n.length*2};var Le={"x-mac-croatian":"\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\u0160\u2122\xB4\xA8\u2260\u017D\xD8\u221E\xB1\u2264\u2265\u2206\xB5\u2202\u2211\u220F\u0161\u222B\xAA\xBA\u03A9\u017E\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u0106\xAB\u010C\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u0110\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\uF8FF\xA9\u2044\u20AC\u2039\u203A\xC6\xBB\u2013\xB7\u201A\u201E\u2030\xC2\u0107\xC1\u010D\xC8\xCD\xCE\xCF\xCC\xD3\xD4\u0111\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u03C0\xCB\u02DA\xB8\xCA\xE6\u02C7","x-mac-cyrillic":"\u0410\u0411\u0412\u0413\u0414\u0415\u0416\u0417\u0418\u0419\u041A\u041B\u041C\u041D\u041E\u041F\u0420\u0421\u0422\u0423\u0424\u0425\u0426\u0427\u0428\u0429\u042A\u042B\u042C\u042D\u042E\u042F\u2020\xB0\u0490\xA3\xA7\u2022\xB6\u0406\xAE\xA9\u2122\u0402\u0452\u2260\u0403\u0453\u221E\xB1\u2264\u2265\u0456\xB5\u0491\u0408\u0404\u0454\u0407\u0457\u0409\u0459\u040A\u045A\u0458\u0405\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\u040B\u045B\u040C\u045C\u0455\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u201E\u040E\u045E\u040F\u045F\u2116\u0401\u0451\u044F\u0430\u0431\u0432\u0433\u0434\u0435\u0436\u0437\u0438\u0439\u043A\u043B\u043C\u043D\u043E\u043F\u0440\u0441\u0442\u0443\u0444\u0445\u0446\u0447\u0448\u0449\u044A\u044B\u044C\u044D\u044E","x-mac-gaelic":"\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u1E02\xB1\u2264\u2265\u1E03\u010A\u010B\u1E0A\u1E0B\u1E1E\u1E1F\u0120\u0121\u1E40\xE6\xF8\u1E41\u1E56\u1E57\u027C\u0192\u017F\u1E60\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\u1E61\u1E9B\xFF\u0178\u1E6A\u20AC\u2039\u203A\u0176\u0177\u1E6B\xB7\u1EF2\u1EF3\u204A\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\u2663\xD2\xDA\xDB\xD9\u0131\xDD\xFD\u0174\u0175\u1E84\u1E85\u1E80\u1E81\u1E82\u1E83","x-mac-greek":"\xC4\xB9\xB2\xC9\xB3\xD6\xDC\u0385\xE0\xE2\xE4\u0384\xA8\xE7\xE9\xE8\xEA\xEB\xA3\u2122\xEE\xEF\u2022\xBD\u2030\xF4\xF6\xA6\u20AC\xF9\xFB\xFC\u2020\u0393\u0394\u0398\u039B\u039E\u03A0\xDF\xAE\xA9\u03A3\u03AA\xA7\u2260\xB0\xB7\u0391\xB1\u2264\u2265\xA5\u0392\u0395\u0396\u0397\u0399\u039A\u039C\u03A6\u03AB\u03A8\u03A9\u03AC\u039D\xAC\u039F\u03A1\u2248\u03A4\xAB\xBB\u2026\xA0\u03A5\u03A7\u0386\u0388\u0153\u2013\u2015\u201C\u201D\u2018\u2019\xF7\u0389\u038A\u038C\u038E\u03AD\u03AE\u03AF\u03CC\u038F\u03CD\u03B1\u03B2\u03C8\u03B4\u03B5\u03C6\u03B3\u03B7\u03B9\u03BE\u03BA\u03BB\u03BC\u03BD\u03BF\u03C0\u03CE\u03C1\u03C3\u03C4\u03B8\u03C9\u03C2\u03C7\u03C5\u03B6\u03CA\u03CB\u0390\u03B0\xAD","x-mac-icelandic":"\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\xDD\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\xD0\xF0\xDE\xFE\xFD\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7","x-mac-inuit":"\u1403\u1404\u1405\u1406\u140A\u140B\u1431\u1432\u1433\u1434\u1438\u1439\u1449\u144E\u144F\u1450\u1451\u1455\u1456\u1466\u146D\u146E\u146F\u1470\u1472\u1473\u1483\u148B\u148C\u148D\u148E\u1490\u1491\xB0\u14A1\u14A5\u14A6\u2022\xB6\u14A7\xAE\xA9\u2122\u14A8\u14AA\u14AB\u14BB\u14C2\u14C3\u14C4\u14C5\u14C7\u14C8\u14D0\u14EF\u14F0\u14F1\u14F2\u14F4\u14F5\u1505\u14D5\u14D6\u14D7\u14D8\u14DA\u14DB\u14EA\u1528\u1529\u152A\u152B\u152D\u2026\xA0\u152E\u153E\u1555\u1556\u1557\u2013\u2014\u201C\u201D\u2018\u2019\u1558\u1559\u155A\u155D\u1546\u1547\u1548\u1549\u154B\u154C\u1550\u157F\u1580\u1581\u1582\u1583\u1584\u1585\u158F\u1590\u1591\u1592\u1593\u1594\u1595\u1671\u1672\u1673\u1674\u1675\u1676\u1596\u15A0\u15A1\u15A2\u15A3\u15A4\u15A5\u15A6\u157C\u0141\u0142","x-mac-ce":"\xC4\u0100\u0101\xC9\u0104\xD6\xDC\xE1\u0105\u010C\xE4\u010D\u0106\u0107\xE9\u0179\u017A\u010E\xED\u010F\u0112\u0113\u0116\xF3\u0117\xF4\xF6\xF5\xFA\u011A\u011B\xFC\u2020\xB0\u0118\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\u0119\xA8\u2260\u0123\u012E\u012F\u012A\u2264\u2265\u012B\u0136\u2202\u2211\u0142\u013B\u013C\u013D\u013E\u0139\u013A\u0145\u0146\u0143\xAC\u221A\u0144\u0147\u2206\xAB\xBB\u2026\xA0\u0148\u0150\xD5\u0151\u014C\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\u014D\u0154\u0155\u0158\u2039\u203A\u0159\u0156\u0157\u0160\u201A\u201E\u0161\u015A\u015B\xC1\u0164\u0165\xCD\u017D\u017E\u016A\xD3\xD4\u016B\u016E\xDA\u016F\u0170\u0171\u0172\u0173\xDD\xFD\u0137\u017B\u0141\u017C\u0122\u02C7",macintosh:"\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\uFB01\uFB02\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7","x-mac-romanian":"\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\u0102\u0218\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\u0103\u0219\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\u021A\u021B\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7","x-mac-turkish":"\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u011E\u011F\u0130\u0131\u015E\u015F\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\uF8A0\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7"};ve.MACSTRING=function(n,i,r,o){let c=Le[o];if(c===void 0)return;let h="";for(let d=0;d<r;d++){let g=n.getUint8(i+d);g<=127?h+=String.fromCharCode(g):h+=c[g&127]}return h};var ht=typeof WeakMap=="function"&&new WeakMap,et,Tt=function(n){if(!et){et={};for(let c in Le)et[c]=new String(c)}let i=et[n];if(i===void 0)return;if(ht){let c=ht.get(i);if(c!==void 0)return c}let r=Le[n];if(r===void 0)return;let o={};for(let c=0;c<r.length;c++)o[r.charCodeAt(c)]=c+128;return ht&&ht.set(i,o),o};ne.MACSTRING=function(n,i){let r=Tt(i);if(r===void 0)return;let o=[];for(let c=0;c<n.length;c++){let h=n.charCodeAt(c);if(h>=128&&(h=r[h],h===void 0))return;o[c]=h}return o},he.MACSTRING=function(n,i){let r=ne.MACSTRING(n,i);return r!==void 0?r.length:0};function Et(n){return n>=-128&&n<=127}function Lt(n,i,r){let o=0,c=n.length;for(;i<c&&o<64&&n[i]===0;)++i,++o;return r.push(128|o-1),i}function Z(n,i,r){let o=0,c=n.length,h=i;for(;h<c&&o<64;){let d=n[h];if(!Et(d)||d===0&&h+1<c&&n[h+1]===0)break;++h,++o}r.push(o-1);for(let d=i;d<h;++d)r.push(n[d]+256&255);return h}function jt(n,i,r){let o=0,c=n.length,h=i;for(;h<c&&o<64;){let d=n[h];if(d===0||Et(d)&&h+1<c&&Et(n[h+1]))break;++h,++o}r.push(64|o-1);for(let d=i;d<h;++d){let g=n[d];r.push(g+65536>>8&255,g+256&255)}return h}ne.VARDELTAS=function(n){let i=0,r=[];for(;i<n.length;){let o=n[i];o===0?i=Lt(n,i,r):o>=-128&&o<=127?i=Z(n,i,r):i=jt(n,i,r)}return r},ne.INDEX=function(n){let i=1,r=[i],o=[];for(let g=0;g<n.length;g+=1){let y=ne.OBJECT(n[g]);Array.prototype.push.apply(o,y),i+=y.length,r.push(i)}if(o.length===0)return[0,0];let c=[],h=1+Math.floor(Math.log(i)/Math.log(2))/8|0,d=[void 0,ne.BYTE,ne.USHORT,ne.UINT24,ne.ULONG][h];for(let g=0;g<r.length;g+=1){let y=d(r[g]);Array.prototype.push.apply(c,y)}return Array.prototype.concat(ne.Card16(n.length),ne.OffSize(h),c,o)},he.INDEX=function(n){return ne.INDEX(n).length},ne.DICT=function(n){let i=[],r=Object.keys(n),o=r.length;for(let c=0;c<o;c+=1){let h=parseInt(r[c],0),d=n[h],g=ne.OPERAND(d.value,d.type),y=ne.OPERATOR(h);for(let b=0;b<g.length;b++)i.push(g[b]);for(let b=0;b<y.length;b++)i.push(y[b])}return i},he.DICT=function(n){return ne.DICT(n).length},ne.OPERATOR=function(n){return n<1200?[n]:[12,n-1200]},ne.OPERAND=function(n,i){let r=[];if(Array.isArray(i))for(let o=0;o<i.length;o+=1){ye.argument(n.length===i.length,"Not enough arguments given for type"+i);let c=ne.OPERAND(n[o],i[o]);for(let h=0;h<c.length;h++)r.push(c[h])}else if(i==="SID"){let o=ne.NUMBER(n);for(let c=0;c<o.length;c++)r.push(o[c])}else if(i==="offset"){let o=ne.NUMBER32(n);for(let c=0;c<o.length;c++)r.push(o[c])}else if(i==="number"){let o=ne.NUMBER(n);for(let c=0;c<o.length;c++)r.push(o[c])}else if(i==="real"){let o=ne.REAL(n);for(let c=0;c<o.length;c++)r.push(o[c])}else throw new Error("Unknown operand type "+i);return r},ne.OP=ne.BYTE,he.OP=he.BYTE;var yt=typeof WeakMap=="function"&&new WeakMap;ne.CHARSTRING=function(n){if(yt){let o=yt.get(n);if(o!==void 0)return o}let i=[],r=n.length;for(let o=0;o<r;o+=1){let c=n[o],h=ne[c.type](c.value);for(let d=0;d<h.length;d++)i.push(h[d])}return yt&&yt.set(n,i),i},he.CHARSTRING=function(n){return ne.CHARSTRING(n).length},ne.OBJECT=function(n){let i=ne[n.type];return ye.argument(i!==void 0,"No encoding function for type "+n.type),i(n.value)},he.OBJECT=function(n){let i=he[n.type];return ye.argument(i!==void 0,"No sizeOf function for type "+n.type),i(n.value)},ne.TABLE=function(n){let i=[],r=(n.fields||[]).length,o=[],c=[];for(let h=0;h<r;h+=1){let d=n.fields[h],g=ne[d.type];ye.argument(g!==void 0,"No encoding function for field type "+d.type+" ("+d.name+")");let y=n[d.name];y===void 0&&(y=d.value);let b=g(y);if(d.type==="TABLE")y.fields!==null&&(c.push(i.length),o.push(b)),i.push(0,0);else for(let _=0;_<b.length;_++)i.push(b[_])}for(let h=0;h<o.length;h+=1){let d=c[h],g=i.length;ye.argument(g<65536,"Table "+n.tableName+" too big."),i[d]=g>>8,i[d+1]=g&255;for(let y=0;y<o[h].length;y++)i.push(o[h][y])}return i},he.TABLE=function(n){let i=0,r=(n.fields||[]).length;for(let o=0;o<r;o+=1){let c=n.fields[o],h=he[c.type];ye.argument(h!==void 0,"No sizeOf function for field type "+c.type+" ("+c.name+")");let d=n[c.name];d===void 0&&(d=c.value),i+=h(d),c.type==="TABLE"&&(i+=2)}return i},ne.RECORD=ne.TABLE,he.RECORD=he.TABLE,ne.LITERAL=function(n){return n},he.LITERAL=function(n){return n.length};function ft(n,i,r){if(i&&i.length)for(let o=0;o<i.length;o+=1){let c=i[o];this[c.name]=c.value}if(this.tableName=n,this.fields=i,r){let o=Object.keys(r);for(let c=0;c<o.length;c+=1){let h=o[c],d=r[h];this[h]!==void 0&&(this[h]=d)}}}ft.prototype.encode=function(){return ne.TABLE(this)},ft.prototype.sizeOf=function(){return he.TABLE(this)};function Ee(n,i,r){r===void 0&&(r=i.length);let o=new Array(i.length+1);o[0]={name:n+"Count",type:"USHORT",value:r};for(let c=0;c<i.length;c++)o[c+1]={name:n+c,type:"USHORT",value:i[c]};return o}function Xt(n,i,r){let o=i.length,c=new Array(o+1);c[0]={name:n+"Count",type:"USHORT",value:o};for(let h=0;h<o;h++)c[h+1]={name:n+h,type:"TABLE",value:r(i[h],h)};return c}function nt(n,i,r){let o=i.length,c=[];c[0]={name:n+"Count",type:"USHORT",value:o};for(let h=0;h<o;h++)c=c.concat(r(i[h],h));return c}function ot(n){n.format===1?ft.call(this,"coverageTable",[{name:"coverageFormat",type:"USHORT",value:1}].concat(Ee("glyph",n.glyphs))):n.format===2?ft.call(this,"coverageTable",[{name:"coverageFormat",type:"USHORT",value:2}].concat(nt("rangeRecord",n.ranges,function(i,r){return[{name:"startGlyphID"+r,type:"USHORT",value:i.start},{name:"endGlyphID"+r,type:"USHORT",value:i.end},{name:"startCoverageIndex"+r,type:"USHORT",value:i.index}]}))):ye.assert(!1,"Coverage format must be 1 or 2.")}ot.prototype=Object.create(ft.prototype),ot.prototype.constructor=ot;function U(n){ft.call(this,"scriptListTable",nt("scriptRecord",n,function(i,r){let o=i.script,c=o.defaultLangSys;return ye.assert(!!c,"Unable to write GSUB: script "+i.tag+" has no default language system."),[{name:"scriptTag"+r,type:"TAG",value:i.tag},{name:"script"+r,type:"TABLE",value:new ft("scriptTable",[{name:"defaultLangSys",type:"TABLE",value:new ft("defaultLangSys",[{name:"lookupOrder",type:"USHORT",value:0},{name:"reqFeatureIndex",type:"USHORT",value:c.reqFeatureIndex}].concat(Ee("featureIndex",c.featureIndexes)))}].concat(nt("langSys",o.langSysRecords,function(h,d){let g=h.langSys;return[{name:"langSysTag"+d,type:"TAG",value:h.tag},{name:"langSys"+d,type:"TABLE",value:new ft("langSys",[{name:"lookupOrder",type:"USHORT",value:0},{name:"reqFeatureIndex",type:"USHORT",value:g.reqFeatureIndex}].concat(Ee("featureIndex",g.featureIndexes)))}]})))}]}))}U.prototype=Object.create(ft.prototype),U.prototype.constructor=U;function R(n){ft.call(this,"featureListTable",nt("featureRecord",n,function(i,r){let o=i.feature;return[{name:"featureTag"+r,type:"TAG",value:i.tag},{name:"feature"+r,type:"TABLE",value:new ft("featureTable",[{name:"featureParams",type:"USHORT",value:o.featureParams}].concat(Ee("lookupListIndex",o.lookupListIndexes)))}]}))}R.prototype=Object.create(ft.prototype),R.prototype.constructor=R;function ee(n,i){ft.call(this,"lookupListTable",Xt("lookup",n,function(r){let o=i[r.lookupType];return ye.assert(!!o,"Unable to write GSUB lookup type "+r.lookupType+" tables."),new ft("lookupTable",[{name:"lookupType",type:"USHORT",value:r.lookupType},{name:"lookupFlag",type:"USHORT",value:r.lookupFlag}].concat(Xt("subtable",r.subtables,o)))}))}ee.prototype=Object.create(ft.prototype),ee.prototype.constructor=ee;function be(n){n.format===1?ft.call(this,"classDefTable",[{name:"classFormat",type:"USHORT",value:1},{name:"startGlyphID",type:"USHORT",value:n.startGlyph}].concat(Ee("glyph",n.classes))):n.format===2?ft.call(this,"classDefTable",[{name:"classFormat",type:"USHORT",value:2}].concat(nt("rangeRecord",n.ranges,function(i,r){return[{name:"startGlyphID"+r,type:"USHORT",value:i.start},{name:"endGlyphID"+r,type:"USHORT",value:i.end},{name:"class"+r,type:"USHORT",value:i.classId}]}))):ye.assert(!1,"Class format must be 1 or 2.")}be.prototype=Object.create(ft.prototype),be.prototype.constructor=be;var X={Table:ft,Record:ft,Coverage:ot,ClassDef:be,ScriptList:U,FeatureList:R,LookupList:ee,ushortList:Ee,tableList:Xt,recordList:nt};function we(n,i){return n.getUint8(i)}function Ie(n,i){return n.getUint16(i,!1)}function me(n,i){return n.getInt16(i,!1)}function ge(n,i){return(n.getUint16(i)<<8)+n.getUint8(i+2)}function Ce(n,i){return n.getUint32(i,!1)}function $e(n,i){return n.getInt32(i,!1)}function V(n,i){let r=n.getInt16(i,!1),o=n.getUint16(i+2,!1);return r+o/65535}function de(n,i){let r="";for(let o=i;o<i+4;o+=1)r+=String.fromCharCode(n.getInt8(o));return r}function Me(n,i,r){let o=0;for(let c=0;c<r;c+=1)o<<=8,o+=n.getUint8(i+c);return o}function Ae(n,i,r){let o=[];for(let c=i;c<r;c+=1)o.push(n.getUint8(c));return o}function Oe(n){let i="";for(let r=0;r<n.length;r+=1)i+=String.fromCharCode(n[r]);return i}var Ge={byte:1,uShort:2,f2dot14:2,short:2,uInt24:3,uLong:4,fixed:4,longDateTime:8,tag:4},Je={LONG_WORDS:32768,WORD_DELTA_COUNT_MASK:32767,SHARED_POINT_NUMBERS:32768,COUNT_MASK:4095,EMBEDDED_PEAK_TUPLE:32768,INTERMEDIATE_REGION:16384,PRIVATE_POINT_NUMBERS:8192,TUPLE_INDEX_MASK:4095,POINTS_ARE_WORDS:128,POINT_RUN_COUNT_MASK:127,DELTAS_ARE_ZERO:128,DELTAS_ARE_WORDS:64,DELTA_RUN_COUNT_MASK:63,INNER_INDEX_BIT_COUNT_MASK:15,MAP_ENTRY_SIZE_MASK:48};function F(n,i){this.data=n,this.offset=i,this.relativeOffset=0}F.prototype.parseByte=function(){let n=this.data.getUint8(this.offset+this.relativeOffset);return this.relativeOffset+=1,n},F.prototype.parseChar=function(){let n=this.data.getInt8(this.offset+this.relativeOffset);return this.relativeOffset+=1,n},F.prototype.parseCard8=F.prototype.parseByte,F.prototype.parseUShort=function(){let n=this.data.getUint16(this.offset+this.relativeOffset);return this.relativeOffset+=2,n},F.prototype.parseCard16=F.prototype.parseUShort,F.prototype.parseSID=F.prototype.parseUShort,F.prototype.parseOffset16=F.prototype.parseUShort,F.prototype.parseShort=function(){let n=this.data.getInt16(this.offset+this.relativeOffset);return this.relativeOffset+=2,n},F.prototype.parseF2Dot14=function(){let n=this.data.getInt16(this.offset+this.relativeOffset)/16384;return this.relativeOffset+=2,n},F.prototype.parseUInt24=function(){let n=ge(this.data,this.offset+this.relativeOffset);return this.relativeOffset+=3,n},F.prototype.parseULong=function(){let n=Ce(this.data,this.offset+this.relativeOffset);return this.relativeOffset+=4,n},F.prototype.parseLong=function(){let n=$e(this.data,this.offset+this.relativeOffset);return this.relativeOffset+=4,n},F.prototype.parseOffset32=F.prototype.parseULong,F.prototype.parseFixed=function(){let n=V(this.data,this.offset+this.relativeOffset);return this.relativeOffset+=4,n},F.prototype.parseString=function(n){let i=this.data,r=this.offset+this.relativeOffset,o="";this.relativeOffset+=n;for(let c=0;c<n;c++)o+=String.fromCharCode(i.getUint8(r+c));return o},F.prototype.parseTag=function(){return this.parseString(4)},F.prototype.parseLongDateTime=function(){let n=Ce(this.data,this.offset+this.relativeOffset+4);return n-=2082844800,this.relativeOffset+=8,n},F.prototype.parseVersion=function(n){let i=Ie(this.data,this.offset+this.relativeOffset),r=Ie(this.data,this.offset+this.relativeOffset+2);return this.relativeOffset+=4,n===void 0&&(n=4096),i+r/n/10},F.prototype.skip=function(n,i){i===void 0&&(i=1),this.relativeOffset+=Ge[n]*i},F.prototype.parseULongList=function(n){n===void 0&&(n=this.parseULong());let i=new Array(n),r=this.data,o=this.offset+this.relativeOffset;for(let c=0;c<n;c++)i[c]=r.getUint32(o),o+=4;return this.relativeOffset+=n*4,i},F.prototype.parseOffset16List=F.prototype.parseUShortList=function(n){n===void 0&&(n=this.parseUShort());let i=new Array(n),r=this.data,o=this.offset+this.relativeOffset;for(let c=0;c<n;c++)i[c]=r.getUint16(o),o+=2;return this.relativeOffset+=n*2,i},F.prototype.parseShortList=function(n){let i=new Array(n),r=this.data,o=this.offset+this.relativeOffset;for(let c=0;c<n;c++)i[c]=r.getInt16(o),o+=2;return this.relativeOffset+=n*2,i},F.prototype.parseByteList=function(n){let i=new Array(n),r=this.data,o=this.offset+this.relativeOffset;for(let c=0;c<n;c++)i[c]=r.getUint8(o++);return this.relativeOffset+=n,i},F.prototype.parseList=function(n,i){i||(i=n,n=this.parseUShort());let r=new Array(n);for(let o=0;o<n;o++)r[o]=i.call(this);return r},F.prototype.parseList32=function(n,i){i||(i=n,n=this.parseULong());let r=new Array(n);for(let o=0;o<n;o++)r[o]=i.call(this);return r},F.prototype.parseRecordList=function(n,i){i||(i=n,n=this.parseUShort());let r=new Array(n),o=Object.keys(i);for(let c=0;c<n;c++){let h={};for(let d=0;d<o.length;d++){let g=o[d],y=i[g];h[g]=y.call(this)}r[c]=h}return r},F.prototype.parseRecordList32=function(n,i){i||(i=n,n=this.parseULong());let r=new Array(n),o=Object.keys(i);for(let c=0;c<n;c++){let h={};for(let d=0;d<o.length;d++){let g=o[d],y=i[g];h[g]=y.call(this)}r[c]=h}return r},F.prototype.parseTupleRecords=function(n,i){let r=[];for(let o=0;o<n;o++){let c=[];for(let h=0;h<i;h++)c.push(this.parseF2Dot14());r.push(c)}return r},F.prototype.parseStruct=function(n){if(typeof n=="function")return n.call(this);{let i=Object.keys(n),r={};for(let o=0;o<i.length;o++){let c=i[o],h=n[c];r[c]=h.call(this)}return r}},F.prototype.parseValueRecord=function(n){if(n===void 0&&(n=this.parseUShort()),n===0)return;let i={};return n&1&&(i.xPlacement=this.parseShort()),n&2&&(i.yPlacement=this.parseShort()),n&4&&(i.xAdvance=this.parseShort()),n&8&&(i.yAdvance=this.parseShort()),n&16&&(i.xPlaDevice=void 0,this.parseShort()),n&32&&(i.yPlaDevice=void 0,this.parseShort()),n&64&&(i.xAdvDevice=void 0,this.parseShort()),n&128&&(i.yAdvDevice=void 0,this.parseShort()),i},F.prototype.parseValueRecordList=function(){let n=this.parseUShort(),i=this.parseUShort(),r=new Array(i);for(let o=0;o<i;o++)r[o]=this.parseValueRecord(n);return r},F.prototype.parsePointer=function(n){let i=this.parseOffset16();if(i>0)return new F(this.data,this.offset+i).parseStruct(n)},F.prototype.parsePointer32=function(n){let i=this.parseOffset32();if(i>0)return new F(this.data,this.offset+i).parseStruct(n)},F.prototype.parseListOfLists=function(n){let i=this.parseOffset16List(),r=i.length,o=this.relativeOffset,c=new Array(r);for(let h=0;h<r;h++){let d=i[h];if(d===0){c[h]=void 0;continue}if(this.relativeOffset=d,n){let g=this.parseOffset16List(),y=new Array(g.length);for(let b=0;b<g.length;b++)this.relativeOffset=d+g[b],y[b]=n.call(this);c[h]=y}else c[h]=this.parseUShortList()}return this.relativeOffset=o,c},F.prototype.parseCoverage=function(){let n=this.offset+this.relativeOffset,i=this.parseUShort(),r=this.parseUShort();if(i===1)return{format:1,glyphs:this.parseUShortList(r)};if(i===2){let o=new Array(r);for(let c=0;c<r;c++)o[c]={start:this.parseUShort(),end:this.parseUShort(),index:this.parseUShort()};return{format:2,ranges:o}}throw new Error("0x"+n.toString(16)+": Coverage format must be 1 or 2.")},F.prototype.parseClassDef=function(){let n=this.offset+this.relativeOffset,i=this.parseUShort();return i===1?{format:1,startGlyph:this.parseUShort(),classes:this.parseUShortList()}:i===2?{format:2,ranges:this.parseRecordList({start:F.uShort,end:F.uShort,classId:F.uShort})}:(console.warn(`0x${n.toString(16)}: This font file uses an invalid ClassDef format of ${i}. It might be corrupted and should be reacquired if it doesn't display as intended.`),{format:i})},F.list=function(n,i){return function(){return this.parseList(n,i)}},F.list32=function(n,i){return function(){return this.parseList32(n,i)}},F.recordList=function(n,i){return function(){return this.parseRecordList(n,i)}},F.recordList32=function(n,i){return function(){return this.parseRecordList32(n,i)}},F.pointer=function(n){return function(){return this.parsePointer(n)}},F.pointer32=function(n){return function(){return this.parsePointer32(n)}},F.tag=F.prototype.parseTag,F.byte=F.prototype.parseByte,F.uShort=F.offset16=F.prototype.parseUShort,F.uShortList=F.prototype.parseUShortList,F.uInt24=F.prototype.parseUInt24,F.uLong=F.offset32=F.prototype.parseULong,F.uLongList=F.prototype.parseULongList,F.fixed=F.prototype.parseFixed,F.f2Dot14=F.prototype.parseF2Dot14,F.struct=F.prototype.parseStruct,F.coverage=F.prototype.parseCoverage,F.classDef=F.prototype.parseClassDef;var gt={reserved:F.uShort,reqFeatureIndex:F.uShort,featureIndexes:F.uShortList};F.prototype.parseScriptList=function(){return this.parsePointer(F.recordList({tag:F.tag,script:F.pointer({defaultLangSys:F.pointer(gt),langSysRecords:F.recordList({tag:F.tag,langSys:F.pointer(gt)})})}))||[]},F.prototype.parseFeatureList=function(){return this.parsePointer(F.recordList({tag:F.tag,feature:F.pointer({featureParams:F.offset16,lookupListIndexes:F.uShortList})}))||[]},F.prototype.parseLookupList=function(n){return this.parsePointer(F.list(F.pointer(function(){let i=this.parseUShort();ye.argument(1<=i&&i<=9,"GPOS/GSUB lookup type "+i+" unknown.");let r=this.parseUShort(),o=r&16;return{lookupType:i,lookupFlag:r,subtables:this.parseList(F.pointer(n[i])),markFilteringSet:o?this.parseUShort():void 0}})))||[]},F.prototype.parseFeatureVariationsList=function(){return this.parsePointer32(function(){let n=this.parseUShort(),i=this.parseUShort();return ye.argument(n===1&&i<1,"GPOS/GSUB feature variations table unknown."),this.parseRecordList32({conditionSetOffset:F.offset32,featureTableSubstitutionOffset:F.offset32})})||[]},F.prototype.parseVariationStore=function(){let n=this.relativeOffset,i=this.parseUShort(),r={itemVariationStore:this.parseItemVariationStore()};return this.relativeOffset=n+i+2,r},F.prototype.parseItemVariationStore=function(){let n=this.relativeOffset,i={format:this.parseUShort(),variationRegions:[],itemVariationSubtables:[]},r=this.parseOffset32(),o=this.parseUShort(),c=this.parseULongList(o);this.relativeOffset=n+r,i.variationRegions=this.parseVariationRegionList();for(let h=0;h<o;h++){let d=c[h];this.relativeOffset=n+d,i.itemVariationSubtables.push(this.parseItemVariationSubtable())}return i},F.prototype.parseVariationRegionList=function(){let n=this.parseUShort(),i=this.parseUShort();return this.parseRecordList(i,{regionAxes:F.recordList(n,{startCoord:F.f2Dot14,peakCoord:F.f2Dot14,endCoord:F.f2Dot14})})},F.prototype.parseItemVariationSubtable=function(){let n=this.parseUShort(),i=this.parseUShort(),r=this.parseUShortList(),o=r.length;return{regionIndexes:r,deltaSets:n&&o?this.parseDeltaSets(n,i,o):[]}},F.prototype.parseDeltaSetIndexMap=function(){let n=this.parseByte(),i=this.parseByte(),r=[],o=0;switch(n){case 0:o=this.parseUShort();break;case 1:o=this.parseULong();break;default:console.error(`unsupported DeltaSetIndexMap format ${n}`)}if(!o)return{format:n,entryFormat:i};let c=(i&Je.INNER_INDEX_BIT_COUNT_MASK)+1,h=((i&Je.MAP_ENTRY_SIZE_MASK)>>4)+1;for(let d=0;d<o;d++){let g;if(h===1)g=this.parseByte();else if(h===2)g=this.parseUShort();else if(h===3)g=this.parseUInt24();else if(h===4)g=this.parseULong();else throw new Error(`Invalid entry size of ${h}`);let y=g>>c,b=g&(1<<c)-1;r.push({outerIndex:y,innerIndex:b})}return{format:n,entryFormat:i,map:r}},F.prototype.parseDeltaSets=function(n,i,r){let o=Array.from({length:n},()=>[]),c=i&Je.LONG_WORDS,h=i&Je.WORD_DELTA_COUNT_MASK;if(h>r)throw Error("wordCount must be less than or equal to regionIndexCount");let d=(c?this.parseLong:this.parseShort).bind(this),g=(c?this.parseShort:this.parseChar).bind(this);for(let y=0;y<n;y++)for(let b=0;b<r;b++)b<h?o[y].push(d()):o[y].push(g());return o},F.prototype.parseTupleVariationStoreList=function(n,i,r){let o=this.parseUShort(),h=this.parseUShort()&1,d=this.parseOffset32(),g=(h?this.parseULong:this.parseUShort).bind(this),y={},b=g();h||(b*=2);let _;for(let P=0;P<o;P++){_=g(),h||(_*=2);let D=_-b;y[P]=D?this.parseTupleVariationStore(d+b,n,i,r,P):void 0,b=_}return y},F.prototype.parseTupleVariationStore=function(n,i,r,o,c){let h=this.relativeOffset;this.relativeOffset=n,r==="cvar"&&(this.relativeOffset+=4);let d=this.parseUShort(),g=!!(d&Je.SHARED_POINT_NUMBERS),y=d&Je.COUNT_MASK,b=this.parseOffset16(),_=[],P=[];for(let z=0;z<y;z++){let q=this.parseTupleVariationHeader(i,r);_.push(q)}this.relativeOffset!==n+b&&(console.warn(`Unexpected offset after parsing tuple variation headers! Expected ${n+b}, actually ${this.relativeOffset}`),this.relativeOffset=n+b),g&&(P=this.parsePackedPointNumbers());let D=this.relativeOffset;for(let z=0;z<y;z++){let q=_[z];q.privatePoints=[],this.relativeOffset=D,r==="cvar"&&!q.peakTuple&&console.warn("An embedded peak tuple is required in TupleVariationHeaders for the cvar table."),q.flags.privatePointNumbers&&(q.privatePoints=this.parsePackedPointNumbers()),delete q.flags;let ue=this.offset,Te=this.relativeOffset,Fe=at=>{let bt,Ot,Gt=()=>{let Vt=0;if(r==="gvar"){if(Vt=q.privatePoints.length||P.length,!Vt){let rn=o.get(c);rn.path,Vt=rn.points.length,Vt+=4}}else r==="cvar"&&(Vt=o.length);this.offset=ue,this.relativeOffset=Te,bt=this.parsePackedDeltas(Vt),r==="gvar"&&(Ot=this.parsePackedDeltas(Vt))};return{configurable:!0,get:function(){return bt===void 0&&Gt(),at==="deltasY"?Ot:bt},set:function(Vt){bt===void 0&&Gt(),at==="deltasY"?Ot=Vt:bt=Vt}}};Object.defineProperty(q,"deltas",Fe.call(this,"deltas")),r==="gvar"&&Object.defineProperty(q,"deltasY",Fe.call(this,"deltasY")),D+=q.variationDataSize,delete q.variationDataSize}this.relativeOffset=h;let $={headers:_};return $.sharedPoints=P,$},F.prototype.parseTupleVariationHeader=function(n,i){let r=this.parseUShort(),o=this.parseUShort(),c=!!(o&Je.EMBEDDED_PEAK_TUPLE),h=!!(o&Je.INTERMEDIATE_REGION),d=!!(o&Je.PRIVATE_POINT_NUMBERS),g=c?void 0:o&Je.TUPLE_INDEX_MASK,y=c?this.parseTupleRecords(1,n)[0]:void 0,b=h?this.parseTupleRecords(1,n)[0]:void 0,_=h?this.parseTupleRecords(1,n)[0]:void 0,P={variationDataSize:r,peakTuple:y,intermediateStartTuple:b,intermediateEndTuple:_,flags:{embeddedPeakTuple:c,intermediateRegion:h,privatePointNumbers:d}};return i==="gvar"&&(P.sharedTupleRecordsIndex=g),P},F.prototype.parsePackedPointNumbers=function(){let n=this.parseByte(),i=[],r=n;if(n>=128){let c=this.parseByte();r=(n&Je.POINT_RUN_COUNT_MASK)<<8|c}let o=0;for(;i.length<r;){let c=this.parseByte(),h=!!(c&Je.POINTS_ARE_WORDS),d=(c&Je.POINT_RUN_COUNT_MASK)+1;for(let g=0;g<d&&i.length<r;g++){let y;h?y=this.parseUShort():y=this.parseByte(),o=o+y,i.push(o)}}return i},F.prototype.parsePackedDeltas=function(n){let i=[];for(;i.length<n;){let r=this.parseByte(),o=!!(r&Je.DELTAS_ARE_ZERO),c=!!(r&Je.DELTAS_ARE_WORDS),h=(r&Je.DELTA_RUN_COUNT_MASK)+1;for(let d=0;d<h&&i.length<n;d++)o?i.push(0):c?i.push(this.parseShort()):i.push(this.parseChar())}return i};var fe={getByte:we,getCard8:we,getUShort:Ie,getCard16:Ie,getShort:me,getUInt24:ge,getULong:Ce,getFixed:V,getTag:de,getOffset:Me,getBytes:Ae,bytesToString:Oe,Parser:F},Ne=["copyright","fontFamily","fontSubfamily","uniqueID","fullName","version","postScriptName","trademark","manufacturer","designer","description","manufacturerURL","designerURL","license","licenseURL","reserved","preferredFamily","preferredSubfamily","compatibleFullName","sampleText","postScriptFindFontName","wwsFamily","wwsSubfamily"],vt={0:"en",1:"fr",2:"de",3:"it",4:"nl",5:"sv",6:"es",7:"da",8:"pt",9:"no",10:"he",11:"ja",12:"ar",13:"fi",14:"el",15:"is",16:"mt",17:"tr",18:"hr",19:"zh-Hant",20:"ur",21:"hi",22:"th",23:"ko",24:"lt",25:"pl",26:"hu",27:"es",28:"lv",29:"se",30:"fo",31:"fa",32:"ru",33:"zh",34:"nl-BE",35:"ga",36:"sq",37:"ro",38:"cz",39:"sk",40:"si",41:"yi",42:"sr",43:"mk",44:"bg",45:"uk",46:"be",47:"uz",48:"kk",49:"az-Cyrl",50:"az-Arab",51:"hy",52:"ka",53:"mo",54:"ky",55:"tg",56:"tk",57:"mn-CN",58:"mn",59:"ps",60:"ks",61:"ku",62:"sd",63:"bo",64:"ne",65:"sa",66:"mr",67:"bn",68:"as",69:"gu",70:"pa",71:"or",72:"ml",73:"kn",74:"ta",75:"te",76:"si",77:"my",78:"km",79:"lo",80:"vi",81:"id",82:"tl",83:"ms",84:"ms-Arab",85:"am",86:"ti",87:"om",88:"so",89:"sw",90:"rw",91:"rn",92:"ny",93:"mg",94:"eo",128:"cy",129:"eu",130:"ca",131:"la",132:"qu",133:"gn",134:"ay",135:"tt",136:"ug",137:"dz",138:"jv",139:"su",140:"gl",141:"af",142:"br",143:"iu",144:"gd",145:"gv",146:"ga",147:"to",148:"el-polyton",149:"kl",150:"az",151:"nn"},Qt={0:0,1:0,2:0,3:0,4:0,5:0,6:0,7:0,8:0,9:0,10:5,11:1,12:4,13:0,14:6,15:0,16:0,17:0,18:0,19:2,20:4,21:9,22:21,23:3,24:29,25:29,26:29,27:29,28:29,29:0,30:0,31:4,32:7,33:25,34:0,35:0,36:0,37:0,38:29,39:29,40:0,41:5,42:7,43:7,44:7,45:7,46:7,47:7,48:7,49:7,50:4,51:24,52:23,53:7,54:7,55:7,56:7,57:27,58:7,59:4,60:4,61:4,62:4,63:26,64:9,65:9,66:9,67:13,68:13,69:11,70:10,71:12,72:17,73:16,74:14,75:15,76:18,77:19,78:20,79:22,80:30,81:0,82:0,83:0,84:4,85:28,86:28,87:28,88:0,89:0,90:0,91:0,92:0,93:0,94:0,128:0,129:0,130:0,131:0,132:0,133:0,134:0,135:7,136:4,137:26,138:0,139:0,140:0,141:0,142:0,143:28,144:0,145:0,146:0,147:0,148:6,149:0,150:0,151:0},Ln={1078:"af",1052:"sq",1156:"gsw",1118:"am",5121:"ar-DZ",15361:"ar-BH",3073:"ar",2049:"ar-IQ",11265:"ar-JO",13313:"ar-KW",12289:"ar-LB",4097:"ar-LY",6145:"ary",8193:"ar-OM",16385:"ar-QA",1025:"ar-SA",10241:"ar-SY",7169:"aeb",14337:"ar-AE",9217:"ar-YE",1067:"hy",1101:"as",2092:"az-Cyrl",1068:"az",1133:"ba",1069:"eu",1059:"be",2117:"bn",1093:"bn-IN",8218:"bs-Cyrl",5146:"bs",1150:"br",1026:"bg",1027:"ca",3076:"zh-HK",5124:"zh-MO",2052:"zh",4100:"zh-SG",1028:"zh-TW",1155:"co",1050:"hr",4122:"hr-BA",1029:"cs",1030:"da",1164:"prs",1125:"dv",2067:"nl-BE",1043:"nl",3081:"en-AU",10249:"en-BZ",4105:"en-CA",9225:"en-029",16393:"en-IN",6153:"en-IE",8201:"en-JM",17417:"en-MY",5129:"en-NZ",13321:"en-PH",18441:"en-SG",7177:"en-ZA",11273:"en-TT",2057:"en-GB",1033:"en",12297:"en-ZW",1061:"et",1080:"fo",1124:"fil",1035:"fi",2060:"fr-BE",3084:"fr-CA",1036:"fr",5132:"fr-LU",6156:"fr-MC",4108:"fr-CH",1122:"fy",1110:"gl",1079:"ka",3079:"de-AT",1031:"de",5127:"de-LI",4103:"de-LU",2055:"de-CH",1032:"el",1135:"kl",1095:"gu",1128:"ha",1037:"he",1081:"hi",1038:"hu",1039:"is",1136:"ig",1057:"id",1117:"iu",2141:"iu-Latn",2108:"ga",1076:"xh",1077:"zu",1040:"it",2064:"it-CH",1041:"ja",1099:"kn",1087:"kk",1107:"km",1158:"quc",1159:"rw",1089:"sw",1111:"kok",1042:"ko",1088:"ky",1108:"lo",1062:"lv",1063:"lt",2094:"dsb",1134:"lb",1071:"mk",2110:"ms-BN",1086:"ms",1100:"ml",1082:"mt",1153:"mi",1146:"arn",1102:"mr",1148:"moh",1104:"mn",2128:"mn-CN",1121:"ne",1044:"nb",2068:"nn",1154:"oc",1096:"or",1123:"ps",1045:"pl",1046:"pt",2070:"pt-PT",1094:"pa",1131:"qu-BO",2155:"qu-EC",3179:"qu",1048:"ro",1047:"rm",1049:"ru",9275:"smn",4155:"smj-NO",5179:"smj",3131:"se-FI",1083:"se",2107:"se-SE",8251:"sms",6203:"sma-NO",7227:"sms",1103:"sa",7194:"sr-Cyrl-BA",3098:"sr",6170:"sr-Latn-BA",2074:"sr-Latn",1132:"nso",1074:"tn",1115:"si",1051:"sk",1060:"sl",11274:"es-AR",16394:"es-BO",13322:"es-CL",9226:"es-CO",5130:"es-CR",7178:"es-DO",12298:"es-EC",17418:"es-SV",4106:"es-GT",18442:"es-HN",2058:"es-MX",19466:"es-NI",6154:"es-PA",15370:"es-PY",10250:"es-PE",20490:"es-PR",3082:"es",1034:"es",21514:"es-US",14346:"es-UY",8202:"es-VE",2077:"sv-FI",1053:"sv",1114:"syr",1064:"tg",2143:"tzm",1097:"ta",1092:"tt",1098:"te",1054:"th",1105:"bo",1055:"tr",1090:"tk",1152:"ug",1058:"uk",1070:"hsb",1056:"ur",2115:"uz-Cyrl",1091:"uz",1066:"vi",1106:"cy",1160:"wo",1157:"sah",1144:"ii",1130:"yo"};function Za(n,i,r){switch(n){case 0:if(i===65535)return"und";if(r)return r[i];break;case 1:return vt[i];case 3:return Ln[i]}}var vs="utf-16",Tc={0:"macintosh",1:"x-mac-japanese",2:"x-mac-chinesetrad",3:"x-mac-korean",6:"x-mac-greek",7:"x-mac-cyrillic",9:"x-mac-devanagai",10:"x-mac-gurmukhi",11:"x-mac-gujarati",12:"x-mac-oriya",13:"x-mac-bengali",14:"x-mac-tamil",15:"x-mac-telugu",16:"x-mac-kannada",17:"x-mac-malayalam",18:"x-mac-sinhalese",19:"x-mac-burmese",20:"x-mac-khmer",21:"x-mac-thai",22:"x-mac-lao",23:"x-mac-georgian",24:"x-mac-armenian",25:"x-mac-chinesesimp",26:"x-mac-tibetan",27:"x-mac-mongolian",28:"x-mac-ethiopic",29:"x-mac-ce",30:"x-mac-vietnamese",31:"x-mac-extarabic"},$a={15:"x-mac-icelandic",17:"x-mac-turkish",18:"x-mac-croatian",24:"x-mac-ce",25:"x-mac-ce",26:"x-mac-ce",27:"x-mac-ce",28:"x-mac-ce",30:"x-mac-icelandic",37:"x-mac-romanian",38:"x-mac-ce",39:"x-mac-ce",40:"x-mac-ce",143:"x-mac-inuit",146:"x-mac-gaelic"};function Vs(n,i,r){switch(n){case 0:return vs;case 1:return $a[r]||Tc[i];case 3:if(i===1||i===10)return vs;break}}var yi={0:"unicode",1:"macintosh",2:"reserved",3:"windows"};function Dr(n){return yi[n]}function Ja(n,i,r){let o={},c=new fe.Parser(n,i),h=c.parseUShort(),d=c.parseUShort(),g=c.offset+c.parseUShort();for(let y=0;y<d;y++){let b=c.parseUShort(),_=c.parseUShort(),P=c.parseUShort(),D=c.parseUShort(),$=Ne[D]||D,z=c.parseUShort(),q=c.parseUShort(),ue=Za(b,P,r),Te=Vs(b,_,P),Fe=Dr(b);if(Te!==void 0&&ue!==void 0&&Fe!==void 0){let at;if(Te===vs?at=ve.UTF16(n,g+q,z):at=ve.MACSTRING(n,g+q,z,Te),at){let bt=o[Fe];bt===void 0&&(bt=o[Fe]={});let Ot=bt[$];Ot===void 0&&(Ot=bt[$]={}),Ot[ue]=at}}}return h===1&&c.parseUShort(),o}function _s(n){let i={};for(let r in n)i[n[r]]=parseInt(r);return i}function Ss(n,i,r,o,c,h){return new X.Record("NameRecord",[{name:"platformID",type:"USHORT",value:n},{name:"encodingID",type:"USHORT",value:i},{name:"languageID",type:"USHORT",value:r},{name:"nameID",type:"USHORT",value:o},{name:"length",type:"USHORT",value:c},{name:"offset",type:"USHORT",value:h}])}function Ka(n,i){let r=n.length,o=i.length-r+1;e:for(let c=0;c<o;c++)for(;c<o;c++){for(let h=0;h<r;h++)if(i[c+h]!==n[h])continue e;return c}return-1}function Ur(n,i){let r=Ka(n,i);if(r<0){r=i.length;let o=0,c=n.length;for(;o<c;++o)i.push(n[o])}return r}function bs(n,i){let r=_s(yi),o=_s(vt),c=_s(Ln),h=[],d=[];for(let y in n){let b,_=[],P={},D=_s(Ne),$=r[y];for(let z in n[y]){let q=D[z];if(q===void 0&&(q=z),b=parseInt(q),isNaN(b))throw new Error('Name table entry "'+z+'" does not exist, see nameTableNames for complete list.');P[b]=n[y][z],_.push(b)}for(let z=0;z<_.length;z++){b=_[z];let q=P[b];for(let ue in q){let Te=q[ue];if($===1||$===0){let Fe=o[ue],at=Qt[Fe],bt=Vs($,at,Fe),Ot=ne.MACSTRING(Te,bt);if($===0&&(Fe=i.indexOf(ue),Fe<0&&(Fe=i.length,i.push(ue)),at=4,Ot=ne.UTF16(Te)),Ot!==void 0){let Gt=Ur(Ot,d);h.push(Ss($,at,Fe,b,Ot.length,Gt))}}if($===3){let Fe=c[ue];if(Fe!==void 0){let at=ne.UTF16(Te),bt=Ur(at,d);h.push(Ss(3,1,Fe,b,at.length,bt))}}}}}h.sort(function(y,b){return y.platformID-b.platformID||y.encodingID-b.encodingID||y.languageID-b.languageID||y.nameID-b.nameID});let g=new X.Table("name",[{name:"format",type:"USHORT",value:0},{name:"count",type:"USHORT",value:h.length},{name:"stringOffset",type:"USHORT",value:6+h.length*12}]);for(let y=0;y<h.length;y++)g.fields.push({name:"record_"+y,type:"RECORD",value:h[y]});return g.fields.push({name:"strings",type:"LITERAL",value:d}),g}function Hs(n,i,r=[]){if(i<256&&i in Ne){if(r.length&&!r.includes(parseInt(i)))return;i=Ne[i]}for(let o in n)for(let c in n[o])if(c===i||parseInt(c)===i)return n[o][c]}var Or={parse:Ja,make:bs,getNameByID:Hs};function ja(n,i,r,o){n.length=i.parseUShort(),n.language=i.parseUShort()-1;let c=i.parseByteList(n.length),h=Object.assign({},c),d=Vs(r,o,n.language),g=Le[d];for(let y=0;y<g.length;y++)h[g.charCodeAt(y)]=c[128+y];n.glyphIndexMap=h}function Ec(n,i,r){i.parseUShort(),n.length=i.parseULong(),n.language=i.parseULong();let o;n.groupCount=o=i.parseULong(),n.glyphIndexMap={};for(let c=0;c<o;c+=1){let h=i.parseULong(),d=i.parseULong(),g=i.parseULong();for(let y=h;y<=d;y+=1)n.glyphIndexMap[y]=g,r===12&&g++}}function Ac(n,i,r,o,c){n.length=i.parseUShort(),n.language=i.parseUShort();let h;n.segCount=h=i.parseUShort()>>1,i.skip("uShort",3),n.glyphIndexMap={};let d=new fe.Parser(r,o+c+14),g=new fe.Parser(r,o+c+16+h*2),y=new fe.Parser(r,o+c+16+h*4),b=new fe.Parser(r,o+c+16+h*6),_=o+c+16+h*8,P=-1;for(let D=0;D<h-1;D+=1){let $,z=d.parseUShort(),q=g.parseUShort(),ue=y.parseShort(),Te=b.parseUShort();for(let Fe=Math.max(q,P+1);Fe<=z;Fe+=1)Te!==0?(_=b.offset+b.relativeOffset-2,_+=Te,_+=(Fe-q)*2,$=fe.getUShort(r,_),$!==0&&($=$+ue&65535)):$=Fe+ue&65535,n.glyphIndexMap[Fe]=$;P=Math.max(P,z)}}function wc(n,i){let r={};i.skip("uLong");let o=i.parseULong();for(let c=0;c<o;c+=1){let h=i.parseUInt24(),d={varSelector:h},g=i.parseOffset32(),y=i.parseOffset32(),b=i.relativeOffset;g&&(i.relativeOffset=g,d.defaultUVS=i.parseStruct({ranges:function(){return i.parseRecordList32({startUnicodeValue:i.parseUInt24,additionalCount:i.parseByte})}})),y&&(i.relativeOffset=y,d.nonDefaultUVS=i.parseStruct({uvsMappings:function(){let _={},P=i.parseRecordList32({unicodeValue:i.parseUInt24,glyphID:i.parseUShort});for(let D=0;D<P.length;D+=1)_[P[D].unicodeValue]=P[D];return _}})),r[h]=d,i.relativeOffset=b}n.varSelectorList=r}function Qa(n,i){let r={};r.version=fe.getUShort(n,i),ye.argument(r.version===0,"cmap table version should be 0."),r.numTables=fe.getUShort(n,i+2);let o=null,c=-1,h=-1,d=null,g=null,y=[0,1,2,3,4,6],b=[0,1,10];for(let P=r.numTables-1;P>=0;P-=1)if(d=fe.getUShort(n,i+4+P*8),g=fe.getUShort(n,i+4+P*8+2),d===3&&b.includes(g)||d===0&&y.includes(g)||d===1&&g===0){if(h>0)continue;if(h=fe.getULong(n,i+4+P*8+4),o)break}else if(d===0&&g===5){if(c=fe.getULong(n,i+4+P*8+4),o=new fe.Parser(n,i+c),o.parseUShort()!==14)c=-1,o=null;else if(h>0)break}if(h===-1)throw new Error("No valid cmap sub-tables found.");let _=new fe.Parser(n,i+h);if(r.format=_.parseUShort(),r.format===0)ja(r,_,d,g);else if(r.format===12||r.format===13)Ec(r,_,r.format);else if(r.format===4)Ac(r,_,n,i,h);else throw new Error("Only format 0 (platformId 1, encodingId 0), 4, 12 and 14 cmap tables are supported (found format "+r.format+", platformId "+d+", encodingId "+g+").");return o&&wc(r,o),r}function I(n,i,r){n.push({end:i,start:i,delta:-(i-r),offset:0,glyphIndex:r})}function Y(n){n.segments.push({end:65535,start:65535,delta:1,offset:0})}function le(n){if(n.length===0)return n;let i=[n[0]];for(let r=1;r<n.length;r++){let o=i[i.length-1],c=n[r];o.end+1===c.start&&o.delta===c.delta&&c.end!==65535?o.end=c.end:i.push(c)}return i}var te=8189;function se(n){let i=!0,r;for(r=n.length-1;r>0;r-=1)if(n.get(r).unicode>65535){i=!1;break}let o=[{name:"version",type:"USHORT",value:0},{name:"numTables",type:"USHORT",value:null},{name:"platformID",type:"USHORT",value:3},{name:"encodingID",type:"USHORT",value:1},{name:"offset",type:"ULONG",value:null}],c=[];for(r=0;r<n.length;r+=1){let Te=n.get(r);for(let Fe=0;Fe<Te.unicodes.length;Fe+=1)I(c,Te.unicodes[Fe],r)}c.sort(function(Te,Fe){return Te.start-Fe.start});let h=le(c),d=0;for(let Te=0;Te<h.length;Te++)h[Te].start<=65535&&d++;let g=d+1>te;i=i&&!g,o[1].value=i?1:2,o[4].value=i?12:20,i||o.push({name:"cmap12PlatformID",type:"USHORT",value:3},{name:"cmap12EncodingID",type:"USHORT",value:10},{name:"cmap12Offset",type:"ULONG",value:0}),o.push({name:"format",type:"USHORT",value:4},{name:"cmap4Length",type:"USHORT",value:0},{name:"language",type:"USHORT",value:0},{name:"segCountX2",type:"USHORT",value:0},{name:"searchRange",type:"USHORT",value:0},{name:"entrySelector",type:"USHORT",value:0},{name:"rangeShift",type:"USHORT",value:0});let y=new X.Table("cmap",o);y.segments=h,Y(y);let b=y.segments.length,_=0,P=[],D=[],$=[],z=[],q=[],ue=[];for(r=0;r<b;r+=1){let Te=y.segments[r];Te.end<=65535&&Te.start<=65535&&!g||g&&Te.end===65535&&Te.start===65535?(P.push({name:"end_"+r,type:"USHORT",value:Te.end}),D.push({name:"start_"+r,type:"USHORT",value:Te.start}),$.push({name:"idDelta_"+r,type:"SHORT",value:Te.delta}),z.push({name:"idRangeOffset_"+r,type:"USHORT",value:Te.offset}),Te.glyphId!==void 0&&q.push({name:"glyph_"+r,type:"USHORT",value:Te.glyphId})):_+=1,!i&&Te.glyphIndex!==void 0&&(ue.push({name:"cmap12Start_"+r,type:"ULONG",value:Te.start}),ue.push({name:"cmap12End_"+r,type:"ULONG",value:Te.end}),ue.push({name:"cmap12Glyph_"+r,type:"ULONG",value:Te.glyphIndex}))}y.segCountX2=(b-_)*2,y.searchRange=Math.pow(2,Math.floor(Math.log(b-_)/Math.log(2)))*2,y.entrySelector=Math.log(y.searchRange/2)/Math.log(2),y.rangeShift=y.segCountX2-y.searchRange;for(let Te=0;Te<P.length;Te++)y.fields.push(P[Te]);y.fields.push({name:"reservedPad",type:"USHORT",value:0});for(let Te=0;Te<D.length;Te++)y.fields.push(D[Te]);for(let Te=0;Te<$.length;Te++)y.fields.push($[Te]);for(let Te=0;Te<z.length;Te++)y.fields.push(z[Te]);for(let Te=0;Te<q.length;Te++)y.fields.push(q[Te]);if(y.cmap4Length=14+P.length*2+2+D.length*2+$.length*2+z.length*2+q.length*2,!i){let Te=16+ue.length*4;y.cmap12Offset=20+y.cmap4Length,y.fields.push({name:"cmap12Format",type:"USHORT",value:12},{name:"cmap12Reserved",type:"USHORT",value:0},{name:"cmap12Length",type:"ULONG",value:Te},{name:"cmap12Language",type:"ULONG",value:0},{name:"cmap12nGroups",type:"ULONG",value:ue.length/3});for(let Fe=0;Fe<ue.length;Fe++)y.fields.push(ue[Fe])}return y}var De={parse:Qa,make:se},qe=[".notdef","space","exclam","quotedbl","numbersign","dollar","percent","ampersand","quoteright","parenleft","parenright","asterisk","plus","comma","hyphen","period","slash","zero","one","two","three","four","five","six","seven","eight","nine","colon","semicolon","less","equal","greater","question","at","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","bracketleft","backslash","bracketright","asciicircum","underscore","quoteleft","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","braceleft","bar","braceright","asciitilde","exclamdown","cent","sterling","fraction","yen","florin","section","currency","quotesingle","quotedblleft","guillemotleft","guilsinglleft","guilsinglright","fi","fl","endash","dagger","daggerdbl","periodcentered","paragraph","bullet","quotesinglbase","quotedblbase","quotedblright","guillemotright","ellipsis","perthousand","questiondown","grave","acute","circumflex","tilde","macron","breve","dotaccent","dieresis","ring","cedilla","hungarumlaut","ogonek","caron","emdash","AE","ordfeminine","Lslash","Oslash","OE","ordmasculine","ae","dotlessi","lslash","oslash","oe","germandbls","onesuperior","logicalnot","mu","trademark","Eth","onehalf","plusminus","Thorn","onequarter","divide","brokenbar","degree","thorn","threequarters","twosuperior","registered","minus","eth","multiply","threesuperior","copyright","Aacute","Acircumflex","Adieresis","Agrave","Aring","Atilde","Ccedilla","Eacute","Ecircumflex","Edieresis","Egrave","Iacute","Icircumflex","Idieresis","Igrave","Ntilde","Oacute","Ocircumflex","Odieresis","Ograve","Otilde","Scaron","Uacute","Ucircumflex","Udieresis","Ugrave","Yacute","Ydieresis","Zcaron","aacute","acircumflex","adieresis","agrave","aring","atilde","ccedilla","eacute","ecircumflex","edieresis","egrave","iacute","icircumflex","idieresis","igrave","ntilde","oacute","ocircumflex","odieresis","ograve","otilde","scaron","uacute","ucircumflex","udieresis","ugrave","yacute","ydieresis","zcaron","exclamsmall","Hungarumlautsmall","dollaroldstyle","dollarsuperior","ampersandsmall","Acutesmall","parenleftsuperior","parenrightsuperior","266 ff","onedotenleader","zerooldstyle","oneoldstyle","twooldstyle","threeoldstyle","fouroldstyle","fiveoldstyle","sixoldstyle","sevenoldstyle","eightoldstyle","nineoldstyle","commasuperior","threequartersemdash","periodsuperior","questionsmall","asuperior","bsuperior","centsuperior","dsuperior","esuperior","isuperior","lsuperior","msuperior","nsuperior","osuperior","rsuperior","ssuperior","tsuperior","ff","ffi","ffl","parenleftinferior","parenrightinferior","Circumflexsmall","hyphensuperior","Gravesmall","Asmall","Bsmall","Csmall","Dsmall","Esmall","Fsmall","Gsmall","Hsmall","Ismall","Jsmall","Ksmall","Lsmall","Msmall","Nsmall","Osmall","Psmall","Qsmall","Rsmall","Ssmall","Tsmall","Usmall","Vsmall","Wsmall","Xsmall","Ysmall","Zsmall","colonmonetary","onefitted","rupiah","Tildesmall","exclamdownsmall","centoldstyle","Lslashsmall","Scaronsmall","Zcaronsmall","Dieresissmall","Brevesmall","Caronsmall","Dotaccentsmall","Macronsmall","figuredash","hypheninferior","Ogoneksmall","Ringsmall","Cedillasmall","questiondownsmall","oneeighth","threeeighths","fiveeighths","seveneighths","onethird","twothirds","zerosuperior","foursuperior","fivesuperior","sixsuperior","sevensuperior","eightsuperior","ninesuperior","zeroinferior","oneinferior","twoinferior","threeinferior","fourinferior","fiveinferior","sixinferior","seveninferior","eightinferior","nineinferior","centinferior","dollarinferior","periodinferior","commainferior","Agravesmall","Aacutesmall","Acircumflexsmall","Atildesmall","Adieresissmall","Aringsmall","AEsmall","Ccedillasmall","Egravesmall","Eacutesmall","Ecircumflexsmall","Edieresissmall","Igravesmall","Iacutesmall","Icircumflexsmall","Idieresissmall","Ethsmall","Ntildesmall","Ogravesmall","Oacutesmall","Ocircumflexsmall","Otildesmall","Odieresissmall","OEsmall","Oslashsmall","Ugravesmall","Uacutesmall","Ucircumflexsmall","Udieresissmall","Yacutesmall","Thornsmall","Ydieresissmall","001.000","001.001","001.002","001.003","Black","Bold","Book","Light","Medium","Regular","Roman","Semibold"],Ue=[".notdef","space","exclam","quotedbl","numbersign","dollar","percent","ampersand","quoteright","parenleft","parenright","asterisk","plus","comma","hyphen","period","slash","zero","one","two","three","four","five","six","seven","eight","nine","colon","semicolon","less","equal","greater","question","at","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","bracketleft","backslash","bracketright","asciicircum","underscore","quoteleft","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","braceleft","bar","braceright","asciitilde","exclamdown","cent","sterling","fraction","yen","florin","section","currency","quotesingle","quotedblleft","guillemotleft","guilsinglleft","guilsinglright","fi","fl","endash","dagger","daggerdbl","periodcentered","paragraph","bullet","quotesinglbase","quotedblbase","quotedblright","guillemotright","ellipsis","perthousand","questiondown","grave","acute","circumflex","tilde","macron","breve","dotaccent","dieresis","ring","cedilla","hungarumlaut","ogonek","caron","emdash","AE","ordfeminine","Lslash","Oslash","OE","ordmasculine","ae","dotlessi","lslash","oslash","oe","germandbls","onesuperior","logicalnot","mu","trademark","Eth","onehalf","plusminus","Thorn","onequarter","divide","brokenbar","degree","thorn","threequarters","twosuperior","registered","minus","eth","multiply","threesuperior","copyright","Aacute","Acircumflex","Adieresis","Agrave","Aring","Atilde","Ccedilla","Eacute","Ecircumflex","Edieresis","Egrave","Iacute","Icircumflex","Idieresis","Igrave","Ntilde","Oacute","Ocircumflex","Odieresis","Ograve","Otilde","Scaron","Uacute","Ucircumflex","Udieresis","Ugrave","Yacute","Ydieresis","Zcaron","aacute","acircumflex","adieresis","agrave","aring","atilde","ccedilla","eacute","ecircumflex","edieresis","egrave","iacute","icircumflex","idieresis","igrave","ntilde","oacute","ocircumflex","odieresis","ograve","otilde","scaron","uacute","ucircumflex","udieresis","ugrave","yacute","ydieresis","zcaron"],Ve=[".notdef","space","exclamsmall","Hungarumlautsmall","dollaroldstyle","dollarsuperior","ampersandsmall","Acutesmall","parenleftsuperior","parenrightsuperior","twodotenleader","onedotenleader","comma","hyphen","period","fraction","zerooldstyle","oneoldstyle","twooldstyle","threeoldstyle","fouroldstyle","fiveoldstyle","sixoldstyle","sevenoldstyle","eightoldstyle","nineoldstyle","colon","semicolon","commasuperior","threequartersemdash","periodsuperior","questionsmall","asuperior","bsuperior","centsuperior","dsuperior","esuperior","isuperior","lsuperior","msuperior","nsuperior","osuperior","rsuperior","ssuperior","tsuperior","ff","fi","fl","ffi","ffl","parenleftinferior","parenrightinferior","Circumflexsmall","hyphensuperior","Gravesmall","Asmall","Bsmall","Csmall","Dsmall","Esmall","Fsmall","Gsmall","Hsmall","Ismall","Jsmall","Ksmall","Lsmall","Msmall","Nsmall","Osmall","Psmall","Qsmall","Rsmall","Ssmall","Tsmall","Usmall","Vsmall","Wsmall","Xsmall","Ysmall","Zsmall","colonmonetary","onefitted","rupiah","Tildesmall","exclamdownsmall","centoldstyle","Lslashsmall","Scaronsmall","Zcaronsmall","Dieresissmall","Brevesmall","Caronsmall","Dotaccentsmall","Macronsmall","figuredash","hypheninferior","Ogoneksmall","Ringsmall","Cedillasmall","onequarter","onehalf","threequarters","questiondownsmall","oneeighth","threeeighths","fiveeighths","seveneighths","onethird","twothirds","zerosuperior","onesuperior","twosuperior","threesuperior","foursuperior","fivesuperior","sixsuperior","sevensuperior","eightsuperior","ninesuperior","zeroinferior","oneinferior","twoinferior","threeinferior","fourinferior","fiveinferior","sixinferior","seveninferior","eightinferior","nineinferior","centinferior","dollarinferior","periodinferior","commainferior","Agravesmall","Aacutesmall","Acircumflexsmall","Atildesmall","Adieresissmall","Aringsmall","AEsmall","Ccedillasmall","Egravesmall","Eacutesmall","Ecircumflexsmall","Edieresissmall","Igravesmall","Iacutesmall","Icircumflexsmall","Idieresissmall","Ethsmall","Ntildesmall","Ogravesmall","Oacutesmall","Ocircumflexsmall","Otildesmall","Odieresissmall","OEsmall","Oslashsmall","Ugravesmall","Uacutesmall","Ucircumflexsmall","Udieresissmall","Yacutesmall","Thornsmall","Ydieresissmall"],st=[".notdef","space","dollaroldstyle","dollarsuperior","parenleftsuperior","parenrightsuperior","twodotenleader","onedotenleader","comma","hyphen","period","fraction","zerooldstyle","oneoldstyle","twooldstyle","threeoldstyle","fouroldstyle","fiveoldstyle","sixoldstyle","sevenoldstyle","eightoldstyle","nineoldstyle","colon","semicolon","commasuperior","threequartersemdash","periodsuperior","asuperior","bsuperior","centsuperior","dsuperior","esuperior","isuperior","lsuperior","msuperior","nsuperior","osuperior","rsuperior","ssuperior","tsuperior","ff","fi","fl","ffi","ffl","parenleftinferior","parenrightinferior","hyphensuperior","colonmonetary","onefitted","rupiah","centoldstyle","figuredash","hypheninferior","onequarter","onehalf","threequarters","oneeighth","threeeighths","fiveeighths","seveneighths","onethird","twothirds","zerosuperior","onesuperior","twosuperior","threesuperior","foursuperior","fivesuperior","sixsuperior","sevensuperior","eightsuperior","ninesuperior","zeroinferior","oneinferior","twoinferior","threeinferior","fourinferior","fiveinferior","sixinferior","seveninferior","eightinferior","nineinferior","centinferior","dollarinferior","periodinferior","commainferior"],lt=["","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","space","exclam","quotedbl","numbersign","dollar","percent","ampersand","quoteright","parenleft","parenright","asterisk","plus","comma","hyphen","period","slash","zero","one","two","three","four","five","six","seven","eight","nine","colon","semicolon","less","equal","greater","question","at","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","bracketleft","backslash","bracketright","asciicircum","underscore","quoteleft","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","braceleft","bar","braceright","asciitilde","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","exclamdown","cent","sterling","fraction","yen","florin","section","currency","quotesingle","quotedblleft","guillemotleft","guilsinglleft","guilsinglright","fi","fl","","endash","dagger","daggerdbl","periodcentered","","paragraph","bullet","quotesinglbase","quotedblbase","quotedblright","guillemotright","ellipsis","perthousand","","questiondown","","grave","acute","circumflex","tilde","macron","breve","dotaccent","dieresis","","ring","cedilla","","hungarumlaut","ogonek","caron","emdash","","","","","","","","","","","","","","","","","AE","","ordfeminine","","","","","Lslash","Oslash","OE","ordmasculine","","","","","","ae","","","","dotlessi","","","lslash","oslash","oe","germandbls"],Ct=["","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","space","exclamsmall","Hungarumlautsmall","","dollaroldstyle","dollarsuperior","ampersandsmall","Acutesmall","parenleftsuperior","parenrightsuperior","twodotenleader","onedotenleader","comma","hyphen","period","fraction","zerooldstyle","oneoldstyle","twooldstyle","threeoldstyle","fouroldstyle","fiveoldstyle","sixoldstyle","sevenoldstyle","eightoldstyle","nineoldstyle","colon","semicolon","commasuperior","threequartersemdash","periodsuperior","questionsmall","","asuperior","bsuperior","centsuperior","dsuperior","esuperior","","","isuperior","","","lsuperior","msuperior","nsuperior","osuperior","","","rsuperior","ssuperior","tsuperior","","ff","fi","fl","ffi","ffl","parenleftinferior","","parenrightinferior","Circumflexsmall","hyphensuperior","Gravesmall","Asmall","Bsmall","Csmall","Dsmall","Esmall","Fsmall","Gsmall","Hsmall","Ismall","Jsmall","Ksmall","Lsmall","Msmall","Nsmall","Osmall","Psmall","Qsmall","Rsmall","Ssmall","Tsmall","Usmall","Vsmall","Wsmall","Xsmall","Ysmall","Zsmall","colonmonetary","onefitted","rupiah","Tildesmall","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","exclamdownsmall","centoldstyle","Lslashsmall","","","Scaronsmall","Zcaronsmall","Dieresissmall","Brevesmall","Caronsmall","","Dotaccentsmall","","","Macronsmall","","","figuredash","hypheninferior","","","Ogoneksmall","Ringsmall","Cedillasmall","","","","onequarter","onehalf","threequarters","questiondownsmall","oneeighth","threeeighths","fiveeighths","seveneighths","onethird","twothirds","","","zerosuperior","onesuperior","twosuperior","threesuperior","foursuperior","fivesuperior","sixsuperior","sevensuperior","eightsuperior","ninesuperior","zeroinferior","oneinferior","twoinferior","threeinferior","fourinferior","fiveinferior","sixinferior","seveninferior","eightinferior","nineinferior","centinferior","dollarinferior","periodinferior","commainferior","Agravesmall","Aacutesmall","Acircumflexsmall","Atildesmall","Adieresissmall","Aringsmall","AEsmall","Ccedillasmall","Egravesmall","Eacutesmall","Ecircumflexsmall","Edieresissmall","Igravesmall","Iacutesmall","Icircumflexsmall","Idieresissmall","Ethsmall","Ntildesmall","Ogravesmall","Oacutesmall","Ocircumflexsmall","Otildesmall","Odieresissmall","OEsmall","Oslashsmall","Ugravesmall","Uacutesmall","Ucircumflexsmall","Udieresissmall","Yacutesmall","Thornsmall","Ydieresissmall"],Ye=[".notdef",".null","nonmarkingreturn","space","exclam","quotedbl","numbersign","dollar","percent","ampersand","quotesingle","parenleft","parenright","asterisk","plus","comma","hyphen","period","slash","zero","one","two","three","four","five","six","seven","eight","nine","colon","semicolon","less","equal","greater","question","at","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","bracketleft","backslash","bracketright","asciicircum","underscore","grave","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","braceleft","bar","braceright","asciitilde","Adieresis","Aring","Ccedilla","Eacute","Ntilde","Odieresis","Udieresis","aacute","agrave","acircumflex","adieresis","atilde","aring","ccedilla","eacute","egrave","ecircumflex","edieresis","iacute","igrave","icircumflex","idieresis","ntilde","oacute","ograve","ocircumflex","odieresis","otilde","uacute","ugrave","ucircumflex","udieresis","dagger","degree","cent","sterling","section","bullet","paragraph","germandbls","registered","copyright","trademark","acute","dieresis","notequal","AE","Oslash","infinity","plusminus","lessequal","greaterequal","yen","mu","partialdiff","summation","product","pi","integral","ordfeminine","ordmasculine","Omega","ae","oslash","questiondown","exclamdown","logicalnot","radical","florin","approxequal","Delta","guillemotleft","guillemotright","ellipsis","nonbreakingspace","Agrave","Atilde","Otilde","OE","oe","endash","emdash","quotedblleft","quotedblright","quoteleft","quoteright","divide","lozenge","ydieresis","Ydieresis","fraction","currency","guilsinglleft","guilsinglright","fi","fl","daggerdbl","periodcentered","quotesinglbase","quotedblbase","perthousand","Acircumflex","Ecircumflex","Aacute","Edieresis","Egrave","Iacute","Icircumflex","Idieresis","Igrave","Oacute","Ocircumflex","apple","Ograve","Uacute","Ucircumflex","Ugrave","dotlessi","circumflex","tilde","macron","breve","dotaccent","ring","cedilla","hungarumlaut","ogonek","caron","Lslash","lslash","Scaron","scaron","Zcaron","zcaron","brokenbar","Eth","eth","Yacute","yacute","Thorn","thorn","minus","multiply","onesuperior","twosuperior","threesuperior","onehalf","onequarter","threequarters","franc","Gbreve","gbreve","Idotaccent","Scedilla","scedilla","Cacute","cacute","Ccaron","ccaron","dcroat"];function St(n){this.font=n}St.prototype.charToGlyphIndex=function(n){let i=n.codePointAt(0),r=this.font.glyphs;if(r)for(let o=0;o<r.length;o+=1){let c=r.get(o);for(let h=0;h<c.unicodes.length;h+=1)if(c.unicodes[h]===i)return o}return null};function Yt(n){this.cmap=n}Yt.prototype.charToGlyphIndex=function(n){return this.cmap.glyphIndexMap[n.codePointAt(0)]||0};function Ft(n,i){this.encoding=n,this.charset=i}Ft.prototype.charToGlyphIndex=function(n){let i=n.codePointAt(0),r=this.encoding[i];return this.charset.indexOf(r)};function Dt(n){switch(n.version){case 1:this.names=Ye.slice();break;case 2:this.names=new Array(n.numberOfGlyphs);for(let i=0;i<n.numberOfGlyphs;i++)n.glyphNameIndex[i]<Ye.length?this.names[i]=Ye[n.glyphNameIndex[i]]:this.names[i]=n.names[n.glyphNameIndex[i]-Ye.length];break;case 2.5:this.names=new Array(n.numberOfGlyphs);for(let i=0;i<n.numberOfGlyphs;i++)this.names[i]=Ye[i+n.glyphNameIndex[i]];break;case 3:this.names=[];break;default:this.names=[];break}}Dt.prototype.nameToGlyphIndex=function(n){return this.names.indexOf(n)},Dt.prototype.glyphIndexToName=function(n){return this.names[n]};function cn(n){let i,r=n.tables.cmap.glyphIndexMap,o=Object.keys(r);for(let c=0;c<o.length;c+=1){let h=o[c],d=r[h];i=n.glyphs.get(d),i.addUnicode(parseInt(h))}for(let c=0;c<n.glyphs.length;c+=1)i=n.glyphs.get(c),n.cffEncoding?i.name=n.cffEncoding.charset[c]:n.glyphNames.names&&(i.name=n.glyphNames.glyphIndexToName(c))}function je(n){n._IndexToUnicodeMap={};let i=n.tables.cmap.glyphIndexMap,r=Object.keys(i);for(let o=0;o<r.length;o+=1){let c=r[o],h=i[c];n._IndexToUnicodeMap[h]===void 0?n._IndexToUnicodeMap[h]={unicodes:[parseInt(c)]}:n._IndexToUnicodeMap[h].unicodes.push(parseInt(c))}}function hn(n,i){i.lowMemory?je(n):cn(n)}function Pt(n,i,r,o,c){n.beginPath(),n.moveTo(i,r),n.lineTo(o,c),n.stroke()}var Sn={line:Pt};function un(n,i){let r=new F(n,i),o=r.parseShort();o!==0&&console.warn("Only CPALv0 is currently fully supported.");let c=r.parseShort(),h=r.parseShort(),d=r.parseShort(),g=r.parseOffset32(),y=r.parseUShortList(h);r.relativeOffset=g;let b=r.parseULongList(d);return r.relativeOffset=g,{version:o,numPaletteEntries:c,colorRecords:b,colorRecordIndices:y}}function Ws({version:n=0,numPaletteEntries:i=0,colorRecords:r=[],colorRecordIndices:o=[0]}){return ye.argument(n===0,"Only CPALv0 are supported."),ye.argument(r.length,"No colorRecords given."),ye.argument(o.length,"No colorRecordIndices given."),o.length>1&&ye.argument(i,"Can't infer numPaletteEntries on multiple colorRecordIndices"),new X.Table("CPAL",[{name:"version",type:"USHORT",value:n},{name:"numPaletteEntries",type:"USHORT",value:i||r.length},{name:"numPalettes",type:"USHORT",value:o.length},{name:"numColorRecords",type:"USHORT",value:r.length},{name:"colorRecordsArrayOffset",type:"ULONG",value:12+2*o.length},...o.map((c,h)=>({name:"colorRecordIndices_"+h,type:"USHORT",value:c})),...r.map((c,h)=>({name:"colorRecords_"+h,type:"ULONG",value:c}))])}function ii(n){var i=(n&4278190080)>>24,r=(n&16711680)>>16,o=(n&65280)>>8,c=n&255;return i=i+256&255,r=r+256&255,o=o+256&255,c=(c+256&255)/255,{b:i,g:r,r:o,a:c}}function si(n,i,r=0,o="hexa"){if(i==65535)return"currentColor";let c=n&&n.tables&&n.tables.cpal;if(!c)return"currentColor";if(r>c.colorRecordIndices.length-1)throw new Error(`Palette index out of range (colorRecordIndices.length: ${c.colorRecordIndices.length}, index: ${i})`);if(i>c.numPaletteEntries)throw new Error(`Color index out of range (numPaletteEntries: ${c.numPaletteEntries}, index: ${i})`);let h=c.colorRecordIndices[r]+i;if(h>c.colorRecords)throw new Error(`Color index out of range (colorRecords.length: ${c.colorRecords.length}, lookupIndex: ${h})`);let d=ii(c.colorRecords[h]);return o==="bgra"?d:fn(d,o)}function mt(n){return("0"+parseInt(n).toString(16)).slice(-2)}function sn(n){let i=n.r/255,r=n.g/255,o=n.b/255,c=Math.max(i,r,o),h=Math.min(i,r,o),d,g,y=(c+h)/2;if(c===h)d=g=0;else{let b=c-h;switch(g=y>.5?b/(2-c-h):b/(c+h),c){case i:d=(r-o)/b+(r<o?6:0);break;case r:d=(o-i)/b+2;break;case o:d=(i-r)/b+4;break}d/=6}return{h:d*360,s:g*100,l:y*100}}function On(n){let{h:i,s:r,l:o,a:c}=n;i=i%360,r/=100,o/=100;let h=(1-Math.abs(2*o-1))*r,d=h*(1-Math.abs(i/60%2-1)),g=o-h/2,y=0,b=0,_=0;return 0<=i&&i<60?(y=h,b=d,_=0):60<=i&&i<120?(y=d,b=h,_=0):120<=i&&i<180?(y=0,b=h,_=d):180<=i&&i<240?(y=0,b=d,_=h):240<=i&&i<300?(y=d,b=0,_=h):300<=i&&i<=360&&(y=h,b=0,_=d),{r:Math.round((y+g)*255),g:Math.round((b+g)*255),b:Math.round((_+g)*255),a:c}}function zt(n){return parseInt(`0x${mt(n.b)}${mt(n.g)}${mt(n.r)}${mt(n.a*255)}`,16)}function $t(n,i="hexa"){let r=i=="raw"||i=="cpal",o=Number.isInteger(n),c=!0;if(o&&r||n==="currentColor")return n;if(typeof n=="object"){if(i=="bgra")return n;if(r)return zt(n)}else if(!o&&/^#([a-f0-9]{3}|[a-f0-9]{4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(n.trim())){switch(n=n.trim().substring(1),n.length){case 3:n={r:parseInt(n[0].repeat(2),16),g:parseInt(n[1].repeat(2),16),b:parseInt(n[2].repeat(2),16),a:1};break;case 4:n={r:parseInt(n[0].repeat(2),16),g:parseInt(n[1].repeat(2),16),b:parseInt(n[2].repeat(2),16),a:parseInt(n[3].repeat(2),16)/255};break;case 6:n={r:parseInt(n[0]+n[1],16),g:parseInt(n[2]+n[3],16),b:parseInt(n[4]+n[5],16),a:1};break;case 8:n={r:parseInt(n[0]+n[1],16),g:parseInt(n[2]+n[3],16),b:parseInt(n[4]+n[5],16),a:parseInt(n[6]+n[7],16)/255};break}if(i=="bgra")return n}else if(typeof document<"u"&&/^[a-z]+$/i.test(n)){let h=document.createElement("canvas").getContext("2d");h.fillStyle=n;let d=fn(h.fillStyle,"hexa");d==="#000000ff"&&n.toLowerCase()!=="black"?c=!1:n=d}else{n=n.trim();let h=/rgba?\(\s*(?:(\d*\.\d+)(%?)|(\d+)(%?))\s*(?:,|\s*)\s*(?:(\d*\.\d+)(%?)|(\d+)(%?))\s*(?:,|\s*)\s*(?:(\d*\.\d+)(%?)|(\d+)(%?))\s*(?:(?:,|\s|\/)\s*(?:(0*(?:\.\d+)?()|0*1(?:\.0+)?())|(?:\.\d+)|(\d+)(%)|(\d*\.\d+)(%)))?\s*\)/;if(h.test(n)){let d=n.match(h).filter(g=>typeof g<"u");n={r:Math.round(parseFloat(d[1])/(d[2]?.39215686274509803:1)),g:Math.round(parseFloat(d[3])/(d[4]?.39215686274509803:1)),b:Math.round(parseFloat(d[5])/(d[6]?.39215686274509803:1)),a:d[7]?parseFloat(d[7])/(d[8]?100:1):1}}else{let d=/hsla?\(\s*(?:(\d*\.\d+|\d+)(deg|turn|))\s*(?:,|\s*)\s*(?:(\d*\.\d+)%?|(\d+)%?)\s*(?:,|\s*)\s*(?:(\d*\.\d+)%?|(\d+)%?)\s*(?:(?:,|\s|\/)\s*(?:(0*(?:\.\d+)?()|0*1(?:\.0+)?())|(?:\.\d+)|(\d+)(%)|(\d*\.\d+)(%)))?\s*\)/;if(d.test(n)){let g=n.match(d).filter(y=>typeof y<"u");n=On({h:parseFloat(g[1])*(g[2]==="turn"?360:1),s:parseFloat(g[3]),l:parseFloat(g[4]),a:g[5]?parseFloat(g[5])/(g[6]?100:1):1})}else c=!1}}if(!c)throw new Error(`Invalid color format: ${n}`);return fn(n,i)}function fn(n,i="hexa"){if(n==="currentColor")return n;if(Number.isInteger(n)){if(i=="raw"||i=="cpal")return n;n=ii(n)}else typeof n!="object"&&(n=$t(n,"bgra"));let r=["hsl","hsla"].includes(i)?sn(n):null;switch(i){case"rgba":return`rgba(${n.r}, ${n.g}, ${n.b}, ${parseFloat(n.a.toFixed(3))})`;case"rgb":return`rgb(${n.r}, ${n.g}, ${n.b})`;case"hex":case"hex6":case"hex-6":return`#${mt(n.r)}${mt(n.g)}${mt(n.b)}`;case"hexa":case"hex8":case"hex-8":return`#${mt(n.r)}${mt(n.g)}${mt(n.b)}${mt(n.a*255)}`;case"hsl":return`hsl(${r.h.toFixed(2)}, ${r.s.toFixed(2)}%, ${r.l.toFixed(2)}%)`;case"hsla":return`hsla(${r.h.toFixed(2)}, ${r.s.toFixed(2)}%, ${r.l.toFixed(2)}%, ${parseFloat(n.a.toFixed(3))})`;case"bgra":return n;case"raw":case"cpal":return zt(n);default:throw new Error("Unknown color format: "+i)}}var Nr={parse:un,make:Ws,getPaletteColor:si,parseColor:$t,formatColor:fn};function lm(n,i){let r=i||new We;return{configurable:!0,get:function(){return typeof r=="function"&&(r=r()),r},set:function(o){r=o}}}function pn(n){this.bindConstructorValues(n)}pn.prototype.bindConstructorValues=function(n){if(this.index=n.index||0,n.name===".notdef"?n.unicode=void 0:n.name===".null"&&(n.unicode=0),n.unicode===0&&n.name!==".null")throw new Error('The unicode value "0" is reserved for the glyph name ".null" and cannot be used by any other glyph.');this.name=n.name||null,this.unicode=n.unicode,this.unicodes=n.unicodes||(n.unicode!==void 0?[n.unicode]:[]),"xMin"in n&&(this.xMin=n.xMin),"yMin"in n&&(this.yMin=n.yMin),"xMax"in n&&(this.xMax=n.xMax),"yMax"in n&&(this.yMax=n.yMax),"advanceWidth"in n&&(this.advanceWidth=n.advanceWidth),"leftSideBearing"in n&&(this.leftSideBearing=n.leftSideBearing),"points"in n&&(this.points=n.points),Object.defineProperty(this,"path",lm(this,n.path))},pn.prototype.addUnicode=function(n){this.unicodes.length===0&&(this.unicode=n),this.unicodes.push(n)},pn.prototype.getBoundingBox=function(){return this.path.getBoundingBox()},pn.prototype.getPath=function(n,i,r,o,c){n=n!==void 0?n:0,i=i!==void 0?i:0,r=r!==void 0?r:72,o=Object.assign({},c&&c.defaultRenderOptions,o);let h,d,g=o.xScale,y=o.yScale,b=1/(this.path.unitsPerEm||1e3)*r,_=this;c&&c.variation&&(_=c.variation.getTransform(this,o.variation),h=_.path.commands),o.hinting&&c&&c.hinting&&(d=_.path&&c.hinting.exec(_,r,o)),d?(h=c.hinting.getCommands(d),n=Math.round(n),i=Math.round(i),g=y=1):(h=_.path.commands,g===void 0&&(g=b),y===void 0&&(y=b));let P=new We;if(o.drawSVG){let D=this.getSvgImage(c);if(D){let $=new We;return $._image={image:D.image,x:n+D.leftSideBearing*b,y:i-D.baseline*b,width:D.image.width*b,height:D.image.height*b},P._layers=[$],P}}if(o.drawLayers){let D=this.getLayers(c);if(D&&D.length){P._layers=[];for(let $=0;$<D.length;$+=1){let z=D[$],q=si(c,z.paletteIndex,o.usePalette);q==="currentColor"?q=o.fill||"black":q=fn(q,o.colorFormat||"rgba"),o=Object.assign({},o,{fill:q}),P._layers.push(this.getPath.call(z.glyph,n,i,r,o,c))}return P}}P.fill=o.fill||this.path.fill,P.stroke=this.path.stroke,P.strokeWidth=this.path.strokeWidth*b;for(let D=0;D<h.length;D+=1){let $=h[D];$.type==="M"?P.moveTo(n+$.x*g,i+-$.y*y):$.type==="L"?P.lineTo(n+$.x*g,i+-$.y*y):$.type==="Q"?P.quadraticCurveTo(n+$.x1*g,i+-$.y1*y,n+$.x*g,i+-$.y*y):$.type==="C"?P.curveTo(n+$.x1*g,i+-$.y1*y,n+$.x2*g,i+-$.y2*y,n+$.x*g,i+-$.y*y):$.type==="Z"&&P.stroke&&P.strokeWidth&&P.closePath()}return P},pn.prototype.getLayers=function(n){if(!n)throw new Error("The font object is required to read the colr/cpal tables in order to get the layers.");return n.layers.get(this.index)},pn.prototype.getSvgImage=function(n){if(!n)throw new Error("The font object is required to read the svg table in order to get the image.");return n.svgImages.get(this.index)},pn.prototype.getContours=function(n=null){if(this.points===void 0&&!n)return[];let i=[],r=[],o=n||this.points;for(let c=0;c<o.length;c+=1){let h=o[c];r.push(h),h.lastPointOfContour&&(i.push(r),r=[])}return ye.argument(r.length===0,"There are still points left in the current contour."),i},pn.prototype.getMetrics=function(){let n=this.path.commands,i=[],r=[];for(let c=0;c<n.length;c+=1){let h=n[c];h.type!=="Z"&&(i.push(h.x),r.push(h.y)),(h.type==="Q"||h.type==="C")&&(i.push(h.x1),r.push(h.y1)),h.type==="C"&&(i.push(h.x2),r.push(h.y2))}let o={xMin:Math.min.apply(null,i),yMin:Math.min.apply(null,r),xMax:Math.max.apply(null,i),yMax:Math.max.apply(null,r),leftSideBearing:this.leftSideBearing};return isFinite(o.xMin)||(o.xMin=0),isFinite(o.xMax)||(o.xMax=this.advanceWidth),isFinite(o.yMin)||(o.yMin=0),isFinite(o.yMax)||(o.yMax=0),o.rightSideBearing=this.advanceWidth-o.leftSideBearing-(o.xMax-o.xMin),o},pn.prototype.draw=function(n,i,r,o,c,h){c=Object.assign({},h&&h.defaultRenderOptions,c),this.getPath(i,r,o,c,h).draw(n)},pn.prototype.drawPoints=function(n,i,r,o,c,h){if(c=Object.assign({},h&&h.defaultRenderOptions,c),c.drawLayers){let D=this.getLayers(h);if(D&&D.length){for(let $=0;$<D.length;$+=1)D[$].glyph.index!==this.index&&this.drawPoints.call(D[$].glyph,n,i,r,o);return}}function d(D,$,z,q){n.beginPath();for(let ue=0;ue<D.length;ue+=1)n.moveTo($+D[ue].x*q,z+D[ue].y*q),n.arc($+D[ue].x*q,z+D[ue].y*q,2,0,Math.PI*2,!1);n.fill()}i=i!==void 0?i:0,r=r!==void 0?r:0,o=o!==void 0?o:24;let g=1/this.path.unitsPerEm*o,y=[],b=[],P=this.path.commands;h&&h.variation&&(P=h.variation.getTransform(this,c.variation).path.commands);for(let D=0;D<P.length;D+=1){let $=P[D];$.x!==void 0&&y.push({x:$.x,y:-$.y}),$.x1!==void 0&&b.push({x:$.x1,y:-$.y1}),$.x2!==void 0&&b.push({x:$.x2,y:-$.y2})}n.fillStyle="blue",d(y,i,r,g),n.fillStyle="red",d(b,i,r,g)},pn.prototype.drawMetrics=function(n,i,r,o){let c;i=i!==void 0?i:0,r=r!==void 0?r:0,o=o!==void 0?o:24,c=1/this.path.unitsPerEm*o,n.lineWidth=1,n.strokeStyle="black",Sn.line(n,i,-1e4,i,1e4),Sn.line(n,-1e4,r,1e4,r);let h=this.xMin||0,d=this.yMin||0,g=this.xMax||0,y=this.yMax||0,b=this.advanceWidth||0;n.strokeStyle="blue",Sn.line(n,i+h*c,-1e4,i+h*c,1e4),Sn.line(n,i+g*c,-1e4,i+g*c,1e4),Sn.line(n,-1e4,r+-d*c,1e4,r+-d*c),Sn.line(n,-1e4,r+-y*c,1e4,r+-y*c),n.strokeStyle="green",Sn.line(n,i+b*c,-1e4,i+b*c,1e4)},pn.prototype.toPathData=function(n,i){n=Object.assign({},{variation:i&&i.defaultRenderOptions.variation},n);let r=this;i&&i.variation&&(r=i.variation.getTransform(this,n.variation));let o=r.points&&n.pointsTransform?n.pointsTransform(r.points):r.path;return n.pathTransform&&(o=n.pathTransform(o)),o.toPathData(n)},pn.prototype.fromSVG=function(n,i={}){return this.path.fromSVG(n,i)},pn.prototype.toSVG=function(n,i){let r=this.toPathData.apply(this,[n,i]);return this.path.toSVG(n,r)},pn.prototype.toDOMElement=function(n,i){n=Object.assign({},{variation:i&&i.defaultRenderOptions.variation},n);let r=this.path;return i&&i.variation&&(r=i.variation.getTransform(this,n.variation).path),r.toDOMElement(n)};var Xs=pn;function qs(n,i,r){Object.defineProperty(n,i,{get:function(){return typeof n[r]>"u"&&n.path,n[r]},set:function(o){n[r]=o},enumerable:!0,configurable:!0})}function eo(n,i){if(this.font=n,this.glyphs={},Array.isArray(i))for(let r=0;r<i.length;r++){let o=i[r];o.path.unitsPerEm=n.unitsPerEm,this.glyphs[r]=o}this.length=i&&i.length||0}typeof Symbol<"u"&&Symbol.iterator&&(eo.prototype[Symbol.iterator]=function(){let n=-1;return{next:(function(){n++;let i=n>=this.length-1;return{value:this.get(n),done:i}}).bind(this)}}),eo.prototype.get=function(n){if(this.font._push&&this.glyphs[n]===void 0){this.font._push(n),typeof this.glyphs[n]=="function"&&(this.glyphs[n]=this.glyphs[n]());let i=this.glyphs[n],r=this.font._IndexToUnicodeMap[n];if(r)for(let o=0;o<r.unicodes.length;o++)i.addUnicode(r.unicodes[o]);this.font.cffEncoding?i.name=this.font.cffEncoding.charset[n]:this.font.glyphNames.names&&(i.name=this.font.glyphNames.glyphIndexToName(n)),this.glyphs[n].advanceWidth=this.font._hmtxTableData[n].advanceWidth,this.glyphs[n].leftSideBearing=this.font._hmtxTableData[n].leftSideBearing}else typeof this.glyphs[n]=="function"&&(this.glyphs[n]=this.glyphs[n]());return this.glyphs[n]},eo.prototype.push=function(n,i){this.glyphs[n]=i,this.length++};function cm(n,i){return new Xs({index:i,font:n})}function um(n,i,r,o,c,h){return function(){let d=new Xs({index:i,font:n});return d.path=function(){r(d,o,c);let g=h(n.glyphs,d);return g.unitsPerEm=n.unitsPerEm,g},qs(d,"numberOfContours","_numberOfContours"),qs(d,"xMin","_xMin"),qs(d,"xMax","_xMax"),qs(d,"yMin","_yMin"),qs(d,"yMax","_yMax"),qs(d,"points","_points"),d}}function hm(n,i,r,o,c){return function(){let h=new Xs({index:i,font:n});return h.path=function(){let d=r(n,h,o,c);return d.unitsPerEm=n.unitsPerEm,d},h}}var vi={GlyphSet:eo,glyphLoader:cm,ttfGlyphLoader:um,cffGlyphLoader:hm};function wh(n,i){if(n===i)return!0;if(Array.isArray(n)&&Array.isArray(i)){if(n.length!==i.length)return!1;for(let r=0;r<n.length;r+=1)if(!wh(n[r],i[r]))return!1;return!0}else return!1}var Ch=10;function to(n){let i;return n.length<1240?i=107:n.length<33900?i=1131:i=32768,i}function _i(n,i,r,o){let c=[],h=[],d=o>1?fe.getULong(n,i):fe.getCard16(n,i),g=o>1?4:2,y,b;if(d!==0){let _=fe.getByte(n,i+g);if(_<1||_>4)throw new Error("CFF INDEX has an invalid offset size of "+_+".");y=i+(d+1)*_+g;let P=i+g+1;for(let D=0;D<d+1;D+=1)c.push(fe.getOffset(n,P,_)),P+=_;b=y+c[d]}else b=i+g;for(let _=0;_<c.length-1;_+=1){let P=fe.getBytes(n,y+c[_],y+c[_+1]);r&&(P=r(P,n,i,o)),h.push(P)}return{objects:h,startOffset:i,endOffset:b}}function fm(n,i,r){let o=[],c=r>1?fe.getULong(n,i):fe.getCard16(n,i),h=r>1?4:2,d,g;if(c!==0){let y=fe.getByte(n,i+h);if(y<1||y>4)throw new Error("CFF INDEX has an invalid offset size of "+y+".");d=i+(c+1)*y+h;let b=i+h+1;for(let _=0;_<c+1;_+=1)o.push(fe.getOffset(n,b,y)),b+=y;g=d+o[c]}else g=i+h;return{offsets:o,startOffset:i,endOffset:g}}function dm(n,i,r,o,c,h){let d=h>1?fe.getULong(r,o):fe.getCard16(r,o),g=h>1?4:2,y=0;if(d!==0){let _=fe.getByte(r,o+g);y=o+(d+1)*_+g}let b=fe.getBytes(r,y+i[n],y+i[n+1]);return c&&(b=c(b)),b}function pm(n){let i="",o=["0","1","2","3","4","5","6","7","8","9",".","E","E-",null,"-"];for(;;){let c=n.parseByte(),h=c>>4,d=c&15;if(h===15||(i+=o[h],d===15))break;i+=o[d]}return parseFloat(i)}function mm(n,i){let r,o,c,h;if(i===28)return r=n.parseByte(),o=n.parseByte(),r<<8|o;if(i===29)return r=n.parseByte(),o=n.parseByte(),c=n.parseByte(),h=n.parseByte(),r<<24|o<<16|c<<8|h;if(i===30)return pm(n);if(i>=32&&i<=246)return i-139;if(i>=247&&i<=250)return r=n.parseByte(),(i-247)*256+r+108;if(i>=251&&i<=254)return r=n.parseByte(),-(i-251)*256-r-108;throw new Error("Invalid b0 "+i)}function gm(n){let i={};for(let r=0;r<n.length;r+=1){let o=n[r][0],c=n[r][1],h;if(c.length===1?h=c[0]:h=c,Object.prototype.hasOwnProperty.call(i,o)&&!isNaN(i[o]))throw new Error("Object "+i+" already has key "+o);i[o]=h}return i}function Cc(n,i,r,o){i=i!==void 0?i:0;let c=new fe.Parser(n,i),h=[],d=[];r=r!==void 0?r:n.byteLength;let g=o<2?22:28;for(;c.relativeOffset<r;){let y=c.parseByte();if(y<g){if(y===12&&(y=1200+c.parseByte()),o>1&&y===23){Tm(d);continue}h.push([y,d]),d=[]}else d.push(mm(c,y,o))}return gm(h)}function Fr(n,i){return i<=390?i=qe[i]:n?i=n[i-391]:i=void 0,i}function Rc(n,i,r){let o={},c;for(let h=0;h<i.length;h+=1){let d=i[h];if(Array.isArray(d.type)){let g=[];g.length=d.type.length;for(let y=0;y<d.type.length;y++)c=n[d.op]!==void 0?n[d.op][y]:void 0,c===void 0&&(c=d.value!==void 0&&d.value[y]!==void 0?d.value[y]:null),d.type[y]==="SID"&&(c=Fr(r,c)),g[y]=c;o[d.name]=g}else c=n[d.op],c===void 0&&(c=d.value!==void 0?d.value:null),d.type==="SID"&&(c=Fr(r,c)),o[d.name]=c}return o}function xm(n,i){let r={};if(r.formatMajor=fe.getCard8(n,i),r.formatMinor=fe.getCard8(n,i+1),r.formatMajor>2)throw new Error(`Unsupported CFF table version ${r.formatMajor}.${r.formatMinor}`);return r.size=fe.getCard8(n,i+2),r.formatMajor<2?(r.offsetSize=fe.getCard8(n,i+3),r.startOffset=i,r.endOffset=i+4):(r.topDictLength=fe.getCard16(n,i+3),r.endOffset=i+8),r}var Rh=[{name:"version",op:0,type:"SID"},{name:"notice",op:1,type:"SID"},{name:"copyright",op:1200,type:"SID"},{name:"fullName",op:2,type:"SID"},{name:"familyName",op:3,type:"SID"},{name:"weight",op:4,type:"SID"},{name:"isFixedPitch",op:1201,type:"number",value:0},{name:"italicAngle",op:1202,type:"number",value:0},{name:"underlinePosition",op:1203,type:"number",value:-100},{name:"underlineThickness",op:1204,type:"number",value:50},{name:"paintType",op:1205,type:"number",value:0},{name:"charstringType",op:1206,type:"number",value:2},{name:"fontMatrix",op:1207,type:["real","real","real","real","real","real"],value:[.001,0,0,.001,0,0]},{name:"uniqueId",op:13,type:"number"},{name:"fontBBox",op:5,type:["number","number","number","number"],value:[0,0,0,0]},{name:"strokeWidth",op:1208,type:"number",value:0},{name:"xuid",op:14,type:[],value:null},{name:"charset",op:15,type:"offset",value:0},{name:"encoding",op:16,type:"offset",value:0},{name:"charStrings",op:17,type:"offset",value:0},{name:"private",op:18,type:["number","offset"],value:[0,0]},{name:"ros",op:1230,type:["SID","SID","number"]},{name:"cidFontVersion",op:1231,type:"number",value:0},{name:"cidFontRevision",op:1232,type:"number",value:0},{name:"cidFontType",op:1233,type:"number",value:0},{name:"cidCount",op:1234,type:"number",value:8720},{name:"uidBase",op:1235,type:"number"},{name:"fdArray",op:1236,type:"offset"},{name:"fdSelect",op:1237,type:"offset"},{name:"fontName",op:1238,type:"SID"}],Ih=[{name:"fontMatrix",op:1207,type:["real","real","real","real","real","real"],value:[.001,0,0,.001,0,0]},{name:"charStrings",op:17,type:"offset"},{name:"fdArray",op:1236,type:"offset"},{name:"fdSelect",op:1237,type:"offset"},{name:"vstore",op:24,type:"offset"}],Lh=[{name:"subrs",op:19,type:"offset",value:0},{name:"defaultWidthX",op:20,type:"number",value:0},{name:"nominalWidthX",op:21,type:"number",value:0}],Ph=[{name:"blueValues",op:6,type:"delta"},{name:"otherBlues",op:7,type:"delta"},{name:"familyBlues",op:7,type:"delta"},{name:"familyBlues",op:8,type:"delta"},{name:"familyOtherBlues",op:9,type:"delta"},{name:"blueScale",op:1209,type:"number",value:.039625},{name:"blueShift",op:1210,type:"number",value:7},{name:"blueFuzz",op:1211,type:"number",value:1},{name:"stdHW",op:10,type:"number"},{name:"stdVW",op:11,type:"number"},{name:"stemSnapH",op:1212,type:"number"},{name:"stemSnapV",op:1213,type:"number"},{name:"languageGroup",op:1217,type:"number",value:0},{name:"expansionFactor",op:1218,type:"number",value:.06},{name:"vsindex",op:22,type:"number",value:0},{name:"subrs",op:19,type:"offset"}],ym=[{name:"private",op:18,type:["number","offset"],value:[0,0]}];function vm(n,i,r,o){let c=Cc(n,i,n.byteLength,o);return Rc(c,o>1?Ih:Rh,r)}function Ic(n,i,r,o,c){let h=Cc(n,i,r,c);return Rc(h,c>1?Ph:Lh,o)}function _m(n,i,r){let o=Cc(n,i,void 0,r);return Rc(o,ym)}function Sm(n,i,r){let o=[];for(let c=0;c<r.length;c++){let h=new DataView(new Uint8Array(r[c]).buffer),d=_m(h,0,2),g=d.private[0],y=d.private[1];if(g!==0&&y!==0){let b=Ic(n,y+i,g,[],2);if(b.subrs){let _=y+b.subrs,P=_i(n,_+i,void 0,2);d._subrs=P.objects,d._subrsBias=to(d._subrs)}d._privateDict=b}o.push(d)}return o}function Lc(n,i,r,o,c){let h=[];for(let d=0;d<r.length;d+=1){let g=new DataView(new Uint8Array(r[d]).buffer),y=vm(g,0,o,c);y._subrs=[],y._subrsBias=0,y._defaultWidthX=0,y._nominalWidthX=0;let b=c<2?y.private[0]:0,_=c<2?y.private[1]:0;if(b!==0&&_!==0){let P=Ic(n,_+i,b,o,c);if(y._defaultWidthX=P.defaultWidthX,y._nominalWidthX=P.nominalWidthX,P.subrs!==0){let D=_+P.subrs,$=_i(n,D+i,void 0,c);y._subrs=$.objects,y._subrsBias=to(y._subrs)}y._privateDict=P}h.push(y)}return h}function bm(n,i,r,o,c){let h,d,g=new fe.Parser(n,i);r-=1;let y=[".notdef"],b=g.parseCard8();if(b===0)for(let _=0;_<r;_+=1)h=g.parseSID(),c?y.push(h):y.push(Fr(o,h)||h);else if(b===1)for(;y.length<=r;){h=g.parseSID(),d=g.parseCard8();for(let _=0;_<=d;_+=1)c?y.push("cid"+("00000"+h).slice(-5)):y.push(Fr(o,h)||h),h+=1}else if(b===2)for(;y.length<=r;){h=g.parseSID(),d=g.parseCard16();for(let _=0;_<=d;_+=1)c?y.push("cid"+("00000"+h).slice(-5)):y.push(Fr(o,h)||h),h+=1}else throw new Error("Unknown charset format "+b);return y}function Mm(n,i){let r,o={},c=new fe.Parser(n,i),h=c.parseCard8();if(h===0){let d=c.parseCard8();for(let g=0;g<d;g+=1)r=c.parseCard8(),o[r]=g}else if(h===1){let d=c.parseCard8();r=1;for(let g=0;g<d;g+=1){let y=c.parseCard8(),b=c.parseCard8();for(let _=y;_<=y+b;_+=1)o[_]=r,r+=1}}else throw new Error("Unknown encoding format "+h);return o}function Tm(n){let i=n.pop();for(;n.length>i;)n.pop()}function Dh(n,i){let r=n.tables.cff&&n.tables.cff.topDict&&n.tables.cff.topDict.paintType||0;return r===2&&(i.fill=null,i.stroke="black",i.strokeWidth=n.tables.cff.topDict.strokeWidth||0),r}function Pc(n,i,r,o,c){let h,d,g,y,b=new We,_=[],P=0,D=!1,$=!1,z=0,q=0,ue,Te,Fe,at,bt=0,Ot=[],Gt,Vt=0,rn=n.tables.cff2||n.tables.cff;if(Fe=rn.topDict._defaultWidthX,at=rn.topDict._nominalWidthX,c=c||n.variation&&n.variation.get(),i.getBlendPath||(i.getBlendPath=function(Ze){return Pc(n,i,r,o,Ze)}),n.isCIDFont||o>1){let Ze=rn.topDict._fdSelect?rn.topDict._fdSelect[i.index]:0,Ke=rn.topDict._fdArray[Ze];ue=Ke._subrs,Te=Ke._subrsBias,o>1?(Ot=rn.topDict._vstore.itemVariationStore,bt=Ke._privateDict.vsindex):(Fe=Ke._defaultWidthX,at=Ke._nominalWidthX)}else ue=rn.topDict._subrs,Te=rn.topDict._subrsBias;let oi=Dh(n,b),Mt=Fe;function kn(Ze,Ke){$&&oi!==2&&b.closePath(),b.moveTo(Ze,Ke),$=!0}function Mn(){let Ze;Ze=(_.length&1)!==0,Ze&&!D&&(Mt=_.shift()+at),P+=_.length>>1,_.length=0,D=!0}function tt(Ze){let Ke,mn,rs,ho,As,li,Tn,$n,gn,Bn,En,An,nn=0;for(;nn<Ze.length;){let Kn=Ze[nn];switch(nn+=1,Kn){case 1:Mn();break;case 3:Mn();break;case 4:_.length>1&&!D&&(Mt=_.shift()+at,D=!0),q+=_.pop(),kn(z,q);break;case 5:for(;_.length>0;)z+=_.shift(),q+=_.shift(),b.lineTo(z,q);break;case 6:for(;_.length>0&&(z+=_.shift(),b.lineTo(z,q),_.length!==0);)q+=_.shift(),b.lineTo(z,q);break;case 7:for(;_.length>0&&(q+=_.shift(),b.lineTo(z,q),_.length!==0);)z+=_.shift(),b.lineTo(z,q);break;case 8:for(;_.length>0;)h=z+_.shift(),d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),z=g+_.shift(),q=y+_.shift(),b.curveTo(h,d,g,y,z,q);break;case 10:if(As=_.pop()+Te,li=ue[As],li){if(Vt>=Ch){console.warn("CFF charstring subroutine call depth exceeded, skipping callsubr");break}Vt++,tt(li),Vt--}break;case 11:if(o>1){console.error("CFF CharString operator return (11) is not supported in CFF2");break}return;case 12:switch(Kn=Ze[nn],nn+=1,Kn){case 35:h=z+_.shift(),d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),Tn=g+_.shift(),$n=y+_.shift(),gn=Tn+_.shift(),Bn=$n+_.shift(),En=gn+_.shift(),An=Bn+_.shift(),z=En+_.shift(),q=An+_.shift(),_.shift(),b.curveTo(h,d,g,y,Tn,$n),b.curveTo(gn,Bn,En,An,z,q);break;case 34:h=z+_.shift(),d=q,g=h+_.shift(),y=d+_.shift(),Tn=g+_.shift(),$n=y,gn=Tn+_.shift(),Bn=y,En=gn+_.shift(),An=q,z=En+_.shift(),b.curveTo(h,d,g,y,Tn,$n),b.curveTo(gn,Bn,En,An,z,q);break;case 36:h=z+_.shift(),d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),Tn=g+_.shift(),$n=y,gn=Tn+_.shift(),Bn=y,En=gn+_.shift(),An=Bn+_.shift(),z=En+_.shift(),b.curveTo(h,d,g,y,Tn,$n),b.curveTo(gn,Bn,En,An,z,q);break;case 37:h=z+_.shift(),d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),Tn=g+_.shift(),$n=y+_.shift(),gn=Tn+_.shift(),Bn=$n+_.shift(),En=gn+_.shift(),An=Bn+_.shift(),Math.abs(En-z)>Math.abs(An-q)?z=En+_.shift():q=An+_.shift(),b.curveTo(h,d,g,y,Tn,$n),b.curveTo(gn,Bn,En,An,z,q);break;default:console.log("Glyph "+i.index+": unknown operator 1200"+Kn),_.length=0}break;case 14:if(o>1){console.error("CFF CharString operator endchar (14) is not supported in CFF2");break}if(_.length>=4){let ws=lt[_.pop()],js=lt[_.pop()],fo=_.pop(),po=_.pop();if(ws&&js){i.isComposite=!0,i.components=[];let Kf=n.cffEncoding.charset.indexOf(ws),jf=n.cffEncoding.charset.indexOf(js);i.components.push({glyphIndex:jf,dx:0,dy:0}),i.components.push({glyphIndex:Kf,dx:po,dy:fo}),b.extend(n.glyphs.get(jf).path);let fv=n.glyphs.get(Kf),jc=JSON.parse(JSON.stringify(fv.path.commands));for(let Qc=0;Qc<jc.length;Qc+=1){let bi=jc[Qc];bi.type!=="Z"&&(bi.x+=po,bi.y+=fo),(bi.type==="Q"||bi.type==="C")&&(bi.x1+=po,bi.y1+=fo),bi.type==="C"&&(bi.x2+=po,bi.y2+=fo)}b.extend(jc)}}else _.length>0&&!D&&(Mt=_.shift()+at,D=!0);$&&oi!==2&&(b.closePath(),$=!1);break;case 15:if(o<2){console.error("CFF2 CharString operator vsindex (15) is not supported in CFF");break}bt=_.pop();break;case 16:if(o<2){console.error("CFF2 CharString operator blend (16) is not supported in CFF");break}Gt||(Gt=n.variation&&c&&n.variation.process.getBlendVector(Ot,bt,c));var Wt=_.pop(),Pn=Gt?Gt.length:Ot.itemVariationSubtables[bt].regionIndexes.length,Jn=Wt*Pn,ci=_.length-Jn,ki=ci-Wt;if(Gt)for(let ws=0;ws<Wt;ws++){var Jf=_[ki+ws];for(let js=0;js<Pn;js++)Jf+=Gt[js]*_[ci++];_[ki+ws]=Jf}for(;Jn--;)_.pop();break;case 18:Mn();break;case 19:case 20:Mn(),nn+=P+7>>3;break;case 21:_.length>2&&!D&&(Mt=_.shift()+at,D=!0),q+=_.pop(),z+=_.pop(),kn(z,q);break;case 22:_.length>1&&!D&&(Mt=_.shift()+at,D=!0),z+=_.pop(),kn(z,q);break;case 23:Mn();break;case 24:for(;_.length>2;)h=z+_.shift(),d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),z=g+_.shift(),q=y+_.shift(),b.curveTo(h,d,g,y,z,q);z+=_.shift(),q+=_.shift(),b.lineTo(z,q);break;case 25:for(;_.length>6;)z+=_.shift(),q+=_.shift(),b.lineTo(z,q);h=z+_.shift(),d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),z=g+_.shift(),q=y+_.shift(),b.curveTo(h,d,g,y,z,q);break;case 26:for(_.length&1&&(z+=_.shift());_.length>0;)h=z,d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),z=g,q=y+_.shift(),b.curveTo(h,d,g,y,z,q);break;case 27:for(_.length&1&&(q+=_.shift());_.length>0;)h=z+_.shift(),d=q,g=h+_.shift(),y=d+_.shift(),z=g+_.shift(),q=y,b.curveTo(h,d,g,y,z,q);break;case 28:Ke=Ze[nn],mn=Ze[nn+1],_.push((Ke<<24|mn<<16)>>16),nn+=2;break;case 29:if(As=_.pop()+n.gsubrsBias,li=n.gsubrs[As],li){if(Vt>=Ch){console.warn("CFF charstring subroutine call depth exceeded, skipping callgsubr");break}Vt++,tt(li),Vt--}break;case 30:for(;_.length>0&&(h=z,d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),z=g+_.shift(),q=y+(_.length===1?_.shift():0),b.curveTo(h,d,g,y,z,q),_.length!==0);)h=z+_.shift(),d=q,g=h+_.shift(),y=d+_.shift(),q=y+_.shift(),z=g+(_.length===1?_.shift():0),b.curveTo(h,d,g,y,z,q);break;case 31:for(;_.length>0&&(h=z+_.shift(),d=q,g=h+_.shift(),y=d+_.shift(),q=y+_.shift(),z=g+(_.length===1?_.shift():0),b.curveTo(h,d,g,y,z,q),_.length!==0);)h=z,d=q+_.shift(),g=h+_.shift(),y=d+_.shift(),z=g+_.shift(),q=y+(_.length===1?_.shift():0),b.curveTo(h,d,g,y,z,q);break;default:Kn<32?console.log("Glyph "+i.index+": unknown operator "+Kn):Kn<247?_.push(Kn-139):Kn<251?(Ke=Ze[nn],nn+=1,_.push((Kn-247)*256+Ke+108)):Kn<255?(Ke=Ze[nn],nn+=1,_.push(-(Kn-251)*256-Ke-108)):(Ke=Ze[nn],mn=Ze[nn+1],rs=Ze[nn+2],ho=Ze[nn+3],nn+=4,_.push((Ke<<24|mn<<16|rs<<8|ho)/65536))}}}return tt(r),n.variation&&c&&(b.commands=b.commands.map(Ze=>{let Ke=Object.keys(Ze);for(let mn=0;mn<Ke.length;mn++){let rs=Ke[mn];rs!=="type"&&(Ze[rs]=Math.round(Ze[rs]))}return Ze})),D&&(i.advanceWidth=Mt),b}function Uh(n,i,r,o,c){let h=[],d,g=new fe.Parser(n,i),y=g.parseCard8();if(y===0)for(let b=0;b<r;b++){if(d=g.parseCard8(),d>=o)throw new Error("CFF table CID Font FDSelect has bad FD index value "+d+" (FD count "+o+")");h.push(d)}else if(y===3||c>1&&y===4){let b=y===4?g.parseULong():g.parseCard16(),_=y===4?g.parseULong():g.parseCard16();if(_!==0)throw new Error(`CFF Table CID Font FDSelect format ${y} range has bad initial GID ${_}`);let P;for(let D=0;D<b;D++){if(d=y===4?g.parseUShort():g.parseCard8(),P=y===4?g.parseULong():g.parseCard16(),d>=o)throw new Error("CFF table CID Font FDSelect has bad FD index value "+d+" (FD count "+o+")");if(P>r)throw new Error(`CFF Table CID Font FDSelect format ${c} range has bad GID ${P}`);for(;_<P;_++)h.push(d);_=P}if(P!==r)throw new Error("CFF Table CID Font FDSelect format 3 range has bad final (Sentinal) GID "+P)}else throw new Error("CFF Table CID Font FDSelect table has unsupported format "+y);return h}function Em(n,i,r,o){let c,h=xm(n,i);h.formatMajor===2?c=r.tables.cff2={}:c=r.tables.cff={};let d=h.formatMajor>1?null:_i(n,h.endOffset,fe.bytesToString),g=h.formatMajor>1?null:_i(n,d.endOffset),y=h.formatMajor>1?null:_i(n,g.endOffset,fe.bytesToString),b=_i(n,h.formatMajor>1?i+h.size+h.topDictLength:y.endOffset,void 0,h.formatMajor);r.gsubrs=b.objects,r.gsubrsBias=to(r.gsubrs);let _;if(h.formatMajor>1){let D=i+h.size,$=fe.getBytes(n,D,D+h.topDictLength);_=Lc(n,0,[$],void 0,h.formatMajor)[0]}else{let D=Lc(n,i,g.objects,y.objects,h.formatMajor);if(D.length!==1)throw new Error("CFF table has too many fonts in 'FontSet' - count of fonts NameIndex.length = "+D.length);_=D[0]}if(c.topDict=_,_._privateDict&&(r.defaultWidthX=_._privateDict.defaultWidthX,r.nominalWidthX=_._privateDict.nominalWidthX),h.formatMajor<2&&_.ros[0]!==void 0&&_.ros[1]!==void 0&&(r.isCIDFont=!0),h.formatMajor>1){let D=_.fdArray,$=_.fdSelect;if(!D)throw new Error("This is a CFF2 font, but FDArray information is missing");let z=_i(n,i+D,null,h.formatMajor),q=Sm(n,i,z.objects);_._fdArray=q,$&&(_._fdSelect=Uh(n,i+$,r.numGlyphs,q.length,h.formatMajor))}else if(r.isCIDFont){let D=_.fdArray,$=_.fdSelect;if(D===0||$===0)throw new Error("Font is marked as a CID font, but FDArray and/or FDSelect information is missing");D+=i;let z=_i(n,D),q=Lc(n,i,z.objects,y.objects,h.formatMajor);_._fdArray=q,$+=i,_._fdSelect=Uh(n,$,r.numGlyphs,q.length,h.formatMajor)}if(h.formatMajor<2){let D=i+_.private[1],$=Ic(n,D,_.private[0],y.objects,h.formatMajor);if(r.defaultWidthX=$.defaultWidthX,r.nominalWidthX=$.nominalWidthX,$.subrs!==0){let z=D+$.subrs,q=_i(n,z);r.subrs=q.objects,r.subrsBias=to(r.subrs)}else r.subrs=[],r.subrsBias=0}let P;if(o.lowMemory?(P=fm(n,i+_.charStrings,h.formatMajor),r.nGlyphs=P.offsets.length-(h.formatMajor>1?1:0)):(P=_i(n,i+_.charStrings,null,h.formatMajor),r.nGlyphs=P.objects.length),h.formatMajor>1&&r.tables.maxp&&r.nGlyphs!==r.tables.maxp.numGlyphs&&console.error(`Glyph count in the CFF2 table (${r.nGlyphs}) must correspond to the glyph count in the maxp table (${r.tables.maxp.numGlyphs})`),h.formatMajor<2){let D=[],$=[];_.charset===0?D=Ue:_.charset===1?D=Ve:_.charset===2?D=st:D=bm(n,i+_.charset,r.nGlyphs,y.objects,r.isCIDFont),_.encoding===0?$=lt:_.encoding===1?$=Ct:$=Mm(n,i+_.encoding),r.cffEncoding=new Ft($,D),r.encoding=r.encoding||r.cffEncoding}if(r.glyphs=new vi.GlyphSet(r),o.lowMemory)r._push=function(D){let $=dm(D,P.offsets,n,i+_.charStrings,void 0,h.formatMajor);r.glyphs.push(D,vi.cffGlyphLoader(r,D,Pc,$,h.formatMajor))};else for(let D=0;D<r.nGlyphs;D+=1){let $=P.objects[D];r.glyphs.push(D,vi.cffGlyphLoader(r,D,Pc,$,h.formatMajor))}if(_.vstore){let D=new fe.Parser(n,i+_.vstore);_._vstore=D.parseVariationStore()}}function Oh(n,i){let r,o=qe.indexOf(n);return o>=0&&(r=o),o=i.indexOf(n),o>=0?r=o+qe.length:(r=qe.length+i.length,i.push(n)),r}function Am(){return new X.Record("Header",[{name:"major",type:"Card8",value:1},{name:"minor",type:"Card8",value:0},{name:"hdrSize",type:"Card8",value:4},{name:"major",type:"Card8",value:1}])}function wm(n){let i=new X.Record("Name INDEX",[{name:"names",type:"INDEX",value:[]}]);i.names=[];for(let r=0;r<n.length;r+=1)i.names.push({name:"name_"+r,type:"NAME",value:n[r]});return i}function Nh(n,i,r){let o={};for(let c=0;c<n.length;c+=1){let h=n[c],d=i[h.name];d!==void 0&&!wh(d,h.value)&&(h.type==="SID"&&(d=Oh(d,r)),o[h.op]={name:h.name,type:h.type,value:d})}return o}function Fh(n,i,r){let o=new X.Record("Top DICT",[{name:"dict",type:"DICT",value:{}}]);return o.dict=Nh(r>1?Ih:Rh,n,i),o}function kh(n){let i=new X.Record("Top DICT INDEX",[{name:"topDicts",type:"INDEX",value:[]}]);return i.topDicts=[{name:"topDict_0",type:"TABLE",value:n}],i}function Cm(n){let i=new X.Record("String INDEX",[{name:"strings",type:"INDEX",value:[]}]);i.strings=[];for(let r=0;r<n.length;r+=1)i.strings.push({name:"string_"+r,type:"STRING",value:n[r]});return i}function Rm(){return new X.Record("Global Subr INDEX",[{name:"subrs",type:"INDEX",value:[]}])}function Im(n,i){let r=new X.Record("Charsets",[{name:"format",type:"Card8",value:0}]);for(let o=0;o<n.length;o+=1){let c=n[o],h=Oh(c,i);r.fields.push({name:"glyph_"+o,type:"SID",value:h})}return r}function Lm(n,i){let r=[],o=n.path;i<2&&r.push({name:"width",type:"NUMBER",value:n.advanceWidth});let c=0,h=0;for(let d=0;d<o.commands.length;d+=1){let g,y,b=o.commands[d];if(b.type==="Q"){let _=.3333333333333333,P=2/3;b={type:"C",x:b.x,y:b.y,x1:Math.round(_*c+P*b.x1),y1:Math.round(_*h+P*b.y1),x2:Math.round(_*b.x+P*b.x1),y2:Math.round(_*b.y+P*b.y1)}}if(b.type==="M")g=Math.round(b.x-c),y=Math.round(b.y-h),r.push({name:"dx",type:"NUMBER",value:g}),r.push({name:"dy",type:"NUMBER",value:y}),r.push({name:"rmoveto",type:"OP",value:21}),c=Math.round(b.x),h=Math.round(b.y);else if(b.type==="L")g=Math.round(b.x-c),y=Math.round(b.y-h),r.push({name:"dx",type:"NUMBER",value:g}),r.push({name:"dy",type:"NUMBER",value:y}),r.push({name:"rlineto",type:"OP",value:5}),c=Math.round(b.x),h=Math.round(b.y);else if(b.type==="C"){let _=Math.round(b.x1-c),P=Math.round(b.y1-h),D=Math.round(b.x2-b.x1),$=Math.round(b.y2-b.y1);g=Math.round(b.x-b.x2),y=Math.round(b.y-b.y2),r.push({name:"dx1",type:"NUMBER",value:_}),r.push({name:"dy1",type:"NUMBER",value:P}),r.push({name:"dx2",type:"NUMBER",value:D}),r.push({name:"dy2",type:"NUMBER",value:$}),r.push({name:"dx",type:"NUMBER",value:g}),r.push({name:"dy",type:"NUMBER",value:y}),r.push({name:"rrcurveto",type:"OP",value:8}),c=Math.round(b.x),h=Math.round(b.y)}}return i<2&&r.push({name:"endchar",type:"OP",value:14}),r}function Pm(n,i){let r=new X.Record("CharStrings INDEX",[{name:"charStrings",type:"INDEX",value:[]}]);for(let o=0;o<n.length;o+=1){let c=n.get(o),h=Lm(c,i);r.charStrings.push({name:c.name,type:"CHARSTRING",value:h})}return r}function Dm(n,i,r){let o=new X.Record("Private DICT",[{name:"dict",type:"DICT",value:{}}]);return o.dict=Nh(r>1?Ph:Lh,n,i),o}function Um(n,i){let o=new X.Table("CFF ",[{name:"header",type:"RECORD"},{name:"nameIndex",type:"RECORD"},{name:"topDictIndex",type:"RECORD"},{name:"stringIndex",type:"RECORD"},{name:"globalSubrIndex",type:"RECORD"},{name:"charsets",type:"RECORD"},{name:"charStringsIndex",type:"RECORD"},{name:"privateDict",type:"RECORD"}]),c=1/i.unitsPerEm,h={version:i.version,fullName:i.fullName,familyName:i.familyName,weight:i.weightName,fontBBox:i.fontBBox||[0,0,0,0],fontMatrix:[c,0,0,c,0,0],charset:999,encoding:0,charStrings:999,private:[0,999]},d=i&&i.topDict||{};d.paintType&&(h.paintType=d.paintType,h.strokeWidth=d.strokeWidth||0);let g={},y=[],b;for(let $=1;$<n.length;$+=1)b=n.get($),y.push(b.name);let _=[];o.header=Am(),o.nameIndex=wm([i.postScriptName]);let P=Fh(h,_);o.topDictIndex=kh(P),o.globalSubrIndex=Rm(),o.charsets=Im(y,_),o.charStringsIndex=Pm(n,1),o.privateDict=Dm(g,_),o.stringIndex=Cm(_);let D=o.header.sizeOf()+o.nameIndex.sizeOf()+o.topDictIndex.sizeOf()+o.stringIndex.sizeOf()+o.globalSubrIndex.sizeOf();return h.charset=D,h.encoding=0,h.charStrings=h.charset+o.charsets.sizeOf(),h.private[1]=h.charStrings+o.charStringsIndex.sizeOf(),P=Fh(h,_),o.topDictIndex=kh(P),o}var Dc={parse:Em,make:Um};function Om(n,i){let r={},o=new fe.Parser(n,i);return r.version=o.parseVersion(),r.fontRevision=Math.round(o.parseFixed()*1e3)/1e3,r.checkSumAdjustment=o.parseULong(),r.magicNumber=o.parseULong(),ye.argument(r.magicNumber===1594834165,"Font header has wrong magic number."),r.flags=o.parseUShort(),r.unitsPerEm=o.parseUShort(),r.created=o.parseLongDateTime(),r.modified=o.parseLongDateTime(),r.xMin=o.parseShort(),r.yMin=o.parseShort(),r.xMax=o.parseShort(),r.yMax=o.parseShort(),r.macStyle=o.parseUShort(),r.lowestRecPPEM=o.parseUShort(),r.fontDirectionHint=o.parseShort(),r.indexToLocFormat=o.parseShort(),r.glyphDataFormat=o.parseShort(),r}function Nm(n){let i=Math.round(new Date().getTime()/1e3)+2082844800,r=i,o=n.macStyle||0;return n.createdTimestamp&&(r=n.createdTimestamp+2082844800),new X.Table("head",[{name:"version",type:"FIXED",value:65536},{name:"fontRevision",type:"FIXED",value:65536},{name:"checkSumAdjustment",type:"ULONG",value:0},{name:"magicNumber",type:"ULONG",value:1594834165},{name:"flags",type:"USHORT",value:0},{name:"unitsPerEm",type:"USHORT",value:1e3},{name:"created",type:"LONGDATETIME",value:r},{name:"modified",type:"LONGDATETIME",value:i},{name:"xMin",type:"SHORT",value:0},{name:"yMin",type:"SHORT",value:0},{name:"xMax",type:"SHORT",value:0},{name:"yMax",type:"SHORT",value:0},{name:"macStyle",type:"USHORT",value:o},{name:"lowestRecPPEM",type:"USHORT",value:0},{name:"fontDirectionHint",type:"SHORT",value:2},{name:"indexToLocFormat",type:"SHORT",value:0},{name:"glyphDataFormat",type:"SHORT",value:0}],n)}var Bh={parse:Om,make:Nm};function Fm(n,i){let r={},o=new fe.Parser(n,i);return r.version=o.parseVersion(),r.ascender=o.parseShort(),r.descender=o.parseShort(),r.lineGap=o.parseShort(),r.advanceWidthMax=o.parseUShort(),r.minLeftSideBearing=o.parseShort(),r.minRightSideBearing=o.parseShort(),r.xMaxExtent=o.parseShort(),r.caretSlopeRise=o.parseShort(),r.caretSlopeRun=o.parseShort(),r.caretOffset=o.parseShort(),o.relativeOffset+=8,r.metricDataFormat=o.parseShort(),r.numberOfHMetrics=o.parseUShort(),r}function km(n){return new X.Table("hhea",[{name:"version",type:"FIXED",value:65536},{name:"ascender",type:"FWORD",value:0},{name:"descender",type:"FWORD",value:0},{name:"lineGap",type:"FWORD",value:0},{name:"advanceWidthMax",type:"UFWORD",value:0},{name:"minLeftSideBearing",type:"FWORD",value:0},{name:"minRightSideBearing",type:"FWORD",value:0},{name:"xMaxExtent",type:"FWORD",value:0},{name:"caretSlopeRise",type:"SHORT",value:1},{name:"caretSlopeRun",type:"SHORT",value:0},{name:"caretOffset",type:"SHORT",value:0},{name:"reserved1",type:"SHORT",value:0},{name:"reserved2",type:"SHORT",value:0},{name:"reserved3",type:"SHORT",value:0},{name:"reserved4",type:"SHORT",value:0},{name:"metricDataFormat",type:"SHORT",value:0},{name:"numberOfHMetrics",type:"USHORT",value:0}],n)}var zh={parse:Fm,make:km};function Bm(n,i,r,o,c){let h,d,g=new fe.Parser(n,i);for(let y=0;y<o;y+=1){y<r&&(h=g.parseUShort(),d=g.parseShort());let b=c.get(y);b.advanceWidth=h,b.leftSideBearing=d}}function zm(n,i,r,o,c){n._hmtxTableData={};let h,d,g=new fe.Parser(i,r);for(let y=0;y<c;y+=1)y<o&&(h=g.parseUShort(),d=g.parseShort()),n._hmtxTableData[y]={advanceWidth:h,leftSideBearing:d}}function Gm(n,i,r,o,c,h,d){d.lowMemory?zm(n,i,r,o,c):Bm(i,r,o,c,h)}function Vm(n){let i=new X.Table("hmtx",[]);for(let r=0;r<n.length;r+=1){let o=n.get(r),c=o.advanceWidth||0,h=o.leftSideBearing||0;i.fields.push({name:"advanceWidth_"+r,type:"USHORT",value:c}),i.fields.push({name:"leftSideBearing_"+r,type:"SHORT",value:h})}return i}var Gh={parse:Gm,make:Vm};function Hm(n){let i=new X.Table("ltag",[{name:"version",type:"ULONG",value:1},{name:"flags",type:"ULONG",value:0},{name:"numTags",type:"ULONG",value:n.length}]),r="",o=12+n.length*4;for(let c=0;c<n.length;++c){let h=r.indexOf(n[c]);h<0&&(h=r.length,r+=n[c]),i.fields.push({name:"offset "+c,type:"USHORT",value:o+h}),i.fields.push({name:"length "+c,type:"USHORT",value:n[c].length})}return i.fields.push({name:"stringPool",type:"CHARARRAY",value:r}),i}function Wm(n,i){let r=new fe.Parser(n,i),o=r.parseULong();ye.argument(o===1,"Unsupported ltag table version."),r.skip("uLong",1);let c=r.parseULong(),h=[];for(let d=0;d<c;d++){let g="",y=i+r.parseUShort(),b=r.parseUShort();for(let _=y;_<y+b;++_)g+=String.fromCharCode(n.getInt8(_));h.push(g)}return h}var Vh={make:Hm,parse:Wm};function Xm(n,i){let r={},o=new fe.Parser(n,i);return r.version=o.parseVersion(),r.numGlyphs=o.parseUShort(),r.version===1&&(r.maxPoints=o.parseUShort(),r.maxContours=o.parseUShort(),r.maxCompositePoints=o.parseUShort(),r.maxCompositeContours=o.parseUShort(),r.maxZones=o.parseUShort(),r.maxTwilightPoints=o.parseUShort(),r.maxStorage=o.parseUShort(),r.maxFunctionDefs=o.parseUShort(),r.maxInstructionDefs=o.parseUShort(),r.maxStackElements=o.parseUShort(),r.maxSizeOfInstructions=o.parseUShort(),r.maxComponentElements=o.parseUShort(),r.maxComponentDepth=o.parseUShort()),r}function qm(n){return new X.Table("maxp",[{name:"version",type:"FIXED",value:20480},{name:"numGlyphs",type:"USHORT",value:n}])}var Hh={parse:Xm,make:qm},Uc=[{begin:0,end:127},{begin:128,end:255},{begin:256,end:383},{begin:384,end:591},{begin:592,end:687},{begin:688,end:767},{begin:768,end:879},{begin:880,end:1023},{begin:11392,end:11519},{begin:1024,end:1279},{begin:1328,end:1423},{begin:1424,end:1535},{begin:42240,end:42559},{begin:1536,end:1791},{begin:1984,end:2047},{begin:2304,end:2431},{begin:2432,end:2559},{begin:2560,end:2687},{begin:2688,end:2815},{begin:2816,end:2943},{begin:2944,end:3071},{begin:3072,end:3199},{begin:3200,end:3327},{begin:3328,end:3455},{begin:3584,end:3711},{begin:3712,end:3839},{begin:4256,end:4351},{begin:6912,end:7039},{begin:4352,end:4607},{begin:7680,end:7935},{begin:7936,end:8191},{begin:8192,end:8303},{begin:8304,end:8351},{begin:8352,end:8399},{begin:8400,end:8447},{begin:8448,end:8527},{begin:8528,end:8591},{begin:8592,end:8703},{begin:8704,end:8959},{begin:8960,end:9215},{begin:9216,end:9279},{begin:9280,end:9311},{begin:9312,end:9471},{begin:9472,end:9599},{begin:9600,end:9631},{begin:9632,end:9727},{begin:9728,end:9983},{begin:9984,end:10175},{begin:12288,end:12351},{begin:12352,end:12447},{begin:12448,end:12543},{begin:12544,end:12591},{begin:12592,end:12687},{begin:43072,end:43135},{begin:12800,end:13055},{begin:13056,end:13311},{begin:44032,end:55215},{begin:55296,end:57343},{begin:67840,end:67871},{begin:19968,end:40959},{begin:57344,end:63743},{begin:12736,end:12783},{begin:64256,end:64335},{begin:64336,end:65023},{begin:65056,end:65071},{begin:65040,end:65055},{begin:65104,end:65135},{begin:65136,end:65279},{begin:65280,end:65519},{begin:65520,end:65535},{begin:3840,end:4095},{begin:1792,end:1871},{begin:1920,end:1983},{begin:3456,end:3583},{begin:4096,end:4255},{begin:4608,end:4991},{begin:5024,end:5119},{begin:5120,end:5759},{begin:5760,end:5791},{begin:5792,end:5887},{begin:6016,end:6143},{begin:6144,end:6319},{begin:10240,end:10495},{begin:40960,end:42127},{begin:5888,end:5919},{begin:66304,end:66351},{begin:66352,end:66383},{begin:66560,end:66639},{begin:118784,end:119039},{begin:119808,end:120831},{begin:1044480,end:1048573},{begin:65024,end:65039},{begin:917504,end:917631},{begin:6400,end:6479},{begin:6480,end:6527},{begin:6528,end:6623},{begin:6656,end:6687},{begin:11264,end:11359},{begin:11568,end:11647},{begin:19904,end:19967},{begin:43008,end:43055},{begin:65536,end:65663},{begin:65856,end:65935},{begin:66432,end:66463},{begin:66464,end:66527},{begin:66640,end:66687},{begin:66688,end:66735},{begin:67584,end:67647},{begin:68096,end:68191},{begin:119552,end:119647},{begin:73728,end:74751},{begin:119648,end:119679},{begin:7040,end:7103},{begin:7168,end:7247},{begin:7248,end:7295},{begin:43136,end:43231},{begin:43264,end:43311},{begin:43312,end:43359},{begin:43520,end:43615},{begin:65936,end:65999},{begin:66e3,end:66047},{begin:66208,end:66271},{begin:127024,end:127135}];function Ym(n){for(let i=0;i<Uc.length;i+=1){let r=Uc[i];if(n>=r.begin&&n<r.end)return i}return-1}function Zm(n,i){let r={},o=new fe.Parser(n,i);r.version=o.parseUShort(),r.xAvgCharWidth=o.parseShort(),r.usWeightClass=o.parseUShort(),r.usWidthClass=o.parseUShort(),r.fsType=o.parseUShort(),r.ySubscriptXSize=o.parseShort(),r.ySubscriptYSize=o.parseShort(),r.ySubscriptXOffset=o.parseShort(),r.ySubscriptYOffset=o.parseShort(),r.ySuperscriptXSize=o.parseShort(),r.ySuperscriptYSize=o.parseShort(),r.ySuperscriptXOffset=o.parseShort(),r.ySuperscriptYOffset=o.parseShort(),r.yStrikeoutSize=o.parseShort(),r.yStrikeoutPosition=o.parseShort(),r.sFamilyClass=o.parseShort(),r.panose=[];for(let c=0;c<10;c++)r.panose[c]=o.parseByte();return r.ulUnicodeRange1=o.parseULong(),r.ulUnicodeRange2=o.parseULong(),r.ulUnicodeRange3=o.parseULong(),r.ulUnicodeRange4=o.parseULong(),r.achVendID=String.fromCharCode(o.parseByte(),o.parseByte(),o.parseByte(),o.parseByte()),r.fsSelection=o.parseUShort(),r.usFirstCharIndex=o.parseUShort(),r.usLastCharIndex=o.parseUShort(),r.sTypoAscender=o.parseShort(),r.sTypoDescender=o.parseShort(),r.sTypoLineGap=o.parseShort(),r.usWinAscent=o.parseUShort(),r.usWinDescent=o.parseUShort(),r.version>=1&&(r.ulCodePageRange1=o.parseULong(),r.ulCodePageRange2=o.parseULong()),r.version>=2&&(r.sxHeight=o.parseShort(),r.sCapHeight=o.parseShort(),r.usDefaultChar=o.parseUShort(),r.usBreakChar=o.parseUShort(),r.usMaxContent=o.parseUShort()),r}function $m(n){return new X.Table("OS/2",[{name:"version",type:"USHORT",value:3},{name:"xAvgCharWidth",type:"SHORT",value:0},{name:"usWeightClass",type:"USHORT",value:0},{name:"usWidthClass",type:"USHORT",value:0},{name:"fsType",type:"USHORT",value:0},{name:"ySubscriptXSize",type:"SHORT",value:650},{name:"ySubscriptYSize",type:"SHORT",value:699},{name:"ySubscriptXOffset",type:"SHORT",value:0},{name:"ySubscriptYOffset",type:"SHORT",value:140},{name:"ySuperscriptXSize",type:"SHORT",value:650},{name:"ySuperscriptYSize",type:"SHORT",value:699},{name:"ySuperscriptXOffset",type:"SHORT",value:0},{name:"ySuperscriptYOffset",type:"SHORT",value:479},{name:"yStrikeoutSize",type:"SHORT",value:49},{name:"yStrikeoutPosition",type:"SHORT",value:258},{name:"sFamilyClass",type:"SHORT",value:0},{name:"bFamilyType",type:"BYTE",value:0},{name:"bSerifStyle",type:"BYTE",value:0},{name:"bWeight",type:"BYTE",value:0},{name:"bProportion",type:"BYTE",value:0},{name:"bContrast",type:"BYTE",value:0},{name:"bStrokeVariation",type:"BYTE",value:0},{name:"bArmStyle",type:"BYTE",value:0},{name:"bLetterform",type:"BYTE",value:0},{name:"bMidline",type:"BYTE",value:0},{name:"bXHeight",type:"BYTE",value:0},{name:"ulUnicodeRange1",type:"ULONG",value:0},{name:"ulUnicodeRange2",type:"ULONG",value:0},{name:"ulUnicodeRange3",type:"ULONG",value:0},{name:"ulUnicodeRange4",type:"ULONG",value:0},{name:"achVendID",type:"CHARARRAY",value:"XXXX"},{name:"fsSelection",type:"USHORT",value:0},{name:"usFirstCharIndex",type:"USHORT",value:0},{name:"usLastCharIndex",type:"USHORT",value:0},{name:"sTypoAscender",type:"SHORT",value:0},{name:"sTypoDescender",type:"SHORT",value:0},{name:"sTypoLineGap",type:"SHORT",value:0},{name:"usWinAscent",type:"USHORT",value:0},{name:"usWinDescent",type:"USHORT",value:0},{name:"ulCodePageRange1",type:"ULONG",value:0},{name:"ulCodePageRange2",type:"ULONG",value:0},{name:"sxHeight",type:"SHORT",value:0},{name:"sCapHeight",type:"SHORT",value:0},{name:"usDefaultChar",type:"USHORT",value:0},{name:"usBreakChar",type:"USHORT",value:0},{name:"usMaxContext",type:"USHORT",value:0}],n)}var Oc={parse:Zm,make:$m,unicodeRanges:Uc,getUnicodeRange:Ym};function Jm(n,i){let r={},o=new fe.Parser(n,i);switch(r.version=o.parseVersion(),r.italicAngle=o.parseFixed(),r.underlinePosition=o.parseShort(),r.underlineThickness=o.parseShort(),r.isFixedPitch=o.parseULong(),r.minMemType42=o.parseULong(),r.maxMemType42=o.parseULong(),r.minMemType1=o.parseULong(),r.maxMemType1=o.parseULong(),r.version){case 1:r.names=Ye.slice();break;case 2:r.numberOfGlyphs=o.parseUShort(),r.glyphNameIndex=new Array(r.numberOfGlyphs);for(let c=0;c<r.numberOfGlyphs;c++)r.glyphNameIndex[c]=o.parseUShort();r.names=[];for(let c=0;c<r.numberOfGlyphs;c++)if(r.glyphNameIndex[c]>=Ye.length){let h=o.parseChar();r.names.push(o.parseString(h))}break;case 2.5:r.numberOfGlyphs=o.parseUShort(),r.offset=new Array(r.numberOfGlyphs);for(let c=0;c<r.numberOfGlyphs;c++)r.offset[c]=o.parseChar();break}return r}function Km(n){let{italicAngle:i=Math.round((n.italicAngle||0)*65536),underlinePosition:r=0,underlineThickness:o=0,isFixedPitch:c=0,minMemType42:h=0,maxMemType42:d=0,minMemType1:g=0,maxMemType1:y=0}=n.tables.post||{};return new X.Table("post",[{name:"version",type:"FIXED",value:196608},{name:"italicAngle",type:"FIXED",value:i},{name:"underlinePosition",type:"FWORD",value:r},{name:"underlineThickness",type:"FWORD",value:o},{name:"isFixedPitch",type:"ULONG",value:c},{name:"minMemType42",type:"ULONG",value:h},{name:"maxMemType42",type:"ULONG",value:d},{name:"minMemType1",type:"ULONG",value:g},{name:"maxMemType1",type:"ULONG",value:y}])}var Wh={parse:Jm,make:Km},ri=new Array(9);ri[1]=function(){let i=this.offset+this.relativeOffset,r=this.parseUShort();if(r===1)return{substFormat:1,coverage:this.parsePointer(F.coverage),deltaGlyphId:this.parseShort()};if(r===2)return{substFormat:2,coverage:this.parsePointer(F.coverage),substitute:this.parseOffset16List()};ye.assert(!1,"0x"+i.toString(16)+": lookup type 1 format must be 1 or 2.")},ri[2]=function(){let i=this.parseUShort();return ye.argument(i===1,"GSUB Multiple Substitution Subtable identifier-format must be 1"),{substFormat:i,coverage:this.parsePointer(F.coverage),sequences:this.parseListOfLists()}},ri[3]=function(){let i=this.parseUShort();return ye.argument(i===1,"GSUB Alternate Substitution Subtable identifier-format must be 1"),{substFormat:i,coverage:this.parsePointer(F.coverage),alternateSets:this.parseListOfLists()}},ri[4]=function(){let i=this.parseUShort();return ye.argument(i===1,"GSUB ligature table identifier-format must be 1"),{substFormat:i,coverage:this.parsePointer(F.coverage),ligatureSets:this.parseListOfLists(function(){return{ligGlyph:this.parseUShort(),components:this.parseUShortList(this.parseUShort()-1)}})}};var Ys={sequenceIndex:F.uShort,lookupListIndex:F.uShort};ri[5]=function(){let i=this.offset+this.relativeOffset,r=this.parseUShort();if(r===1)return{substFormat:r,coverage:this.parsePointer(F.coverage),ruleSets:this.parseListOfLists(function(){let o=this.parseUShort(),c=this.parseUShort();return{input:this.parseUShortList(o-1),lookupRecords:this.parseRecordList(c,Ys)}})};if(r===2)return{substFormat:r,coverage:this.parsePointer(F.coverage),classDef:this.parsePointer(F.classDef),classSets:this.parseListOfLists(function(){let o=this.parseUShort(),c=this.parseUShort();return{classes:this.parseUShortList(o-1),lookupRecords:this.parseRecordList(c,Ys)}})};if(r===3){let o=this.parseUShort(),c=this.parseUShort();return{substFormat:r,coverages:this.parseList(o,F.pointer(F.coverage)),lookupRecords:this.parseRecordList(c,Ys)}}ye.assert(!1,"0x"+i.toString(16)+": lookup type 5 format must be 1, 2 or 3.")},ri[6]=function(){let i=this.offset+this.relativeOffset,r=this.parseUShort();if(r===1)return{substFormat:1,coverage:this.parsePointer(F.coverage),chainRuleSets:this.parseListOfLists(function(){return{backtrack:this.parseUShortList(),input:this.parseUShortList(this.parseShort()-1),lookahead:this.parseUShortList(),lookupRecords:this.parseRecordList(Ys)}})};if(r===2)return{substFormat:2,coverage:this.parsePointer(F.coverage),backtrackClassDef:this.parsePointer(F.classDef),inputClassDef:this.parsePointer(F.classDef),lookaheadClassDef:this.parsePointer(F.classDef),chainClassSet:this.parseListOfLists(function(){return{backtrack:this.parseUShortList(),input:this.parseUShortList(this.parseShort()-1),lookahead:this.parseUShortList(),lookupRecords:this.parseRecordList(Ys)}})};if(r===3)return{substFormat:3,backtrackCoverage:this.parseList(F.pointer(F.coverage)),inputCoverage:this.parseList(F.pointer(F.coverage)),lookaheadCoverage:this.parseList(F.pointer(F.coverage)),lookupRecords:this.parseRecordList(Ys)};ye.assert(!1,"0x"+i.toString(16)+": lookup type 6 format must be 1, 2 or 3.")},ri[7]=function(){let i=this.parseUShort();ye.argument(i===1,"GSUB Extension Substitution subtable identifier-format must be 1");let r=this.parseUShort();ye.argument(r>=1&&r<=8&&r!==7,"GSUB Extension Substitution subtable extension lookup type "+r+" is not allowed");let o=new F(this.data,this.offset+this.parseULong());return{substFormat:1,lookupType:r,extension:ri[r].call(o)}},ri[8]=function(){let i=this.parseUShort();return ye.argument(i===1,"GSUB Reverse Chaining Contextual Single Substitution Subtable identifier-format must be 1"),{substFormat:i,coverage:this.parsePointer(F.coverage),backtrackCoverage:this.parseList(F.pointer(F.coverage)),lookaheadCoverage:this.parseList(F.pointer(F.coverage)),substitutes:this.parseUShortList()}};function jm(n,i){i=i||0;let r=new F(n,i),o=r.parseVersion(1);return ye.argument(o===1||o===1.1,"Unsupported GSUB table version."),o===1?{version:o,scripts:r.parseScriptList(),features:r.parseFeatureList(),lookups:r.parseLookupList(ri)}:{version:o,scripts:r.parseScriptList(),features:r.parseFeatureList(),lookups:r.parseLookupList(ri),variations:r.parseFeatureVariationsList()}}var Ms=new Array(9);Ms[1]=function(i){if(i.substFormat===1)return new X.Table("substitutionTable",[{name:"substFormat",type:"USHORT",value:1},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)},{name:"deltaGlyphID",type:"SHORT",value:i.deltaGlyphId}]);if(i.substFormat===2)return new X.Table("substitutionTable",[{name:"substFormat",type:"USHORT",value:2},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)}].concat(X.ushortList("substitute",i.substitute)));ye.fail("Lookup type 1 substFormat must be 1 or 2.")},Ms[2]=function(i){return ye.assert(i.substFormat===1,"Lookup type 2 substFormat must be 1."),new X.Table("substitutionTable",[{name:"substFormat",type:"USHORT",value:1},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)}].concat(X.tableList("seqSet",i.sequences,function(r){return new X.Table("sequenceSetTable",X.ushortList("sequence",r))})))},Ms[3]=function(i){return ye.assert(i.substFormat===1,"Lookup type 3 substFormat must be 1."),new X.Table("substitutionTable",[{name:"substFormat",type:"USHORT",value:1},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)}].concat(X.tableList("altSet",i.alternateSets,function(r){return new X.Table("alternateSetTable",X.ushortList("alternate",r))})))},Ms[4]=function(i){return ye.assert(i.substFormat===1,"Lookup type 4 substFormat must be 1."),new X.Table("substitutionTable",[{name:"substFormat",type:"USHORT",value:1},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)}].concat(X.tableList("ligSet",i.ligatureSets,function(r){return new X.Table("ligatureSetTable",X.tableList("ligature",r,function(o){return new X.Table("ligatureTable",[{name:"ligGlyph",type:"USHORT",value:o.ligGlyph}].concat(X.ushortList("component",o.components,o.components.length+1)))}))})))},Ms[5]=function(i){if(i.substFormat===1)return new X.Table("contextualSubstitutionTable",[{name:"substFormat",type:"USHORT",value:i.substFormat},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)}].concat(X.tableList("sequenceRuleSet",i.ruleSets,function(r){return r?new X.Table("sequenceRuleSetTable",X.tableList("sequenceRule",r,function(o){let c=X.ushortList("seqLookup",[],o.lookupRecords.length).concat(X.ushortList("inputSequence",o.input,o.input.length+1));[c[0],c[1]]=[c[1],c[0]];for(let h=0;h<o.lookupRecords.length;h++){let d=o.lookupRecords[h];c=c.concat({name:"sequenceIndex"+h,type:"USHORT",value:d.sequenceIndex}).concat({name:"lookupListIndex"+h,type:"USHORT",value:d.lookupListIndex})}return new X.Table("sequenceRuleTable",c)})):new X.Table("NULL",null)})));if(i.substFormat===2)return new X.Table("contextualSubstitutionTable",[{name:"substFormat",type:"USHORT",value:i.substFormat},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)},{name:"classDef",type:"TABLE",value:new X.ClassDef(i.classDef)}].concat(X.tableList("classSeqRuleSet",i.classSets,function(r){return r?new X.Table("classSeqRuleSetTable",X.tableList("classSeqRule",r,function(o){let c=X.ushortList("classes",o.classes,o.classes.length+1).concat(X.ushortList("seqLookupCount",[],o.lookupRecords.length));for(let h=0;h<o.lookupRecords.length;h++){let d=o.lookupRecords[h];c=c.concat({name:"sequenceIndex"+h,type:"USHORT",value:d.sequenceIndex}).concat({name:"lookupListIndex"+h,type:"USHORT",value:d.lookupListIndex})}return new X.Table("classSeqRuleTable",c)})):new X.Table("NULL",null)})));if(i.substFormat===3){let r=[{name:"substFormat",type:"USHORT",value:i.substFormat}];r.push({name:"inputGlyphCount",type:"USHORT",value:i.coverages.length}),r.push({name:"substitutionCount",type:"USHORT",value:i.lookupRecords.length});for(let c=0;c<i.coverages.length;c++){let h=i.coverages[c];r.push({name:"inputCoverage"+c,type:"TABLE",value:new X.Coverage(h)})}for(let c=0;c<i.lookupRecords.length;c++){let h=i.lookupRecords[c];r=r.concat({name:"sequenceIndex"+c,type:"USHORT",value:h.sequenceIndex}).concat({name:"lookupListIndex"+c,type:"USHORT",value:h.lookupListIndex})}return new X.Table("contextualSubstitutionTable",r)}ye.assert(!1,"lookup type 5 format must be 1, 2 or 3.")},Ms[6]=function(i){if(i.substFormat===1)return new X.Table("chainContextTable",[{name:"substFormat",type:"USHORT",value:i.substFormat},{name:"coverage",type:"TABLE",value:new X.Coverage(i.coverage)}].concat(X.tableList("chainRuleSet",i.chainRuleSets,function(o){return new X.Table("chainRuleSetTable",X.tableList("chainRule",o,function(c){let h=X.ushortList("backtrackGlyph",c.backtrack,c.backtrack.length).concat(X.ushortList("inputGlyph",c.input,c.input.length+1)).concat(X.ushortList("lookaheadGlyph",c.lookahead,c.lookahead.length)).concat(X.ushortList("substitution",[],c.lookupRecords.length));for(let d=0;d<c.lookupRecords.length;d++){let g=c.lookupRecords[d];h=h.concat({name:"sequenceIndex"+d,type:"USHORT",value:g.sequenceIndex}).concat({name:"lookupListIndex"+d,type:"USHORT",value:g.lookupListIndex})}return new X.Table("chainRuleTable",h)}))})));if(i.substFormat===2)ye.assert(!1,"lookup type 6 format 2 is not yet supported.");else if(i.substFormat===3){let r=[{name:"substFormat",type:"USHORT",value:i.substFormat}];r.push({name:"backtrackGlyphCount",type:"USHORT",value:i.backtrackCoverage.length});for(let c=0;c<i.backtrackCoverage.length;c++){let h=i.backtrackCoverage[c];r.push({name:"backtrackCoverage"+c,type:"TABLE",value:new X.Coverage(h)})}r.push({name:"inputGlyphCount",type:"USHORT",value:i.inputCoverage.length});for(let c=0;c<i.inputCoverage.length;c++){let h=i.inputCoverage[c];r.push({name:"inputCoverage"+c,type:"TABLE",value:new X.Coverage(h)})}r.push({name:"lookaheadGlyphCount",type:"USHORT",value:i.lookaheadCoverage.length});for(let c=0;c<i.lookaheadCoverage.length;c++){let h=i.lookaheadCoverage[c];r.push({name:"lookaheadCoverage"+c,type:"TABLE",value:new X.Coverage(h)})}r.push({name:"substitutionCount",type:"USHORT",value:i.lookupRecords.length});for(let c=0;c<i.lookupRecords.length;c++){let h=i.lookupRecords[c];r=r.concat({name:"sequenceIndex"+c,type:"USHORT",value:h.sequenceIndex}).concat({name:"lookupListIndex"+c,type:"USHORT",value:h.lookupListIndex})}return new X.Table("chainContextTable",r)}ye.assert(!1,"lookup type 6 format must be 1, 2 or 3.")};function Qm(n){return new X.Table("GSUB",[{name:"version",type:"ULONG",value:65536},{name:"scripts",type:"TABLE",value:new X.ScriptList(n.scripts)},{name:"features",type:"TABLE",value:new X.FeatureList(n.features)},{name:"lookups",type:"TABLE",value:new X.LookupList(n.lookups,Ms)}])}var Xh={parse:jm,make:Qm};function eg(n,i){let r=new fe.Parser(n,i),o=r.parseULong();ye.argument(o===1,"Unsupported META table version."),r.parseULong(),r.parseULong();let c=r.parseULong(),h={};for(let d=0;d<c;d++){let g=r.parseTag(),y=r.parseULong(),b=r.parseULong();if(g==="appl"||g==="bild")continue;let _=ve.UTF8(n,i+y,b);h[g]=_}return h}function tg(n){let i=Object.keys(n).length,r="",o=16+i*12,c=new X.Table("meta",[{name:"version",type:"ULONG",value:1},{name:"flags",type:"ULONG",value:0},{name:"offset",type:"ULONG",value:o},{name:"numTags",type:"ULONG",value:i}]);for(let h in n){let d=r.length;r+=n[h],c.fields.push({name:"tag "+h,type:"TAG",value:h}),c.fields.push({name:"offset "+h,type:"ULONG",value:o+d}),c.fields.push({name:"length "+h,type:"ULONG",value:n[h].length})}return c.fields.push({name:"stringPool",type:"CHARARRAY",value:r}),c}var qh={parse:eg,make:tg};function ng(n,i){let r=new F(n,i),o=r.parseUShort();o!==0&&console.warn("Only COLRv0 is currently fully supported. A subset of color glyphs might be available in this font if provided in the v0 format.");let c=r.parseUShort(),h=r.parseOffset32(),d=r.parseOffset32(),g=r.parseUShort();r.relativeOffset=h;let y=r.parseRecordList(c,{glyphID:F.uShort,firstLayerIndex:F.uShort,numLayers:F.uShort});r.relativeOffset=d;let b=r.parseRecordList(g,{glyphID:F.uShort,paletteIndex:F.uShort});return{version:o,baseGlyphRecords:y,layerRecords:b}}function ig({version:n=0,baseGlyphRecords:i=[],layerRecords:r=[]}){ye.argument(n===0,"Only COLRv0 supported.");let o=14,c=o+i.length*6;return new X.Table("COLR",[{name:"version",type:"USHORT",value:n},{name:"numBaseGlyphRecords",type:"USHORT",value:i.length},{name:"baseGlyphRecordsOffset",type:"ULONG",value:o},{name:"layerRecordsOffset",type:"ULONG",value:c},{name:"numLayerRecords",type:"USHORT",value:r.length},...i.map((h,d)=>[{name:"glyphID_"+d,type:"USHORT",value:h.glyphID},{name:"firstLayerIndex_"+d,type:"USHORT",value:h.firstLayerIndex},{name:"numLayers_"+d,type:"USHORT",value:h.numLayers}]).flat(),...r.map((h,d)=>[{name:"LayerGlyphID_"+d,type:"USHORT",value:h.glyphID},{name:"paletteIndex_"+d,type:"USHORT",value:h.paletteIndex}]).flat()])}var Yh={parse:ng,make:ig};function sg(n,i){return[{name:"tag_"+n,type:"TAG",value:i.tag},{name:"minValue_"+n,type:"FIXED",value:i.minValue<<16},{name:"defaultValue_"+n,type:"FIXED",value:i.defaultValue<<16},{name:"maxValue_"+n,type:"FIXED",value:i.maxValue<<16},{name:"flags_"+n,type:"USHORT",value:0},{name:"nameID_"+n,type:"USHORT",value:i.axisNameID}]}function rg(n,i,r){let o={},c=new fe.Parser(n,i);o.tag=c.parseTag(),o.minValue=c.parseFixed(),o.defaultValue=c.parseFixed(),o.maxValue=c.parseFixed(),c.skip("uShort",1);let h=c.parseUShort();return o.axisNameID=h,o.name=Hs(r,h),o}function ag(n,i,r,o={}){let c=[{name:"nameID_"+n,type:"USHORT",value:i.subfamilyNameID},{name:"flags_"+n,type:"USHORT",value:0}];for(let h=0;h<r.length;++h){let d=r[h].tag;c.push({name:"axis_"+n+" "+d,type:"FIXED",value:i.coordinates[d]<<16})}return o&&o.postScriptNameID&&c.push({name:"postScriptNameID_",type:"USHORT",value:i.postScriptNameID!==void 0?i.postScriptNameID:65535}),c}function og(n,i,r,o,c){let h={},d=new fe.Parser(n,i),g=d.parseUShort();h.subfamilyNameID=g,h.name=Hs(o,g,[2,17]),d.skip("uShort",1),h.coordinates={};for(let b=0;b<r.length;++b)h.coordinates[r[b].tag]=d.parseFixed();if(d.relativeOffset===c)return h.postScriptNameID=void 0,h.postScriptName=void 0,h;let y=d.parseUShort();return h.postScriptNameID=y==65535?void 0:y,h.postScriptName=h.postScriptNameID!==void 0?Hs(o,y,[6]):"",h}function lg(n,i){let r=new X.Table("fvar",[{name:"version",type:"ULONG",value:65536},{name:"offsetToData",type:"USHORT",value:0},{name:"countSizePairs",type:"USHORT",value:2},{name:"axisCount",type:"USHORT",value:n.axes.length},{name:"axisSize",type:"USHORT",value:20},{name:"instanceCount",type:"USHORT",value:n.instances.length},{name:"instanceSize",type:"USHORT",value:4+n.axes.length*4}]);r.offsetToData=r.sizeOf();for(let c=0;c<n.axes.length;c++)r.fields=r.fields.concat(sg(c,n.axes[c],i));let o={};for(let c=0;c<n.instances.length;c++)if(n.instances[c].postScriptNameID!==void 0){r.instanceSize+=2,o.postScriptNameID=!0;break}for(let c=0;c<n.instances.length;c++)r.fields=r.fields.concat(ag(c,n.instances[c],n.axes,o));return r}function cg(n,i,r){let o=new fe.Parser(n,i),c=o.parseULong();ye.argument(c===65536,"Unsupported fvar table version.");let h=o.parseOffset16();o.skip("uShort",1);let d=o.parseUShort(),g=o.parseUShort(),y=o.parseUShort(),b=o.parseUShort(),_=[];for(let $=0;$<d;$++)_.push(rg(n,i+h+$*g,r));let P=[],D=i+h+d*g;for(let $=0;$<y;$++)P.push(og(n,D+$*b,_,r,b));return{axes:_,instances:P}}var Zh={make:lg,parse:cg},ug={tag:F.tag,nameID:F.uShort,ordering:F.uShort},kr=new Array(5);kr[1]=function(){return{axisIndex:this.parseUShort(),flags:this.parseUShort(),valueNameID:this.parseUShort(),value:this.parseFixed()}},kr[2]=function(){return{axisIndex:this.parseUShort(),flags:this.parseUShort(),valueNameID:this.parseUShort(),nominalValue:this.parseFixed(),rangeMinValue:this.parseFixed(),rangeMaxValue:this.parseFixed()}},kr[3]=function(){return{axisIndex:this.parseUShort(),flags:this.parseUShort(),valueNameID:this.parseUShort(),value:this.parseFixed(),linkedValue:this.parseFixed()}},kr[4]=function(){let i=this.parseUShort();return{flags:this.parseUShort(),valueNameID:this.parseUShort(),axisValues:this.parseList(i,function(){return{axisIndex:this.parseUShort(),value:this.parseFixed()}})}};function hg(){let n=this.parseUShort(),i=kr[n],r={format:n};return i===void 0?(console.warn(`Unknown axis value table format ${n}`),r):Object.assign(r,this.parseStruct(i.bind(this)))}function fg(n,i,r){i||(i=0);let o=new fe.Parser(n,i),c=o.parseUShort(),h=o.parseUShort();c!==1&&console.warn(`Unsupported STAT table version ${c}.${h}`);let d=[c,h],g=o.parseUShort(),y=o.parseUShort(),b=o.parseOffset32(),_=o.parseUShort(),P=o.parseOffset32(),D=c>1||h>0?o.parseUShort():void 0;r!==void 0&&ye.argument(y>=r.axes.length,"STAT axis count must be greater than or equal to fvar axis count"),_>0&&ye.argument(y>=0,"STAT axis count must be greater than 0 if STAT axis value count is greater than 0");let $=[];for(let ue=0;ue<y;ue++)o.offset=i+b,o.relativeOffset=ue*g,$.push(o.parseStruct(ug));o.offset=i,o.relativeOffset=P;let z=o.parseUShortList(_),q=[];for(let ue=0;ue<_;ue++)o.offset=i+P,o.relativeOffset=z[ue],q.push(hg.apply(o));return{version:d,axes:$,values:q,elidedFallbackNameID:D}}var Br=new Array(5);Br[1]=function(i,r){return[{name:`format${i}`,type:"USHORT",value:1},{name:`axisIndex${i}`,type:"USHORT",value:r.axisIndex},{name:`flags${i}`,type:"USHORT",value:r.flags},{name:`valueNameID${i}`,type:"USHORT",value:r.valueNameID},{name:`value${i}`,type:"FLOAT",value:r.value}]},Br[2]=function(i,r){return[{name:`format${i}`,type:"USHORT",value:2},{name:`axisIndex${i}`,type:"USHORT",value:r.axisIndex},{name:`flags${i}`,type:"USHORT",value:r.flags},{name:`valueNameID${i}`,type:"USHORT",value:r.valueNameID},{name:`nominalValue${i}`,type:"FLOAT",value:r.nominalValue},{name:`rangeMinValue${i}`,type:"FLOAT",value:r.rangeMinValue},{name:`rangeMaxValue${i}`,type:"FLOAT",value:r.rangeMaxValue}]},Br[3]=function(i,r){return[{name:`format${i}`,type:"USHORT",value:3},{name:`axisIndex${i}`,type:"USHORT",value:r.axisIndex},{name:`flags${i}`,type:"USHORT",value:r.flags},{name:`valueNameID${i}`,type:"USHORT",value:r.valueNameID},{name:`value${i}`,type:"FLOAT",value:r.value},{name:`linkedValue${i}`,type:"FLOAT",value:r.linkedValue}]},Br[4]=function(i,r){let o=[{name:`format${i}`,type:"USHORT",value:4},{name:`axisCount${i}`,type:"USHORT",value:r.axisValues.length},{name:`flags${i}`,type:"USHORT",value:r.flags},{name:`valueNameID${i}`,type:"USHORT",value:r.valueNameID}];for(let c=0;c<r.axisValues.length;c++)o=o.concat([{name:`format${i}axisIndex${c}`,type:"USHORT",value:r.axisValues[c].axisIndex},{name:`format${i}value${c}`,type:"FLOAT",value:r.axisValues[c].value}]);return o};function dg(n,i){return new X.Record("axisRecord_"+n,[{name:"axisTag_"+n,type:"TAG",value:i.tag},{name:"axisNameID_"+n,type:"USHORT",value:i.nameID},{name:"axisOrdering_"+n,type:"USHORT",value:i.ordering}])}function pg(n,i){let r=i.format,o=Br[r];ye.argument(o!==void 0,`Unknown axis value table format ${r}`);let c=o(n,i);return new X.Table("axisValueTable_"+n,c)}function mg(n){let i=new X.Table("STAT",[{name:"majorVersion",type:"USHORT",value:1},{name:"minorVersion",type:"USHORT",value:2},{name:"designAxisSize",type:"USHORT",value:8},{name:"designAxisCount",type:"USHORT",value:n.axes.length},{name:"designAxesOffset",type:"ULONG",value:0},{name:"axisValueCount",type:"USHORT",value:n.values.length},{name:"offsetToAxisValueOffsets",type:"ULONG",value:0},{name:"elidedFallbackNameID",type:"USHORT",value:n.elidedFallbackNameID}]);i.designAxesOffset=i.offsetToAxisValueOffsets=i.sizeOf();for(let h=0;h<n.axes.length;h++){let d=dg(h,n.axes[h]);i.offsetToAxisValueOffsets+=d.sizeOf(),i.fields=i.fields.concat(d.fields)}let r=[],o=[],c=n.values.length*2;for(let h=0;h<n.values.length;h++){let d=pg(h,n.values[h]);r.push({name:"offset_"+h,type:"USHORT",value:c}),c+=d.sizeOf(),o=o.concat(d.fields)}return i.fields=i.fields.concat(r),i.fields=i.fields.concat(o),i}var $h={make:mg,parse:fg};function gg(n,i){return new X.Record("axisValueMap_"+n,[{name:"fromCoordinate_"+n,type:"F2DOT14",value:i.fromCoordinate},{name:"toCoordinate_"+n,type:"F2DOT14",value:i.toCoordinate}])}function xg(n,i){let r=new X.Record("segmentMap_"+n,[{name:"positionMapCount_"+n,type:"USHORT",value:i.axisValueMaps.length}]),o=[];for(let c=0;c<i.axisValueMaps.length;c++){let h=gg(`${n}_${c}`,i.axisValueMaps[c]);o=o.concat(h.fields)}return r.fields=r.fields.concat(o),r}function yg(n,i){ye.argument(n.axisSegmentMaps.length===i.axes.length,"avar axis count must correspond to fvar axis count");let r=new X.Table("avar",[{name:"majorVersion",type:"USHORT",value:1},{name:"minorVersion",type:"USHORT",value:0},{name:"reserved",type:"USHORT",value:0},{name:"axisCount",type:"USHORT",value:n.axisSegmentMaps.length}]);for(let o=0;o<n.axisSegmentMaps.length;o++){let c=xg(o,n.axisSegmentMaps[o]);r.fields=r.fields.concat(c.fields)}return r}function vg(n,i,r){i||(i=0);let o=new F(n,i),c=o.parseUShort(),h=o.parseUShort();c!==1&&console.warn(`Unsupported avar table version ${c}.${h}`),o.skip("uShort",1);let d=o.parseUShort();ye.argument(d===r.axes.length,"avar axis count must correspond to fvar axis count");let g=[];for(let y=0;y<d;y++){let b=[],_=o.parseUShort();for(let P=0;P<_;P++){let D=o.parseF2Dot14(),$=o.parseF2Dot14();b.push({fromCoordinate:D,toCoordinate:$})}g.push({axisValueMaps:b})}return{version:[c,h],axisSegmentMaps:g}}var Jh={make:yg,parse:vg};function _g(n,i,r,o){let c=new fe.Parser(n,i),h=c.parseTupleVariationStore(c.relativeOffset,r.axes.length,"cvar",o),d=c.parseUShort(),g=c.parseUShort();return d!==1&&console.warn(`Unsupported cvar table version ${d}.${g}`),{version:[d,g],...h}}function Sg(){console.warn("Writing of cvar tables is not yet supported.")}var Kh={make:Sg,parse:_g};function bg(n,i,r,o){let c=new fe.Parser(n,i),h=c.parseUShort(),d=c.parseUShort();h!==1&&console.warn(`Unsupported gvar table version ${h}.${d}`);let g=c.parseUShort();g!==r.axes.length&&console.warn(`axisCount ${g} in gvar table does not match the number of axes ${r.axes.length} in the fvar table!`);let y=c.parseUShort(),b=c.parsePointer32(function(){return this.parseTupleRecords(y,g)}),_=c.parseTupleVariationStoreList(g,"gvar",o);return{version:[h,d],sharedTuples:b,glyphVariations:_}}function Mg(){console.warn("Writing of gvar tables is not yet supported.")}var jh={make:Mg,parse:bg};function Tg(n,i){let r={},o=new fe.Parser(n,i);r.version=o.parseUShort(),ye.argument(r.version<=1,"Unsupported gasp table version."),r.numRanges=o.parseUShort(),r.gaspRanges=[];for(let c=0;c<r.numRanges;c++)r.gaspRanges[c]={rangeMaxPPEM:o.parseUShort(),rangeGaspBehavior:o.parseUShort()};return r}function Eg(n){let i=new X.Table("gasp",[{name:"version",type:"USHORT",value:1},{name:"numRanges",type:"USHORT",value:n.numRanges}]);for(let r in n.gaspRanges)i.fields.push({name:"rangeMaxPPEM",type:"USHORT",value:n.gaspRanges[r].rangeMaxPPEM}),i.fields.push({name:"rangeGaspBehavior",type:"USHORT",value:n.gaspRanges[r].rangeGaspBehavior});return i}var Qh={parse:Tg,make:Eg};function Ag(n,i){let r=new Map,o=n.buffer,c=new F(n,i);if(c.parseUShort()!==0)return r;c.relativeOffset=c.parseOffset32();let d=n.byteOffset+i+c.relativeOffset,g=c.parseUShort(),y=new Map;for(let b=0;b<g;b++){let _=c.parseUShort(),P=c.parseUShort(),D=d+c.parseOffset32(),$=c.parseULong(),z=y.get(D);z===void 0&&(z=new Uint8Array(o,D,$),y.set(D,z));for(let q=_;q<=P;q++)r.set(q,z)}return r}function wg(n){let i=Array.from(n.keys()).sort(),r=[],o=[],c=new Map,h=0,d={endGlyphID:null};for(let D=0,$=i.length;D<$;D++){let z=i[D],q=n.get(z),ue=c.get(q);ue===void 0&&(ue=h,o.push(q),c.set(q,ue),h+=q.byteLength),z-1===d.endGlyphID&&ue===d.svgDocOffset?d.endGlyphID=z:(d={startGlyphID:z,endGlyphID:z,svgDocOffset:ue,svgDocLength:q.byteLength},r.push(d))}let g=r.length,y=o.length,b=2+g*12,_=new Array(4+g*4+y),P=0;_[P++]={name:"version",type:"USHORT",value:0},_[P++]={name:"svgDocumentListOffset",type:"ULONG",value:10},_[P++]={name:"reserved",type:"ULONG",value:0},_[P++]={name:"numEntries",type:"USHORT",value:g};for(let D=0;D<g;D++){let $="documentRecord_"+D,{startGlyphID:z,endGlyphID:q,svgDocOffset:ue,svgDocLength:Te}=r[D];_[P++]={name:$+"_startGlyphID",type:"USHORT",value:z},_[P++]={name:$+"_endGlyphID",type:"USHORT",value:q},_[P++]={name:$+"_svgDocOffset",type:"ULONG",value:b+ue},_[P++]={name:$+"_svgDocLength",type:"ULONG",value:Te}}for(let D=0;D<y;D++)_[P++]={name:"svgDoc_"+D,type:"LITERAL",value:o[D]};return new X.Table("SVG ",_)}var ef={make:wg,parse:Ag};function tf(n){return Math.log(n)/Math.log(2)|0}function Nc(n){let i=0,r=n.length+3&-4;for(let o=0;o<r;o+=4)i+=(((n[o]||0)&255)<<24|((n[o+1]||0)&255)<<16|((n[o+2]||0)&255)<<8|(n[o+3]||0)&255)>>>0;return i>>>0}function nf(n,i,r,o){return new X.Record("Table Record",[{name:"tag",type:"TAG",value:n!==void 0?n:""},{name:"checkSum",type:"ULONG",value:i!==void 0?i:0},{name:"offset",type:"ULONG",value:r!==void 0?r:0},{name:"length",type:"ULONG",value:o!==void 0?o:0}])}function sf(n){let i=new X.Table("sfnt",[{name:"version",type:"TAG",value:"OTTO"},{name:"numTables",type:"USHORT",value:0},{name:"searchRange",type:"USHORT",value:0},{name:"entrySelector",type:"USHORT",value:0},{name:"rangeShift",type:"USHORT",value:0}]);i.tables=n,i.numTables=n.length;let r=Math.pow(2,tf(i.numTables));i.searchRange=16*r,i.entrySelector=tf(r),i.rangeShift=i.numTables*16-i.searchRange;let o=[],c=[],h=i.sizeOf()+nf().sizeOf()*i.numTables;for(;h%4!==0;)h+=1,c.push({name:"padding",type:"BYTE",value:0});for(let d=0;d<n.length;d+=1){let g=n[d];ye.argument(g.tableName.length===4,"Table name"+g.tableName+" is invalid.");let y=g.sizeOf(),b=nf(g.tableName,Nc(g.encode()),h,y);for(o.push({name:b.tag+" Table Record",type:"RECORD",value:b}),c.push({name:g.tableName+" table",type:"RECORD",value:g}),h+=y,ye.argument(!isNaN(h),"Something went wrong calculating the offset.");h%4!==0;)h+=1,c.push({name:"padding",type:"BYTE",value:0})}return o.sort(function(d,g){return d.value.tag>g.value.tag?1:-1}),i.fields=i.fields.concat(o),i.fields=i.fields.concat(c),i}function rf(n,i,r){for(let o=0;o<i.length;o+=1){let c=n.charToGlyphIndex(i[o]);if(c>0)return n.glyphs.get(c).getMetrics()}return r}function Cg(n){let i=0;for(let r=0;r<n.length;r+=1)i+=n[r];return i/n.length}function Rg(n){let i=[],r=[],o=[],c=[],h=[],d=[],g=[],y,b=0,_=0,P=0,D=0,$=0;for(let Wt=0;Wt<n.glyphs.length;Wt+=1){let Pn=n.glyphs.get(Wt),Jn=Pn.unicode|0;if(isNaN(Pn.advanceWidth))throw new Error("Glyph "+Pn.name+" ("+Wt+"): advanceWidth is not a number.");(y>Jn||y===void 0)&&Jn>0&&(y=Jn),b<Jn&&(b=Jn);let ci=Oc.getUnicodeRange(Jn);if(ci<32)_|=1<<ci;else if(ci<64)P|=1<<ci-32;else if(ci<96)D|=1<<ci-64;else if(ci<123)$|=1<<ci-96;else throw new Error("Unicode ranges bits > 123 are reserved for internal usage");if(Pn.name===".notdef")continue;let ki=Pn.getMetrics();i.push(ki.xMin),r.push(ki.yMin),o.push(ki.xMax),c.push(ki.yMax),d.push(ki.leftSideBearing),g.push(ki.rightSideBearing),h.push(Pn.advanceWidth)}let z={xMin:Math.min.apply(null,i),yMin:Math.min.apply(null,r),xMax:Math.max.apply(null,o),yMax:Math.max.apply(null,c),advanceWidthMax:Math.max.apply(null,h),advanceWidthAvg:Cg(h),minLeftSideBearing:Math.min.apply(null,d),maxLeftSideBearing:Math.max.apply(null,d),minRightSideBearing:Math.min.apply(null,g)};z.ascender=n.ascender,z.descender=n.descender;let q=0;n.weightClass>=600&&(q|=n.macStyleValues.BOLD),n.italicAngle<0&&(q|=n.macStyleValues.ITALIC);let ue=Bh.make({flags:3,unitsPerEm:n.unitsPerEm,xMin:z.xMin,yMin:z.yMin,xMax:z.xMax,yMax:z.yMax,lowestRecPPEM:3,macStyle:q,createdTimestamp:n.createdTimestamp}),Te=zh.make({ascender:z.ascender,descender:z.descender,advanceWidthMax:z.advanceWidthMax,minLeftSideBearing:z.minLeftSideBearing,minRightSideBearing:z.minRightSideBearing,xMaxExtent:z.maxLeftSideBearing+(z.xMax-z.xMin),numberOfHMetrics:n.glyphs.length}),Fe=Hh.make(n.glyphs.length),at=Oc.make(Object.assign({xAvgCharWidth:Math.round(z.advanceWidthAvg),usFirstCharIndex:y,usLastCharIndex:b,ulUnicodeRange1:_,ulUnicodeRange2:P,ulUnicodeRange3:D,ulUnicodeRange4:$,sTypoAscender:z.ascender,sTypoDescender:z.descender,sTypoLineGap:0,usWinAscent:z.yMax,usWinDescent:Math.abs(z.yMin),ulCodePageRange1:1,sxHeight:rf(n,"xyvw",{yMax:Math.round(z.ascender/2)}).yMax,sCapHeight:rf(n,"HIKLEFJMNTZBDPRAGOQSUVWXY",z).yMax,usDefaultChar:n.hasChar(" ")?32:0,usBreakChar:n.hasChar(" ")?32:0},n.tables.os2)),bt=Gh.make(n.glyphs),Ot=De.make(n.glyphs),Gt=n.getEnglishName("fontFamily"),Vt=n.getEnglishName("fontSubfamily"),rn=Gt+" "+Vt,oi=n.getEnglishName("postScriptName");oi||(oi=Gt.replace(/\s/g,"")+"-"+Vt);let Mt={};for(let Wt in n.names)Mt[Wt]=n.names[Wt];Mt.unicode=Mt.unicode||{},Mt.macintosh=Mt.macintosh||{},Mt.windows=Mt.windows||{};let kn=n.names.unicode||{},Mn=n.names.macintosh||{},tt=n.names.windows||{};for(let Wt in Mt){if(Mt[Wt]=Mt[Wt]||{},!Mt[Wt].uniqueID){let Pn=n.getEnglishName("manufacturer")||"";Mt[Wt].uniqueID={en:`${Pn}: ${rn}`}}Mt[Wt].postScriptName||(Mt[Wt].postScriptName={en:oi})}Mt.unicode.preferredFamily||(Mt.unicode.preferredFamily=kn.fontFamily||Mn.fontFamily||tt.fontFamily),Mt.macintosh.preferredFamily||(Mt.macintosh.preferredFamily=Mn.fontFamily||kn.fontFamily||tt.fontFamily),Mt.windows.preferredFamily||(Mt.windows.preferredFamily=tt.fontFamily||kn.fontFamily||Mn.fontFamily),Mt.unicode.preferredSubfamily||(Mt.unicode.preferredSubfamily=kn.fontSubfamily||Mn.fontSubfamily||tt.fontSubfamily),Mt.macintosh.preferredSubfamily||(Mt.macintosh.preferredSubfamily=Mn.fontSubfamily||kn.fontSubfamily||tt.fontSubfamily),Mt.windows.preferredSubfamily||(Mt.windows.preferredSubfamily=tt.fontSubfamily||kn.fontSubfamily||Mn.fontSubfamily);let Ze=[],Ke=Or.make(Mt,Ze),mn=Ze.length>0?Vh.make(Ze):void 0,rs=Wh.make(n),ho=Dc.make(n.glyphs,{version:n.getEnglishName("version"),fullName:rn,familyName:Gt,weightName:Vt,postScriptName:oi,unitsPerEm:n.unitsPerEm,fontBBox:[0,z.yMin,z.ascender,z.advanceWidthMax],topDict:n.tables.cff&&n.tables.cff.topDict||{}}),As=n.metas&&Object.keys(n.metas).length>0?qh.make(n.metas):void 0,li=[ue,Te,Fe,at,Ke,Ot,rs,ho,bt];mn&&li.push(mn);let Tn={gsub:Xh,cpal:Nr,colr:Yh,stat:$h,avar:Jh,cvar:Kh,fvar:Zh,gvar:jh,gasp:Qh,svg:ef},$n={avar:[n.tables.fvar],fvar:[n.names]};for(let Wt in Tn){let Pn=n.tables[Wt];if(Pn){let Jn=Tn[Wt].make.call(n,Pn,...$n[Wt]||[]);Jn&&li.push(Jn)}}As&&li.push(As);let gn=sf(li),Bn=gn.encode(),En=Nc(Bn),An=gn.fields,nn=!1;for(let Wt=0;Wt<An.length;Wt+=1)if(An[Wt].name==="head table"){An[Wt].value.checkSumAdjustment=2981146554-En>>>0,nn=!0;break}if(!nn)throw new Error("Could not find head table with checkSum to adjust.");return gn}var Ig={make:sf,fontToTable:Rg,computeCheckSum:Nc};function Fc(n,i){let r=0,o=n.length-1;for(;r<=o;){let c=r+o>>>1,h=n[c].tag;if(h===i)return c;h<i?r=c+1:o=c-1}return-r-1}function af(n,i){let r=0,o=n.length-1;for(;r<=o;){let c=r+o>>>1,h=n[c];if(h===i)return c;h<i?r=c+1:o=c-1}return-r-1}function of(n,i){let r,o=0,c=n.length-1;for(;o<=c;){let h=o+c>>>1;r=n[h];let d=r.start;if(d===i)return r;d<i?o=h+1:c=h-1}if(o>0)return r=n[o-1],i>r.end?0:r}function lf(n,i){this.font=n,this.tableName=i}lf.prototype={searchTag:Fc,binSearch:af,getTable:function(n){let i=this.font.tables[this.tableName];return!i&&n&&(i=this.font.tables[this.tableName]=this.createDefaultTable()),i},getScriptNames:function(){let n=this.getTable();return n?n.scripts.map(function(i){return i.tag}):[]},getDefaultScriptName:function(){let n=this.getTable();if(!n)return;let i=!1;for(let r=0;r<n.scripts.length;r++){let o=n.scripts[r].tag;if(o==="DFLT")return o;o==="latn"&&(i=!0)}if(i)return"latn"},getScriptTable:function(n,i){let r=this.getTable(i);if(r){n=n||"DFLT";let o=r.scripts,c=Fc(r.scripts,n);if(c>=0)return o[c].script;if(i){let h={tag:n,script:{defaultLangSys:{reserved:0,reqFeatureIndex:65535,featureIndexes:[]},langSysRecords:[]}};return o.splice(-1-c,0,h),h.script}}},getLangSysTable:function(n,i,r){let o=this.getScriptTable(n,r);if(o){if(!i||i==="dflt"||i==="DFLT")return o.defaultLangSys;let c=Fc(o.langSysRecords,i);if(c>=0)return o.langSysRecords[c].langSys;if(r){let h={tag:i,langSys:{reserved:0,reqFeatureIndex:65535,featureIndexes:[]}};return o.langSysRecords.splice(-1-c,0,h),h.langSys}}},getFeatureTable:function(n,i,r,o){let c=this.getLangSysTable(n,i,o);if(c){let h,d=c.featureIndexes,g=this.font.tables[this.tableName].features;for(let y=0;y<d.length;y++)if(h=g[d[y]],h.tag===r)return h.feature;if(o){let y=g.length;return ye.assert(y===0||r>=g[y-1].tag,"Features must be added in alphabetical order."),h={tag:r,feature:{params:0,lookupListIndexes:[]}},g.push(h),d.push(y),h.feature}}},getLookupTables:function(n,i,r,o,c){let h=this.getFeatureTable(n,i,r,c),d=[];if(h){let g,y=h.lookupListIndexes,b=this.font.tables[this.tableName].lookups;for(let _=0;_<y.length;_++)g=b[y[_]],g.lookupType===o&&d.push(g);if(d.length===0&&c){g={lookupType:o,lookupFlag:0,subtables:[],markFilteringSet:void 0};let _=b.length;return b.push(g),y.push(_),[g]}}return d},getGlyphClass:function(n,i){switch(n.format){case 1:return n.startGlyph<=i&&i<n.startGlyph+n.classes.length?n.classes[i-n.startGlyph]:0;case 2:{let r=of(n.ranges,i);return r?r.classId:0}}},getCoverageIndex:function(n,i){switch(n.format){case 1:{let r=af(n.glyphs,i);return r>=0?r:-1}case 2:{let r=of(n.ranges,i);return r?r.index+i-r.start:-1}}},expandCoverage:function(n){if(n.format===1)return n.glyphs;{let i=[],r=n.ranges;for(let o=0;o<r.length;o++){let c=r[o],h=c.start,d=c.end;for(let g=h;g<=d;g++)i.push(g)}return i}}};var no=lf;function zr(n){no.call(this,n,"gpos")}zr.prototype=no.prototype,zr.prototype.init=function(){let n=this.getDefaultScriptName();this.defaultKerningTables=this.getKerningTables(n)},zr.prototype.getKerningValue=function(n,i,r){for(let o=0;o<n.length;o++){let c=n[o].subtables;for(let h=0;h<c.length;h++){let d=c[h],g=this.getCoverageIndex(d.coverage,i);if(!(g<0))switch(d.posFormat){case 1:{let y=d.pairSets[g];for(let b=0;b<y.length;b++){let _=y[b];if(_.secondGlyph===r)return _.value1&&_.value1.xAdvance||0}break}case 2:{let y=this.getGlyphClass(d.classDef1,i),b=this.getGlyphClass(d.classDef2,r),_=d.classRecords[y][b];return _.value1&&_.value1.xAdvance||0}}}}return 0},zr.prototype.getKerningTables=function(n,i){if(this.font.tables.gpos)return this.getLookupTables(n,i,"kern",2)};var Lg=zr;function Pg(n,i){let r=n.length;if(r!==i.length)return!1;for(let o=0;o<r;o++)if(n[o]!==i[o])return!1;return!0}function Dg(n,i,r){let o=0,c=n.length-1,h=null;for(;o<=c;){let d=Math.floor((o+c)/2),g=n[d],y=g[i];if(y<r)o=d+1;else if(y>r)c=d-1;else{h=g;break}}return h}function Ug(n,i,r){let o=0,c=n.length-1;for(;o<=c;){let h=Math.floor((o+c)/2),d=n[h];if(d[i]<r)o=h+1;else if(d[i]>r)c=h-1;else return h}return-1}function Og(n,i,r){let o=0,c=n.length,h=(d,g)=>d[i]-g[i];for(;o<c;){let d=o+c>>>1;h(n[d],r)<0?o=d+1:c=d}return n.splice(o,0,r),o}function cf(n){return n[0]===31&&n[1]===139&&n[2]===8}function Ng(n){let i=new DataView(n.buffer,n.byteOffset,n.byteLength),r=10,o=n.byteLength-8,c=i.getInt8(3);if(c&4&&(r+=2+i.getUint16(r,!0)),c&8)for(;r<o&&n[r++]!==0;);if(c&16)for(;r<o&&n[r++]!==0;);if(c&2&&(r+=2),r>=o)throw new Error("Can't find compressed blocks");let h=i.getUint32(i.byteLength-4,!0);return oe(n.subarray(r,o),new Uint8Array(h))}function uf(n){return{x:n.x,y:n.y,onCurve:n.onCurve,lastPointOfContour:n.lastPointOfContour}}function Fg(n){return{glyphIndex:n.glyphIndex,xScale:n.xScale,scale01:n.scale01,scale10:n.scale10,yScale:n.yScale,dx:n.dx,dy:n.dy}}function Nn(n){no.call(this,n,"gsub")}function kc(n,i,r){let o=n.subtables;for(let c=0;c<o.length;c++){let h=o[c];if(h.substFormat===i)return h}if(r)return o.push(r),r}Nn.prototype=no.prototype,Nn.prototype.createDefaultTable=function(){return{version:1,scripts:[{tag:"DFLT",script:{defaultLangSys:{reserved:0,reqFeatureIndex:65535,featureIndexes:[]},langSysRecords:[]}}],features:[],lookups:[]}},Nn.prototype.getSingle=function(n,i,r){let o=[],c=this.getLookupTables(i,r,n,1);for(let h=0;h<c.length;h++){let d=c[h].subtables;for(let g=0;g<d.length;g++){let y=d[g],b=this.expandCoverage(y.coverage),_;if(y.substFormat===1){let P=y.deltaGlyphId;for(_=0;_<b.length;_++){let D=b[_];o.push({sub:D,by:D+P})}}else{let P=y.substitute;for(_=0;_<b.length;_++)o.push({sub:b[_],by:P[_]})}}}return o},Nn.prototype.getMultiple=function(n,i,r){let o=[],c=this.getLookupTables(i,r,n,2);for(let h=0;h<c.length;h++){let d=c[h].subtables;for(let g=0;g<d.length;g++){let y=d[g],b=this.expandCoverage(y.coverage),_;for(_=0;_<b.length;_++){let P=b[_],D=y.sequences[_];o.push({sub:P,by:D})}}}return o},Nn.prototype.getAlternates=function(n,i,r){let o=[],c=this.getLookupTables(i,r,n,3);for(let h=0;h<c.length;h++){let d=c[h].subtables;for(let g=0;g<d.length;g++){let y=d[g],b=this.expandCoverage(y.coverage),_=y.alternateSets;for(let P=0;P<b.length;P++)o.push({sub:b[P],by:_[P]})}}return o},Nn.prototype.getLigatures=function(n,i,r){let o=[],c=this.getLookupTables(i,r,n,4);for(let h=0;h<c.length;h++){let d=c[h].subtables;for(let g=0;g<d.length;g++){let y=d[g],b=this.expandCoverage(y.coverage),_=y.ligatureSets;for(let P=0;P<b.length;P++){let D=b[P],$=_[P];for(let z=0;z<$.length;z++){let q=$[z];o.push({sub:[D].concat(q.components),by:q.ligGlyph})}}}}return o},Nn.prototype.addSingle=function(n,i,r,o){let c=this.getLookupTables(r,o,n,1,!0)[0],h=kc(c,2,{substFormat:2,coverage:{format:1,glyphs:[]},substitute:[]});ye.assert(h.coverage.format===1,"Single: unable to modify coverage table format "+h.coverage.format);let d=i.sub,g=this.binSearch(h.coverage.glyphs,d);g<0&&(g=-1-g,h.coverage.glyphs.splice(g,0,d),h.substitute.splice(g,0,0)),h.substitute[g]=i.by},Nn.prototype.addMultiple=function(n,i,r,o){ye.assert(i.by instanceof Array&&i.by.length>1,'Multiple: "by" must be an array of two or more ids');let c=this.getLookupTables(r,o,n,2,!0)[0],h=kc(c,1,{substFormat:1,coverage:{format:1,glyphs:[]},sequences:[]});ye.assert(h.coverage.format===1,"Multiple: unable to modify coverage table format "+h.coverage.format);let d=i.sub,g=this.binSearch(h.coverage.glyphs,d);g<0&&(g=-1-g,h.coverage.glyphs.splice(g,0,d),h.sequences.splice(g,0,0)),h.sequences[g]=i.by},Nn.prototype.addAlternate=function(n,i,r,o){let c=this.getLookupTables(r,o,n,3,!0)[0],h=kc(c,1,{substFormat:1,coverage:{format:1,glyphs:[]},alternateSets:[]});ye.assert(h.coverage.format===1,"Alternate: unable to modify coverage table format "+h.coverage.format);let d=i.sub,g=this.binSearch(h.coverage.glyphs,d);g<0&&(g=-1-g,h.coverage.glyphs.splice(g,0,d),h.alternateSets.splice(g,0,0)),h.alternateSets[g]=i.by},Nn.prototype.addLigature=function(n,i,r,o){let c=this.getLookupTables(r,o,n,4,!0)[0],h=c.subtables[0];h||(h={substFormat:1,coverage:{format:1,glyphs:[]},ligatureSets:[]},c.subtables[0]=h),ye.assert(h.coverage.format===1,"Ligature: unable to modify coverage table format "+h.coverage.format);let d=i.sub[0],g=i.sub.slice(1),y={ligGlyph:i.by,components:g},b=this.binSearch(h.coverage.glyphs,d);if(b>=0){let _=h.ligatureSets[b];for(let P=0;P<_.length;P++)if(Pg(_[P].components,g))return;_.push(y)}else b=-1-b,h.coverage.glyphs.splice(b,0,d),h.ligatureSets.splice(b,0,[y])},Nn.prototype.getFeature=function(n,i,r){if(/ss\d\d/.test(n))return this.getSingle(n,i,r);switch(n){case"aalt":case"salt":return this.getSingle(n,i,r).concat(this.getAlternates(n,i,r));case"dlig":case"liga":case"rlig":return this.getLigatures(n,i,r);case"ccmp":return this.getMultiple(n,i,r).concat(this.getLigatures(n,i,r));case"stch":return this.getMultiple(n,i,r)}},Nn.prototype.add=function(n,i,r,o){if(/ss\d\d/.test(n))return this.addSingle(n,i,r,o);switch(n){case"aalt":case"salt":return typeof i.by=="number"?this.addSingle(n,i,r,o):this.addAlternate(n,i,r,o);case"dlig":case"liga":case"rlig":return this.addLigature(n,i,r,o);case"ccmp":return i.by instanceof Array?this.addMultiple(n,i,r,o):this.addLigature(n,i,r,o)}};var kg=Nn,hf=class{constructor(n){this.defaultValue=255,this.font=n}cpal(){return this.font.tables&&this.font.tables.cpal?this.font.tables.cpal:!1}getAll(n){let i=[],r=this.cpal();if(!r)return i;for(let o=0;o<r.colorRecordIndices.length;o++){let c=r.colorRecordIndices[o],h=[];for(let d=c;d<c+r.numPaletteEntries;d++)h.push(fn(r.colorRecords[d],n||"hexa"));i.push(h)}return i}toCPALcolor(n){return Array.isArray(n)?n.map(i=>$t(i,"raw")):$t(n,"raw")}fillPalette(n,i=[],r=this.cpal().numPaletteEntries){return n=Number.isInteger(n)?this.get(n,"raw"):n,Object.assign(Array(r).fill(this.defaultValue),this.toCPALcolor(n).concat(this.toCPALcolor(i)))}extend(n){if(this.ensureCPAL(Array(n).fill(this.defaultValue)))return;let i=this.cpal(),r=i.numPaletteEntries+n,o=this.getAll().map(c=>this.fillPalette(c,[],r));i.numPaletteEntries=r,i.colorRecords=this.toCPALcolor(o.flat()),this.updateIndices()}get(n,i="hexa"){return this.getAll(i)[n]||null}getColor(n,i=0,r="hexa"){return si(this.font,n,i,r)}setColor(n,i,r=0){n=parseInt(n),r=parseInt(r);let o=this.getAll("raw"),c=o[r];if(!c)throw Error(`paletteIndex ${r} out of range`);let h=this.cpal(),d=h.numPaletteEntries;Array.isArray(i)||(i=[i]),i.length+n>d&&(this.extend(i.length+n-d),o=this.getAll("raw"),c=o[r]);for(let g=0;g<i.length;g++)c[g+n]=this.toCPALcolor(i[g]);h.colorRecords=o.flat(),this.updateIndices()}add(n){if(this.ensureCPAL(n))return;let i=this.cpal(),r=i.numPaletteEntries;n&&n.length?(n=this.toCPALcolor(n),n.length>r?this.extend(n.length-r):n.length<r&&(n=this.fillPalette(n)),i.colorRecordIndices.push(i.colorRecords.length),i.colorRecords.push(...n)):(i.colorRecordIndices.push(i.colorRecords.length),i.colorRecords.push(...Array(r).fill(this.defaultValue)))}delete(n){let i=this.getAll("raw");delete i[n];let r=this.cpal();r.colorRecordIndices.pop(),r.colorRecords=i.flat()}deleteColor(n,i){if(n===i)throw Error("replacementIndex cannot be the same as colorIndex");let r=this.cpal(),o=this.getAll("raw"),c=[];if(i>r.numPaletteEntries-1)throw Error(`Replacement index out of range: numPaletteEntries after deletion: ${r.numPaletteEntries-1}, replacementIndex: ${i})`);for(let g=0;g<o.length;g++){let b=o[g].filter((_,P)=>P!==n);c.push(b)}let h=this.font.tables.colr;if(h){let g=h.layerRecords;for(let y=0;y<g.length;y++){let b=g[y].paletteIndex;if(b>n)g[y].paletteIndex-=1;else if(b===n){let _=0;for(let P=0;P<o.length;P++)if(i>n&&i<=n+o[P].length){_++;break}g[y].paletteIndex=i-_}}this.font.tables.colr={...h,layerRecords:g}}let d=c.flat();for(let g=0;g<o.length;g++)r.colorRecordIndices[g]-=g;r.numPaletteEntries=Math.max(0,r.numPaletteEntries-1),r.colorRecords=this.toCPALcolor(d)}ensureCPAL(n){return this.cpal()?!1:(!n||!n.length?n=[this.defaultValue]:n=this.toCPALcolor(n),this.font.tables.cpal={version:0,numPaletteEntries:n.length,colorRecords:n,colorRecordIndices:[0]},!0)}updateIndices(){let n=this.cpal(),i=Math.ceil(n.colorRecords.length/n.numPaletteEntries);n.colorRecordIndices=[];for(let r=0;r<i;r++)n.colorRecordIndices.push(r*n.numPaletteEntries)}},Bg=class{constructor(n){this.font=n}ensureCOLR(){return this.font.tables.colr||(this.font.tables.colr={version:0,baseGlyphRecords:[],layerRecords:[]}),this.font}get(n){let i=this.font,r=[],o=i.tables.colr,c=i.tables.cpal;if(!o||!c)return r;let h=Dg(o.baseGlyphRecords,"glyphID",n);if(!h)return r;let d=h.firstLayerIndex,g=h.numLayers;for(let y=0;y<g;y++){let b=o.layerRecords[d+y];r.push({glyph:i.glyphs.get(b.glyphID),paletteIndex:b.paletteIndex})}return r}add(n,i,r){let o=this.get(n);i=Array.isArray(i)?i:[i],r===void 0||r===1/0||r>o.length?r=o.length:r<0&&(r=o.length+1+r%(o.length+1),r>=o.length+1&&(r-=o.length+1));let c=[];for(let h=0;h<r;h++){let d=Number.isInteger(o[h].glyph)?o[h].glyph:o[h].glyph.index;c.push({glyphID:d,paletteIndex:o[h].paletteIndex})}for(let h of i){let d=Number.isInteger(h.glyph)?h.glyph:h.glyph.index;c.push({glyphID:d,paletteIndex:h.paletteIndex})}for(let h=r;h<o.length;h++){let d=Number.isInteger(o[h].glyph)?o[h].glyph:o[h].glyph.index;c.push({glyphID:d,paletteIndex:o[h].paletteIndex})}this.updateColrTable(n,c)}setPaletteIndex(n,i,r){let o=this.get(n);o[i]?(o=o.map((c,h)=>({glyphID:c.glyph.index,paletteIndex:h===i?r:c.paletteIndex})),this.updateColrTable(n,o)):console.error("Invalid layer index")}remove(n,i,r=i){let o=this.get(n);o=o.map(c=>({glyphID:c.glyph.index,paletteIndex:c.paletteIndex})),o.splice(i,r-i+1),this.updateColrTable(n,o)}updateColrTable(n,i){this.ensureCOLR();let o=this.font.tables.colr,c=Ug(o.baseGlyphRecords,"glyphID",n);if(c===-1){let _={glyphID:n,firstLayerIndex:o.layerRecords.length,numLayers:0};c=Og(o.baseGlyphRecords,"glyphID",_)}let d=o.baseGlyphRecords[c],g=d.numLayers,y=i.length,b=y-g;if(b>0){let _=i.slice(g).map(P=>({glyphID:P.glyphID,paletteIndex:P.paletteIndex}));o.layerRecords.splice(d.firstLayerIndex+g,0,..._)}else b<0&&o.layerRecords.splice(d.firstLayerIndex+y,-b);for(let _=0;_<Math.min(g,y);_++)o.layerRecords[d.firstLayerIndex+_]={glyphID:i[_].glyphID,paletteIndex:i[_].paletteIndex};if(d.numLayers=y,b!==0)for(let _=0;_<o.baseGlyphRecords.length;_++){let P=o.baseGlyphRecords[_];_===c||P.firstLayerIndex<d.firstLayerIndex||(o.baseGlyphRecords[_].firstLayerIndex+=b)}}},zg=class{constructor(n){this.font=n,this.cache=new WeakMap}get(n){let i=this.getOrCreateSvgImageCacheEntry(n);return i&&i.image}getAsync(n){let i=this.getOrCreateSvgImageCacheEntry(n);return i&&i.promise}getOrCreateSvgImageCacheEntry(n){let i=this.font.tables.svg;if(i===void 0)return;let r=i.get(n);if(r===void 0)return;let o=this.cache.get(r);o===void 0&&(o=Gg(r),this.cache.set(r,o));let c=o.images.get(n);return c===void 0&&(c=Vg(this.font,o.template,n),c.promise.then(h=>{if(c.image=h,typeof this.font.onGlyphUpdated=="function")try{this.font.onGlyphUpdated(n)}catch(d){console.error("font.onGlyphUpdated",n,d)}}),o.images.set(n,c)),c}};function Gg(n){return{template:Hg(n).then(qg),images:new Map}}function Vg(n,i,r){return{promise:i.then(o=>{let c;typeof o=="string"?c=o:(o[4]=r,c=o.join(""));let h=Yg(c,n.unitsPerEm);return h.image.decode().then(()=>h)}),image:void 0}}var Hg=typeof DecompressionStream=="function"?Xg:Wg;function Wg(n){try{return Promise.resolve(new TextDecoder().decode(cf(n)?Ng(n):n))}catch(i){return Promise.reject(i)}}function Xg(n){if(cf(n))return new Response(new Response(n).body.pipeThrough(new DecompressionStream("gzip"))).text();try{return Promise.resolve(new TextDecoder().decode(n))}catch(i){return Promise.reject(i)}}function qg(n){let i=n.indexOf("<svg"),r=n.indexOf(">",i+4)+1;if(/ id=['"]glyph\d+['"]/.test(n.substring(i,r)))return n;let o=n.lastIndexOf("</svg>");return[n.substring(0,r),"<defs>",n.substring(r,o),'</defs><use href="#glyph',"",'"/>',n.substring(o)]}function Yg(n,i){let o=new DOMParser().parseFromString(n,"image/svg+xml").documentElement,c=o.viewBox.baseVal,h=o.width.baseVal,d=o.height.baseVal,g=1,y=1;c.width>0&&c.height>0&&(h.unitType===1?(g=h.valueInSpecifiedUnits/c.width,y=d.unitType===1?d.valueInSpecifiedUnits/c.height:g):d.unitType===1?(y=d.valueInSpecifiedUnits/c.height,g=y):i&&(g=i/c.width,y=i/c.height));let b=document.createElement("div");b.style.position="fixed",b.style.visibility="hidden",b.appendChild(o),document.body.appendChild(b);let _=o.getBBox();document.body.removeChild(b);let P=(_.x-c.x)*g,D=(c.y-_.y)*y,$=_.width*g,z=_.height*y;o.setAttribute("viewBox",[_.x,_.y,_.width,_.height].join(" ")),g!==1&&o.setAttribute("width",$),y!==1&&o.setAttribute("height",z);let q=new Image($,z);return q.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(o.outerHTML),{leftSideBearing:P,baseline:D,image:q}}var Bc=new WeakMap;function ff(n,i,r,o,c){let h;return(i&o)>0?(h=n.parseByte(),(i&c)===0&&(h=-h),h=r+h):(i&c)>0?h=r:h=r+n.parseShort(),h}function df(n,i,r){let o=new fe.Parser(i,r);n._numberOfContours=o.parseShort(),n._xMin=o.parseShort(),n._yMin=o.parseShort(),n._xMax=o.parseShort(),n._yMax=o.parseShort();let c,h;if(n._numberOfContours>0){let d=n.endPointIndices=[];for(let y=0;y<n._numberOfContours;y+=1)d.push(o.parseUShort());n.instructionLength=o.parseUShort(),n.instructions=[];for(let y=0;y<n.instructionLength;y+=1)n.instructions.push(o.parseByte());let g=d[d.length-1]+1;c=[];for(let y=0;y<g;y+=1)if(h=o.parseByte(),c.push(h),(h&8)>0){let b=o.parseByte();for(let _=0;_<b;_+=1)c.push(h),y+=1}if(ye.argument(c.length===g,"Bad flags."),d.length>0){let y=[],b;if(g>0){for(let D=0;D<g;D+=1)h=c[D],b={},b.onCurve=!!(h&1),b.lastPointOfContour=d.indexOf(D)>=0,y.push(b);let _=0;for(let D=0;D<g;D+=1)h=c[D],b=y[D],b.x=ff(o,h,_,2,16),_=b.x;let P=0;for(let D=0;D<g;D+=1)h=c[D],b=y[D],b.y=ff(o,h,P,4,32),P=b.y}n.points=y}else n.points=[]}else if(n._numberOfContours===0)n.points=[];else{n.isComposite=!0,n.points=[],n.components=[];let d=!0;for(;d;){c=o.parseUShort();let g={glyphIndex:o.parseUShort(),xScale:1,scale01:0,scale10:0,yScale:1,dx:0,dy:0};(c&1)>0?(c&2)>0?(g.dx=o.parseShort(),g.dy=o.parseShort()):g.matchedPoints=[o.parseUShort(),o.parseUShort()]:(c&2)>0?(g.dx=o.parseChar(),g.dy=o.parseChar()):g.matchedPoints=[o.parseByte(),o.parseByte()],(c&8)>0?g.xScale=g.yScale=o.parseF2Dot14():(c&64)>0?(g.xScale=o.parseF2Dot14(),g.yScale=o.parseF2Dot14()):(c&128)>0&&(g.xScale=o.parseF2Dot14(),g.scale01=o.parseF2Dot14(),g.scale10=o.parseF2Dot14(),g.yScale=o.parseF2Dot14()),n.components.push(g),d=!!(c&32)}if(c&256){n.instructionLength=o.parseUShort(),n.instructions=[];for(let g=0;g<n.instructionLength;g+=1)n.instructions.push(o.parseByte())}}}function io(n,i){let r=[];for(let o=0;o<n.length;o+=1){let c=n[o],h={x:i.xScale*c.x+i.scale10*c.y+i.dx,y:i.scale01*c.x+i.yScale*c.y+i.dy,onCurve:c.onCurve,lastPointOfContour:c.lastPointOfContour};r.push(h)}return r}function Zg(n){let i=[],r=[];for(let o=0;o<n.length;o+=1){let c=n[o];r.push(c),c.lastPointOfContour&&(i.push(r),r=[])}return ye.argument(r.length===0,"There are still points left in the current contour."),i}function zc(n){let i=new We;if(!n)return i;let r=Zg(n);for(let o=0;o<r.length;++o){let c=r[o],h=c[c.length-1],d=c[0];if(h.onCurve)i.moveTo(h.x,h.y);else if(d.onCurve)i.moveTo(d.x,d.y);else{let g={x:(h.x+d.x)*.5,y:(h.y+d.y)*.5};i.moveTo(g.x,g.y)}for(let g=0;g<c.length;++g)if(h=d,d=c[(g+1)%c.length],h.onCurve)i.lineTo(h.x,h.y);else{let y=d;d.onCurve||(y={x:(h.x+d.x)*.5,y:(h.y+d.y)*.5}),i.quadraticCurveTo(h.x,h.y,y.x,y.y)}i.closePath()}return i}var $g=65535,pf=100;function mf(n,i){if(i.isComposite){Bc.has(n)||Bc.set(n,new Set);let r=Bc.get(n);r.add(i.index);try{if(r.size>pf)throw Error("Composite glyph "+i.index+" is nested more than "+pf+" levels deep");for(let o=0;o<i.components.length;o+=1){let c=i.components[o];if(r.has(c.glyphIndex))continue;let h=n.get(c.glyphIndex);if(h.getPath(),h.points){if(i.points.length+h.points.length>$g)throw Error("Too many points in composite glyph "+i.index);let d;if(c.matchedPoints===void 0)d=io(h.points,c);else{if(c.matchedPoints[0]>i.points.length-1||c.matchedPoints[1]>h.points.length-1)throw Error("Matched points out of range in "+i.name);let g=i.points[c.matchedPoints[0]],y=h.points[c.matchedPoints[1]],b={xScale:c.xScale,scale01:c.scale01,scale10:c.scale10,yScale:c.yScale,dx:0,dy:0};y=io([y],b)[0],b.dx=g.x-y.x,b.dy=g.y-y.y,d=io(h.points,b)}for(let g=0;g<d.length;g+=1)i.points.push(d[g])}}}finally{r.delete(i.index)}}return zc(i.points)}function Jg(n,i,r,o){let c=new vi.GlyphSet(o);for(let h=0;h<r.length-1;h+=1){let d=r[h],g=r[h+1];d!==g?c.push(h,vi.ttfGlyphLoader(o,h,df,n,i+d,mf)):c.push(h,vi.glyphLoader(o,h))}return c}function Kg(n,i,r,o){let c=new vi.GlyphSet(o);return o._push=function(h){let d=r[h],g=r[h+1];d!==g?c.push(h,vi.ttfGlyphLoader(o,h,df,n,i+d,mf)):c.push(h,vi.glyphLoader(o,h))},c}function jg(n,i,r,o,c){return c.lowMemory?Kg(n,i,r,o):Jg(n,i,r,o)}var gf={getPath:zc,parse:jg},Qg=class{constructor(n){this.font=n}normalizeCoordTags(n){for(let i in n)if(i.length<4){let r=i.padEnd(4," ");n[r]===void 0&&(n[r]=n[i]),delete n[i]}}getNormalizedCoords(n){n||(n=this.font.variation.get());let i=[];this.normalizeCoordTags(n);for(let r=0;r<this.fvar().axes.length;r++){let o=this.fvar().axes[r],c=n[o.tag];c===void 0&&(c=o.defaultValue),c<o.defaultValue?i.push((c-o.defaultValue+Number.EPSILON)/(o.defaultValue-o.minValue+Number.EPSILON)):i.push((c-o.defaultValue+Number.EPSILON)/(o.maxValue-o.defaultValue+Number.EPSILON))}if(this.avar())for(let r=0;r<this.avar().axisSegmentMaps.length;r++){let o=this.avar().axisSegmentMaps[r];for(let c=0;c<o.axisValueMaps.length;c++){let h=o.axisValueMaps[c];if(c>=1&&i[r]<h.fromCoordinate){let d=o.axisValueMaps[c-1];i[r]=((i[r]-d.fromCoordinate)*(h.toCoordinate-d.toCoordinate)+Number.EPSILON)/(h.fromCoordinate-d.fromCoordinate+Number.EPSILON)+d.toCoordinate;break}}}return i}interpolatePoints(n,i,r){if(n.length===0)return;let o=0;for(;o<n.length;){let c=o,h=o,d=n[h];for(;!d.lastPointOfContour;)d=n[++h];for(;o<=h&&!r[o];)o++;if(o>h)continue;let g=o,y=o;for(o++;o<=h;)r[o]&&(this.deltaInterpolate(y+1,o-1,y,o,i,n),y=o),o++;y===g?this.deltaShift(c,h,y,i,n):(this.deltaInterpolate(y+1,h,y,g,i,n),g>0&&this.deltaInterpolate(c,g-1,y,g,i,n)),o=h+1}}deltaInterpolate(n,i,r,o,c,h){if(n>i)return;let d=["x","y"];for(let y=0;y<d.length;y++){let b=d[y];if(c[r][b]>c[o][b]){var g=r;r=o,o=g}let _=c[r][b],P=c[o][b],D=h[r][b],$=h[o][b];if(_!==P||D===$){let z=_===P?0:($-D)/(P-_);for(let q=n;q<=i;q++){let ue=c[q][b];ue<=_?ue+=D-_:ue>=P?ue+=$-P:ue=D+(ue-_)*z,h[q][b]=ue}}}}deltaShift(n,i,r,o,c){let h=c[r].x-o[r].x,d=c[r].y-o[r].y;if(!(h===0&&d===0))for(let g=n;g<=i;g++)g!==r&&(c[g].x+=h,c[g].y+=d)}transformComponents(n,i,r,o,c,h){let d=0;for(let g=0;g<n.components.length;g++){let y=n.components[g],b=this.font.glyphs.get(y.glyphIndex),_=Fg(y),P=o.indexOf(g);P>-1&&(_.dx+=Math.round(c.deltas[P]*h),_.dy+=Math.round(c.deltasY[P]*h));let D=io(this.getTransform(b,r).points,_);i.splice(d,D.length,...D),d+=b.points.length}}applyTupleVariationStore(n,i,r,o="gvar",c={}){r||(r=this.font.variation.get());let h=this.getNormalizedCoords(r),{headers:d,sharedPoints:g}=n,y=this.fvar().axes.length,b;o==="gvar"?b=i.map(uf):o==="cvar"&&(b=[...i]);for(let _=0;_<d.length;_++){let P=d[_],D=1;for(let z=0;z<y;z++){let q=[0];switch(o){case"gvar":q=P.peakTuple?P.peakTuple:this.gvar().sharedTuples[P.sharedTupleRecordsIndex];break;case"cvar":q=P.peakTuple;break}if(q[z]!==0){if(h[z]===0){D=0;break}if(P.intermediateStartTuple)if(h[z]<P.intermediateStartTuple[z]||h[z]>P.intermediateEndTuple[z]){D=0;break}else h[z]<q[z]?D=D*(h[z]-P.intermediateStartTuple[z]+Number.EPSILON)/(q[z]-P.intermediateStartTuple[z]+Number.EPSILON):D=D*(P.intermediateEndTuple[z]-h[z]+Number.EPSILON)/(P.intermediateEndTuple[z]-q[z]+Number.EPSILON);else{if(h[z]<Math.min(0,q[z])||h[z]>Math.max(0,q[z])){D=0;break}D=(D*h[z]+Number.EPSILON)/(q[z]+Number.EPSILON)}}}if(D===0)continue;let $=P.privatePoints.length?P.privatePoints:g;if(o==="gvar"&&c.glyph&&c.glyph.isComposite)this.transformComponents(c.glyph,b,r,$,P,D);else if($.length===0)for(let z=0;z<b.length;z++){let q=b[z];o==="gvar"?b[z]={x:Math.round(q.x+P.deltas[z]*D),y:Math.round(q.y+P.deltasY[z]*D),onCurve:q.onCurve,lastPointOfContour:q.lastPointOfContour}:o==="cvar"&&(b[z]=Math.round(q+P.deltas[z]*D))}else{let z;o==="gvar"?z=b.map(uf):o==="cvar"&&(z=b);let q=Array(i.length).fill(!1);for(let ue=0;ue<$.length;ue++){let Te=$[ue];if(Te<i.length){let Fe=z[Te];o==="gvar"?(q[Te]=!0,Fe.x+=P.deltas[ue]*D,Fe.y+=P.deltasY[ue]*D):o==="cvar"&&(b[Te]=Math.round(Fe+P.deltas[ue]*D))}}if(o==="gvar"){this.interpolatePoints(z,b,q);for(let ue=0;ue<i.length;ue++){let Te=z[ue].x-b[ue].x,Fe=z[ue].y-b[ue].y;b[ue].x=Math.round(b[ue].x+Te),b[ue].y=Math.round(b[ue].y+Fe)}}}}return b}getTransform(n,i){Number.isInteger(n)&&(n=this.font.glyphs.get(n));let r=n.getBlendPath,o=!!(n.points&&n.points.length),c=n;if(r||o){if(i||(i=this.font.variation.get()),o){let h=this.gvar()&&this.gvar().glyphVariations[n.index];if(h){let d=n.points,g=this.applyTupleVariationStore(h,d,i,"gvar",{glyph:n});c=new Xs(Object.assign({},n,{points:g,path:zc(g)}))}}else if(r){let h=n.getBlendPath(i);c=new Xs(Object.assign({},n,{path:h}))}}return this.font.tables.hvar&&(n._advanceWidth=typeof n._advanceWidth<"u"?n._advanceWidth:n.advanceWidth,n.advanceWidth=c.advanceWidth=Math.round(n._advanceWidth+this.getVariableAdjustment(c.index,"hvar","advanceWidth",i)),n._leftSideBearing=typeof n._leftSideBearing<"u"?n._leftSideBearing:n.leftSideBearing,n.leftSideBearing=c.leftSideBearing=Math.round(n._leftSideBearing+this.getVariableAdjustment(c.index,"hvar","lsb",i))),c}getCvarTransform(n){let i=this.font.tables.cvt,r=this.cvar();return!i||!i.length||!r||!r.headers.length?i:this.applyTupleVariationStore(r,i,n,"cvar")}getVariableAdjustment(n,i,r,o){o=o||this.font.variation.get();let c,h,d=this.font.tables[i];if(!d)throw Error(`trying to get variation adjustment from non-existent table "${d}"`);if(!d.itemVariationStore)throw Error(`trying to get variation adjustment from table "${d}" which does not have an itemVariationStore`);let g=d[r]&&d[r].map.length;if(g){let y=n;y>=g&&(y=g-1),{outerIndex:c,innerIndex:h}=d[r].map[y]}else c=0,h=n;return this.getDelta(d.itemVariationStore,c,h,o)}getDelta(n,i,r,o){if(i>=n.itemVariationSubtables.length)return 0;let c=n.itemVariationSubtables[i];if(r>=c.deltaSets.length)return 0;let h=c.deltaSets[r],d=this.getBlendVector(n,i,o),g=0;for(let y=0;y<c.regionIndexes.length;y++)g+=h[y]*d[y];return g}getBlendVector(n,i,r){r||(r=this.font.variation.get());let o=n.itemVariationSubtables[i],c=this.getNormalizedCoords(r),h=[];for(let d=0;d<o.regionIndexes.length;d++){let g=1,y=o.regionIndexes[d],b=n.variationRegions[y].regionAxes;for(let _=0;_<b.length;_++){let P=b[_],D;P.startCoord>P.peakCoord||P.peakCoord>P.endCoord||P.startCoord<0&&P.endCoord>0&&P.peakCoord!==0||P.peakCoord===0?D=1:c[_]<P.startCoord||c[_]>P.endCoord?D=0:c[_]===P.peakCoord?D=1:c[_]<P.peakCoord?D=(c[_]-P.startCoord+Number.EPSILON)/(P.peakCoord-P.startCoord+Number.EPSILON):D=(P.endCoord-c[_]+Number.EPSILON)/(P.endCoord-P.peakCoord+Number.EPSILON),g*=D}h[d]=g}return h}avar(){return this.font.tables.avar}cvar(){return this.font.tables.cvar}fvar(){return this.font.tables.fvar}gvar(){return this.font.tables.gvar}hvar(){return this.font.tables.hvar}},e0=class{constructor(n){this.font=n,this.process=new Qg(this.font),this.activateDefaultVariation(),this.getTransform=this.process.getTransform.bind(this.process)}activateDefaultVariation(){let n=this.getDefaultInstanceIndex();n>-1?this.set(n):this.set(this.getDefaultCoordinates())}getDefaultCoordinates(){return this.fvar().axes.reduce((n,i)=>(n[i.tag]=i.defaultValue,n),{})}getDefaultInstanceIndex(){let n=this.getDefaultCoordinates(),i=this.getInstanceIndex(n);return i<0&&(i=this.fvar().instances.findIndex(r=>r.name&&r.name.en==="Regular")),i}getInstanceIndex(n){return this.fvar().instances.findIndex(i=>Object.keys(n).every(r=>i.coordinates[r]===n[r]))}getInstance(n){return this.fvar().instances&&this.fvar().instances[n]}set(n){let i;if(Number.isInteger(n)){let r=this.getInstance(n);if(!r)throw Error(`Invalid instance index ${n}`);i={...r.coordinates}}else i=n,this.process.normalizeCoordTags(i);i=Object.assign({},this.font.defaultRenderOptions.variation,i),this.font.defaultRenderOptions=Object.assign({},this.font.defaultRenderOptions,{variation:i})}get(){return Object.assign({},this.font.defaultRenderOptions.variation)}avar(){return this.font.tables.avar}cvar(){return this.font.tables.cvar}fvar(){return this.font.tables.fvar}gvar(){return this.font.tables.gvar}hvar(){return this.font.tables.hvar}},xf=1e6,so=64,ro=1e4,yf,Ts,vf,Gc;function _f(n){this.font=n,this.getCommands=function(i){return gf.getPath(i).commands},this._fpgmState=this._prepState=void 0,this._errorState=0}function t0(n){return n}function Sf(n){return Math.sign(n)*Math.round(Math.abs(n))}function n0(n){return Math.sign(n)*Math.round(Math.abs(n*2))/2}function i0(n){return Math.sign(n)*(Math.round(Math.abs(n)+.5)-.5)}function s0(n){return Math.sign(n)*Math.ceil(Math.abs(n))}function r0(n){return Math.sign(n)*Math.floor(Math.abs(n))}var bf=function(n){let i=this.srPeriod,r=this.srPhase,o=this.srThreshold,c=1;return n<0&&(n=-n,c=-1),n+=o-r,n=Math.trunc(n/i)*i,n+=r,n<0?r*c:n*c},Si={x:1,y:0,axis:"x",distance:function(n,i,r,o){return(r?n.xo:n.x)-(o?i.xo:i.x)},interpolate:function(n,i,r,o){let c,h,d,g,y,b,_;if(!o||o===this){if(c=n.xo-i.xo,h=n.xo-r.xo,y=i.x-i.xo,b=r.x-r.xo,d=Math.abs(c),g=Math.abs(h),_=d+g,_===0){n.x=n.xo+(y+b)/2;return}n.x=n.xo+(y*g+b*d)/_;return}if(c=o.distance(n,i,!0,!0),h=o.distance(n,r,!0,!0),y=o.distance(i,i,!1,!0),b=o.distance(r,r,!1,!0),d=Math.abs(c),g=Math.abs(h),_=d+g,_===0){Si.setRelative(n,n,(y+b)/2,o,!0);return}Si.setRelative(n,n,(y*g+b*d)/_,o,!0)},normalSlope:Number.NEGATIVE_INFINITY,setRelative:function(n,i,r,o,c){if(!o||o===this){n.x=(c?i.xo:i.x)+r;return}let h=c?i.xo:i.x,d=c?i.yo:i.y,g=h+r*o.x,y=d+r*o.y;n.x=g+(n.y-y)/o.normalSlope},slope:0,touch:function(n){n.xTouched=!0},touched:function(n){return n.xTouched},untouch:function(n){n.xTouched=!1}},Ni={x:0,y:1,axis:"y",distance:function(n,i,r,o){return(r?n.yo:n.y)-(o?i.yo:i.y)},interpolate:function(n,i,r,o){let c,h,d,g,y,b,_;if(!o||o===this){if(c=n.yo-i.yo,h=n.yo-r.yo,y=i.y-i.yo,b=r.y-r.yo,d=Math.abs(c),g=Math.abs(h),_=d+g,_===0){n.y=n.yo+(y+b)/2;return}n.y=n.yo+(y*g+b*d)/_;return}if(c=o.distance(n,i,!0,!0),h=o.distance(n,r,!0,!0),y=o.distance(i,i,!1,!0),b=o.distance(r,r,!1,!0),d=Math.abs(c),g=Math.abs(h),_=d+g,_===0){Ni.setRelative(n,n,(y+b)/2,o,!0);return}Ni.setRelative(n,n,(y*g+b*d)/_,o,!0)},normalSlope:0,setRelative:function(n,i,r,o,c){if(!o||o===this){n.y=(c?i.yo:i.y)+r;return}let h=c?i.xo:i.x,d=c?i.yo:i.y,g=h+r*o.x,y=d+r*o.y;n.y=y+o.normalSlope*(n.x-g)},slope:Number.POSITIVE_INFINITY,touch:function(n){n.yTouched=!0},touched:function(n){return n.yTouched},untouch:function(n){n.yTouched=!1}};Object.freeze(Si),Object.freeze(Ni);function Gr(n,i){this.x=n,this.y=i,this.axis=void 0,this.slope=i/n,this.normalSlope=-n/i,Object.freeze(this)}Gr.prototype.distance=function(n,i,r,o){return this.x*Si.distance(n,i,r,o)+this.y*Ni.distance(n,i,r,o)},Gr.prototype.interpolate=function(n,i,r,o){let c,h,d,g,y,b,_;if(d=o.distance(n,i,!0,!0),g=o.distance(n,r,!0,!0),c=o.distance(i,i,!1,!0),h=o.distance(r,r,!1,!0),y=Math.abs(d),b=Math.abs(g),_=y+b,_===0){this.setRelative(n,n,(c+h)/2,o,!0);return}this.setRelative(n,n,(c*b+h*y)/_,o,!0)},Gr.prototype.setRelative=function(n,i,r,o,c){o=o||this;let h=c?i.xo:i.x,d=c?i.yo:i.y,g=h+r*o.x,y=d+r*o.y,b=o.normalSlope,_=this.slope,P=n.x,D=n.y;n.x=(_*P-b*g+y-D)/(_-b),n.y=_*(n.x-P)+D},Gr.prototype.touch=function(n){n.xTouched=!0,n.yTouched=!0};function Vr(n,i){let r=Math.sqrt(n*n+i*i);return n/=r,i/=r,n===1&&i===0?Si:n===0&&i===1?Ni:new Gr(n,i)}function Fi(n,i,r,o){this.x=this.xo=Math.round(n*64)/64,this.y=this.yo=Math.round(i*64)/64,this.lastPointOfContour=r,this.onCurve=o,this.prevPointOnContour=void 0,this.nextPointOnContour=void 0,this.xTouched=!1,this.yTouched=!1,Object.preventExtensions(this)}Fi.prototype.nextTouched=function(n){let i=this.nextPointOnContour;for(;!n.touched(i)&&i!==this;)i=i.nextPointOnContour;return i},Fi.prototype.prevTouched=function(n){let i=this.prevPointOnContour;for(;!n.touched(i)&&i!==this;)i=i.prevPointOnContour;return i};var Hr=Object.freeze(new Fi(0,0)),a0={cvCutIn:17/16,deltaBase:9,deltaShift:.125,loop:1,minDis:1,autoFlip:!0};function Qi(n,i){switch(this.env=n,this.stack=[],this.prog=i,n){case"glyf":this.zp0=this.zp1=this.zp2=1,this.rp0=this.rp1=this.rp2=0;case"prep":this.fv=this.pv=this.dpv=Si,this.round=Sf}}_f.prototype.exec=function(n,i){if(typeof i!="number")throw new Error("Point size is not a number!");if(this._errorState>2)return;let r=this.font,o=this._prepState;if(!o||o.ppem!==i){let c=this._fpgmState;if(!c){Qi.prototype=a0,c=this._fpgmState=new Qi("fpgm",r.tables.fpgm),c.funcs=[],c.font=r,c.instructionCount=0,c.callDepth=0;try{Ts(c)}catch(d){console.log("Hinting error in FPGM:"+d),this._errorState=3;return}}Qi.prototype=c,o=this._prepState=new Qi("prep",r.tables.prep),o.ppem=i,o.instructionCount=0,o.callDepth=0;let h=r.variation&&r.variation.process.getCvarTransform()||r.tables.cvt;if(h){let d=o.cvt=new Array(h.length),g=i/r.unitsPerEm;for(let y=0;y<h.length;y++)d[y]=h[y]*g}else o.cvt=[];try{Ts(o)}catch(d){this._errorState<2&&console.log("Hinting error in PREP:"+d),this._errorState=2}}if(!(this._errorState>1))try{return vf(n,o)}catch(c){this._errorState<1&&(console.log("Hinting error:"+c),console.log("Note: further hinting errors are silenced")),this._errorState=1;return}},vf=function(n,i){let r=i.ppem/i.font.unitsPerEm,o=r,c=n.components,h,d,g;if(Qi.prototype=i,!c)g=new Qi("glyf",n.instructions),g.instructionCount=0,g.callDepth=0,Gc(n,g,r,o),d=g.gZone;else{let y=i.font;d=[],h=[];for(let b=0;b<c.length;b++){let _=c[b],P=y.glyphs.get(_.glyphIndex);g=new Qi("glyf",P.instructions),g.instructionCount=0,g.callDepth=0,Gc(P,g,r,o);let D=Math.round(_.dx*r),$=Math.round(_.dy*o),z=g.gZone,q=g.contours;for(let Te=0;Te<z.length;Te++){let Fe=z[Te];Fe.xTouched=Fe.yTouched=!1,Fe.xo=Fe.x=Fe.x+D,Fe.yo=Fe.y=Fe.y+$}let ue=d.length;d.push.apply(d,z);for(let Te=0;Te<q.length;Te++)h.push(q[Te]+ue)}n.instructions&&!g.inhibitGridFit&&(g=new Qi("glyf",n.instructions),g.gZone=g.z0=g.z1=g.z2=d,g.contours=h,d.push(new Fi(0,0),new Fi(Math.round(n.advanceWidth*r),0)),Ts(g),d.length-=2)}return d},Gc=function(n,i,r,o){let c=n.points||[],h=c.length,d=i.gZone=i.z0=i.z1=i.z2=[],g=i.contours=[],y;for(let P=0;P<h;P++)y=c[P],d[P]=new Fi(y.x*r,y.y*o,y.lastPointOfContour,y.onCurve);let b,_;for(let P=0;P<h;P++)y=d[P],b||(b=y,g.push(P)),y.lastPointOfContour?(y.nextPointOnContour=b,b.prevPointOnContour=y,b=void 0):(_=d[P+1],y.nextPointOnContour=_,_.prevPointOnContour=y);i.inhibitGridFit||(d.push(new Fi(0,0),new Fi(Math.round(n.advanceWidth*r),0)),Ts(i),d.length-=2)},Ts=function(n){let i=n.prog;if(!i)return;let r=i.length,o;for(n.ip=0;n.ip<r;n.ip++){if(++n.instructionCount>xf)throw new Error("Hinting instructions exceeded maximum of "+xf);if(o=yf[i[n.ip]],!o)throw new Error("unknown instruction: 0x"+Number(i[n.ip]).toString(16));o(n)}};function ao(n){let i=n.tZone=new Array(n.gZone.length);for(let r=0;r<i.length;r++)i[r]=new Fi(0,0)}function Mf(n,i){let r=n.prog,o=n.ip,c=1,h;do if(h=r[++o],h===88)c++;else if(h===89)c--;else if(h===64)o+=r[o+1]+1;else if(h===65)o+=2*r[o+1]+1;else if(h>=176&&h<=183)o+=h-176+1;else if(h>=184&&h<=191)o+=(h-184+1)*2;else if(i&&c===1&&h===27)break;while(c>0);n.ip=o}function Tf(n,i){i.fv=i.pv=i.dpv=n}function Ef(n,i){i.pv=i.dpv=n}function Af(n,i){i.fv=n}function wf(n,i){let r=i.stack,o=r.pop(),c=r.pop(),h=i.z2[o],d=i.z1[c],g,y;n?(g=h.y-d.y,y=d.x-h.x):(g=d.x-h.x,y=d.y-h.y),i.pv=i.dpv=Vr(g,y)}function Cf(n,i){let r=i.stack,o=r.pop(),c=r.pop(),h=i.z2[o],d=i.z1[c],g,y;n?(g=h.y-d.y,y=d.x-h.x):(g=d.x-h.x,y=d.y-h.y),i.fv=Vr(g,y)}function o0(n){let i=n.stack,r=i.pop(),o=i.pop();n.pv=n.dpv=Vr(o,r)}function l0(n){let i=n.stack,r=i.pop(),o=i.pop();n.fv=Vr(o,r)}function c0(n){let i=n.stack,r=n.pv;i.push(r.x*16384),i.push(r.y*16384)}function u0(n){let i=n.stack,r=n.fv;i.push(r.x*16384),i.push(r.y*16384)}function h0(n){n.fv=n.pv}function f0(n){let i=n.stack,r=i.pop(),o=i.pop(),c=i.pop(),h=i.pop(),d=i.pop(),g=n.z0,y=n.z1,b=g[r],_=g[o],P=y[c],D=y[h],$=n.z2[d],z=b.x,q=b.y,ue=_.x,Te=_.y,Fe=P.x,at=P.y,bt=D.x,Ot=D.y,Gt=(z-ue)*(at-Ot)-(q-Te)*(Fe-bt),Vt=z*Te-q*ue,rn=Fe*Ot-at*bt;$.x=(Vt*(Fe-bt)-rn*(z-ue))/Gt,$.y=(Vt*(at-Ot)-rn*(q-Te))/Gt}function d0(n){n.rp0=n.stack.pop()}function p0(n){n.rp1=n.stack.pop()}function m0(n){n.rp2=n.stack.pop()}function g0(n){let i=n.stack.pop();switch(n.zp0=i,i){case 0:n.tZone||ao(n),n.z0=n.tZone;break;case 1:n.z0=n.gZone;break;default:throw new Error("Invalid zone pointer")}}function x0(n){let i=n.stack.pop();switch(n.zp1=i,i){case 0:n.tZone||ao(n),n.z1=n.tZone;break;case 1:n.z1=n.gZone;break;default:throw new Error("Invalid zone pointer")}}function y0(n){let i=n.stack.pop();switch(n.zp2=i,i){case 0:n.tZone||ao(n),n.z2=n.tZone;break;case 1:n.z2=n.gZone;break;default:throw new Error("Invalid zone pointer")}}function v0(n){let i=n.stack.pop();switch(n.zp0=n.zp1=n.zp2=i,i){case 0:n.tZone||ao(n),n.z0=n.z1=n.z2=n.tZone;break;case 1:n.z0=n.z1=n.z2=n.gZone;break;default:throw new Error("Invalid zone pointer")}}function _0(n){n.loop=n.stack.pop(),n.loop>ro&&(n.loop=ro)}function S0(n){n.round=Sf}function b0(n){n.round=i0}function M0(n){let i=n.stack.pop();n.minDis=i/64}function T0(n){Mf(n,!1)}function E0(n){let i=n.stack.pop();n.ip+=i-1}function A0(n){let i=n.stack.pop();n.cvCutIn=i/64}function w0(n){let i=n.stack;i.push(i[i.length-1])}function Vc(n){n.stack.pop()}function C0(n){n.stack.length=0}function R0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(r),i.push(o)}function I0(n){let i=n.stack;i.push(i.length)}function L0(n){let i=n.stack,r=i.pop(),o=i.pop();if(o>ro&&(o=ro),++n.callDepth>so)throw new Error("Hinting call depth exceeded maximum of "+so);let c=n.ip,h=n.prog;n.prog=n.funcs[r];for(let d=0;d<o;d++)Ts(n);n.ip=c,n.prog=h,n.callDepth--}function P0(n){let i=n.stack.pop();if(++n.callDepth>so)throw new Error("Hinting call depth exceeded maximum of "+so);let r=n.ip,o=n.prog;n.prog=n.funcs[i],Ts(n),n.ip=r,n.prog=o,n.callDepth--}function D0(n){let i=n.stack,r=i.pop();i.push(i[i.length-r])}function U0(n){let i=n.stack,r=i.pop();i.push(i.splice(i.length-r,1)[0])}function O0(n){if(n.env!=="fpgm")throw new Error("FDEF not allowed here");let i=n.stack,r=n.prog,o=n.ip,c=i.pop(),h=o;for(;r[++o]!==45;);n.ip=o,n.funcs[c]=r.slice(h+1,o)}function Rf(n,i){let r=i.stack.pop(),o=i.z0[r],c=i.fv,h=i.pv,d=h.distance(o,Hr);n&&(d=i.round(d)),c.setRelative(o,Hr,d,h),c.touch(o),i.rp0=i.rp1=r}function If(n,i){let r=i.z2,o=r.length-2,c,h,d;for(let g=0;g<o;g++)c=r[g],!n.touched(c)&&(h=c.prevTouched(n),h!==c&&(d=c.nextTouched(n),h===d&&n.setRelative(c,c,n.distance(h,h,!1,!0),n,!0),n.interpolate(c,h,d,n)))}function Lf(n,i){let r=i.stack,o=n?i.rp1:i.rp2,c=(n?i.z0:i.z1)[o],h=i.fv,d=i.pv,g=i.loop,y=i.z2;for(;g--;){let b=r.pop(),_=y[b],P=d.distance(c,c,!1,!0);h.setRelative(_,_,P,d),h.touch(_)}i.loop=1}function Pf(n,i){let r=i.stack,o=n?i.rp1:i.rp2,c=(n?i.z0:i.z1)[o],h=i.fv,d=i.pv,g=r.pop(),y=i.z2[i.contours[g]],b=y,_=d.distance(c,c,!1,!0);do b!==c&&h.setRelative(b,b,_,d),b=b.nextPointOnContour;while(b!==y)}function Df(n,i){let r=i.stack,o=n?i.rp1:i.rp2,c=(n?i.z0:i.z1)[o],h=i.fv,d=i.pv,g=r.pop(),y;switch(g){case 0:y=i.tZone;break;case 1:y=i.gZone;break;default:throw new Error("Invalid zone")}let b,_=d.distance(c,c,!1,!0),P=y.length-2;for(let D=0;D<P;D++)b=y[D],h.setRelative(b,b,_,d)}function N0(n){let i=n.stack,r=n.loop,o=n.fv,c=i.pop()/64,h=n.z2;for(;r--;){let d=i.pop(),g=h[d];o.setRelative(g,g,c),o.touch(g)}n.loop=1}function F0(n){let i=n.stack,r=n.rp1,o=n.rp2,c=n.loop,h=n.z0[r],d=n.z1[o],g=n.fv,y=n.dpv,b=n.z2;for(;c--;){let _=i.pop(),P=b[_];g.interpolate(P,h,d,y),g.touch(P)}n.loop=1}function Uf(n,i){let r=i.stack,o=r.pop()/64,c=r.pop(),h=i.z1[c],d=i.z0[i.rp0],g=i.fv,y=i.pv;g.setRelative(h,d,o,y),g.touch(h),i.rp1=i.rp0,i.rp2=c,n&&(i.rp0=c)}function k0(n){let i=n.stack,r=n.rp0,o=n.z0[r],c=n.loop,h=n.fv,d=n.pv,g=n.z1;for(;c--;){let y=i.pop(),b=g[y];h.setRelative(b,o,0,d),h.touch(b)}n.loop=1}function B0(n){n.round=n0}function Of(n,i){let r=i.stack,o=r.pop(),c=r.pop(),h=i.z0[c],d=i.fv,g=i.pv,y=i.cvt[o],b=g.distance(h,Hr);n&&(Math.abs(b-y)<i.cvCutIn&&(b=y),b=i.round(b)),d.setRelative(h,Hr,b,g),i.zp0===0&&(h.xo=h.x,h.yo=h.y),d.touch(h),i.rp0=i.rp1=c}function z0(n){let i=n.prog,r=n.ip,o=n.stack,c=i[++r];for(let h=0;h<c;h++)o.push(i[++r]);n.ip=r}function G0(n){let i=n.ip,r=n.prog,o=n.stack,c=r[++i];for(let h=0;h<c;h++){let d=r[++i]<<8|r[++i];d&32768&&(d=-((d^65535)+1)),o.push(d)}n.ip=i}function V0(n){let i=n.stack,r=n.store;r||(r=n.store=[]);let o=i.pop(),c=i.pop();r[c]=o}function H0(n){let i=n.stack,r=n.store,o=i.pop(),c=r&&r[o]||0;i.push(c)}function W0(n){let i=n.stack,r=i.pop(),o=i.pop();n.cvt[o]=r/64}function X0(n){let i=n.stack,r=i.pop();i.push(n.cvt[r]*64)}function Nf(n,i){let r=i.stack,o=r.pop(),c=i.z2[o];r.push(i.dpv.distance(c,Hr,n,!1)*64)}function Ff(n,i){let r=i.stack,o=r.pop(),c=r.pop(),h=i.z1[o],d=i.z0[c],g=i.dpv.distance(d,h,n,n);i.stack.push(Math.round(g*64))}function q0(n){n.stack.push(n.ppem)}function Y0(n){n.autoFlip=!0}function Z0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o<r?1:0)}function $0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o<=r?1:0)}function J0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o>r?1:0)}function K0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o>=r?1:0)}function j0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(r===o?1:0)}function Q0(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(r!==o?1:0)}function ex(n){let i=n.stack,r=i.pop();i.push(Math.trunc(r)&1?1:0)}function tx(n){let i=n.stack,r=i.pop();i.push(Math.trunc(r)&1?0:1)}function nx(n){let i=n.stack.pop(),r;i||Mf(n,!0)}function ix(n){}function sx(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(r&&o?1:0)}function rx(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(r||o?1:0)}function ax(n){let i=n.stack,r=i.pop();i.push(r?0:1)}function Hc(n,i){let r=i.stack,o=r.pop(),c=i.fv,h=i.pv,d=i.ppem,g=i.deltaBase+(n-1)*16,y=i.deltaShift,b=i.z0;for(let _=0;_<o;_++){let P=r.pop(),D=r.pop();if(g+((D&240)>>4)!==d)continue;let z=(D&15)-8;z>=0&&z++;let q=b[P];c.setRelative(q,q,z*y,h)}}function ox(n){let r=n.stack.pop();n.deltaBase=r}function lx(n){let r=n.stack.pop();n.deltaShift=Math.pow(.5,r)}function cx(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o+r)}function ux(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o-r)}function hx(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o*64/r)}function fx(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(o*r/64)}function dx(n){let i=n.stack,r=i.pop();i.push(Math.abs(r))}function px(n){let i=n.stack,r=i.pop();i.push(-r)}function mx(n){let i=n.stack,r=i.pop();i.push(Math.floor(r/64)*64)}function gx(n){let i=n.stack,r=i.pop();i.push(Math.ceil(r/64)*64)}function oo(n,i){let r=i.stack,o=r.pop();r.push(i.round(o/64)*64)}function xx(n){let i=n.stack,r=i.pop(),o=i.pop();n.cvt[o]=r*n.ppem/n.font.unitsPerEm}function Wc(n,i){let r=i.stack,o=r.pop(),c=i.ppem,h=i.deltaBase+(n-1)*16,d=i.deltaShift;for(let g=0;g<o;g++){let y=r.pop(),b=r.pop();if(h+((b&240)>>4)!==c)continue;let P=(b&15)-8;P>=0&&P++;let D=P*d;i.cvt[y]+=D}}function yx(n){let i=n.stack.pop();n.round=bf;let r;switch(i&192){case 0:r=.5;break;case 64:r=1;break;case 128:r=2;break;default:throw new Error("invalid SROUND value")}switch(n.srPeriod=r,i&48){case 0:n.srPhase=0;break;case 16:n.srPhase=.25*r;break;case 32:n.srPhase=.5*r;break;case 48:n.srPhase=.75*r;break;default:throw new Error("invalid SROUND value")}i&=15,i===0?n.srThreshold=0:n.srThreshold=(i/8-.5)*r}function vx(n){let i=n.stack.pop();n.round=bf;let r;switch(i&192){case 0:r=Math.sqrt(2)/2;break;case 64:r=Math.sqrt(2);break;case 128:r=2*Math.sqrt(2);break;default:throw new Error("invalid S45ROUND value")}switch(n.srPeriod=r,i&48){case 0:n.srPhase=0;break;case 16:n.srPhase=.25*r;break;case 32:n.srPhase=.5*r;break;case 48:n.srPhase=.75*r;break;default:throw new Error("invalid S45ROUND value")}i&=15,i===0?n.srThreshold=0:n.srThreshold=(i/8-.5)*r}function _x(n){n.round=t0}function Sx(n){n.round=s0}function bx(n){n.round=r0}function Mx(n){let i=n.stack.pop()}function kf(n,i){let r=i.stack,o=r.pop(),c=r.pop(),h=i.z2[o],d=i.z1[c],g,y;n?(g=h.y-d.y,y=d.x-h.x):(g=d.x-h.x,y=d.y-h.y),i.dpv=Vr(g,y)}function Tx(n){let i=n.stack,r=i.pop(),o=0;r&1&&(o=35),r&32&&(o|=4096),i.push(o)}function Ex(n){let i=n.stack,r=i.pop(),o=i.pop(),c=i.pop();i.push(o),i.push(r),i.push(c)}function Ax(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(Math.max(o,r))}function wx(n){let i=n.stack,r=i.pop(),o=i.pop();i.push(Math.min(o,r))}function Cx(n){let i=n.stack.pop()}function Rx(n){let i=n.stack.pop(),r=n.stack.pop();switch(i){case 1:n.inhibitGridFit=!!r;return;case 2:n.ignoreCvt=!!r;return;default:throw new Error("invalid INSTCTRL[] selector")}}function es(n,i){let r=i.stack,o=i.prog,c=i.ip;for(let h=0;h<n;h++)r.push(o[++c]);i.ip=c}function ts(n,i){let r=i.ip,o=i.prog,c=i.stack;for(let h=0;h<n;h++){let d=o[++r]<<8|o[++r];d&32768&&(d=-((d^65535)+1)),c.push(d)}i.ip=r}function Qe(n,i,r,o,c,h){let d=h.stack,g=n&&d.pop(),y=d.pop(),b=h.rp0,_=h.z0[b],P=h.z1[y],D=h.minDis,$=h.fv,z=h.dpv,q,ue,Te,Fe;ue=q=z.distance(P,_,!0,!0),Te=ue>=0?1:-1,ue=Math.abs(ue),n&&(Fe=h.cvt[g],o&&Math.abs(ue-Fe)<h.cvCutIn&&(ue=Fe)),r&&ue<D&&(ue=D),o&&(ue=h.round(ue)),$.setRelative(P,_,Te*ue,z),$.touch(P),h.rp1=h.rp0,h.rp2=y,i&&(h.rp0=y)}yf=[Tf.bind(void 0,Ni),Tf.bind(void 0,Si),Ef.bind(void 0,Ni),Ef.bind(void 0,Si),Af.bind(void 0,Ni),Af.bind(void 0,Si),wf.bind(void 0,0),wf.bind(void 0,1),Cf.bind(void 0,0),Cf.bind(void 0,1),o0,l0,c0,u0,h0,f0,d0,p0,m0,g0,x0,y0,v0,_0,S0,b0,M0,T0,E0,A0,void 0,void 0,w0,Vc,C0,R0,I0,D0,U0,void 0,void 0,void 0,L0,P0,O0,void 0,Rf.bind(void 0,0),Rf.bind(void 0,1),If.bind(void 0,Ni),If.bind(void 0,Si),Lf.bind(void 0,0),Lf.bind(void 0,1),Pf.bind(void 0,0),Pf.bind(void 0,1),Df.bind(void 0,0),Df.bind(void 0,1),N0,F0,Uf.bind(void 0,0),Uf.bind(void 0,1),k0,B0,Of.bind(void 0,0),Of.bind(void 0,1),z0,G0,V0,H0,W0,X0,Nf.bind(void 0,0),Nf.bind(void 0,1),void 0,Ff.bind(void 0,0),Ff.bind(void 0,1),q0,void 0,Y0,void 0,void 0,Z0,$0,J0,K0,j0,Q0,ex,tx,nx,ix,sx,rx,ax,Hc.bind(void 0,1),ox,lx,cx,ux,hx,fx,dx,px,mx,gx,oo.bind(void 0,0),oo.bind(void 0,1),oo.bind(void 0,2),oo.bind(void 0,3),void 0,void 0,void 0,void 0,xx,Hc.bind(void 0,2),Hc.bind(void 0,3),Wc.bind(void 0,1),Wc.bind(void 0,2),Wc.bind(void 0,3),yx,vx,void 0,void 0,_x,void 0,Sx,bx,Vc,Vc,void 0,void 0,void 0,void 0,void 0,Mx,kf.bind(void 0,0),kf.bind(void 0,1),Tx,void 0,Ex,Ax,wx,Cx,Rx,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,es.bind(void 0,1),es.bind(void 0,2),es.bind(void 0,3),es.bind(void 0,4),es.bind(void 0,5),es.bind(void 0,6),es.bind(void 0,7),es.bind(void 0,8),ts.bind(void 0,1),ts.bind(void 0,2),ts.bind(void 0,3),ts.bind(void 0,4),ts.bind(void 0,5),ts.bind(void 0,6),ts.bind(void 0,7),ts.bind(void 0,8),Qe.bind(void 0,0,0,0,0,0),Qe.bind(void 0,0,0,0,0,1),Qe.bind(void 0,0,0,0,0,2),Qe.bind(void 0,0,0,0,0,3),Qe.bind(void 0,0,0,0,1,0),Qe.bind(void 0,0,0,0,1,1),Qe.bind(void 0,0,0,0,1,2),Qe.bind(void 0,0,0,0,1,3),Qe.bind(void 0,0,0,1,0,0),Qe.bind(void 0,0,0,1,0,1),Qe.bind(void 0,0,0,1,0,2),Qe.bind(void 0,0,0,1,0,3),Qe.bind(void 0,0,0,1,1,0),Qe.bind(void 0,0,0,1,1,1),Qe.bind(void 0,0,0,1,1,2),Qe.bind(void 0,0,0,1,1,3),Qe.bind(void 0,0,1,0,0,0),Qe.bind(void 0,0,1,0,0,1),Qe.bind(void 0,0,1,0,0,2),Qe.bind(void 0,0,1,0,0,3),Qe.bind(void 0,0,1,0,1,0),Qe.bind(void 0,0,1,0,1,1),Qe.bind(void 0,0,1,0,1,2),Qe.bind(void 0,0,1,0,1,3),Qe.bind(void 0,0,1,1,0,0),Qe.bind(void 0,0,1,1,0,1),Qe.bind(void 0,0,1,1,0,2),Qe.bind(void 0,0,1,1,0,3),Qe.bind(void 0,0,1,1,1,0),Qe.bind(void 0,0,1,1,1,1),Qe.bind(void 0,0,1,1,1,2),Qe.bind(void 0,0,1,1,1,3),Qe.bind(void 0,1,0,0,0,0),Qe.bind(void 0,1,0,0,0,1),Qe.bind(void 0,1,0,0,0,2),Qe.bind(void 0,1,0,0,0,3),Qe.bind(void 0,1,0,0,1,0),Qe.bind(void 0,1,0,0,1,1),Qe.bind(void 0,1,0,0,1,2),Qe.bind(void 0,1,0,0,1,3),Qe.bind(void 0,1,0,1,0,0),Qe.bind(void 0,1,0,1,0,1),Qe.bind(void 0,1,0,1,0,2),Qe.bind(void 0,1,0,1,0,3),Qe.bind(void 0,1,0,1,1,0),Qe.bind(void 0,1,0,1,1,1),Qe.bind(void 0,1,0,1,1,2),Qe.bind(void 0,1,0,1,1,3),Qe.bind(void 0,1,1,0,0,0),Qe.bind(void 0,1,1,0,0,1),Qe.bind(void 0,1,1,0,0,2),Qe.bind(void 0,1,1,0,0,3),Qe.bind(void 0,1,1,0,1,0),Qe.bind(void 0,1,1,0,1,1),Qe.bind(void 0,1,1,0,1,2),Qe.bind(void 0,1,1,0,1,3),Qe.bind(void 0,1,1,1,0,0),Qe.bind(void 0,1,1,1,0,1),Qe.bind(void 0,1,1,1,0,2),Qe.bind(void 0,1,1,1,0,3),Qe.bind(void 0,1,1,1,1,0),Qe.bind(void 0,1,1,1,1,1),Qe.bind(void 0,1,1,1,1,2),Qe.bind(void 0,1,1,1,1,3)];var Ix=_f;function Zs(n){this.char=n,this.state={},this.activeState=null}function Xc(n,i,r){this.contextName=r,this.startIndex=n,this.endOffset=i}function Lx(n,i,r){this.contextName=n,this.openRange=null,this.ranges=[],this.checkStart=i,this.checkEnd=r}function bn(n,i){this.context=n,this.index=i,this.length=n.length,this.current=n[i],this.backtrack=n.slice(0,i),this.lookahead=n.slice(i+1)}function lo(n){this.eventId=n,this.subscribers=[]}function Px(n){let i=["start","end","next","newToken","contextStart","contextEnd","insertToken","removeToken","removeRange","replaceToken","replaceRange","composeRUD","updateContextsRanges"];for(let o=0;o<i.length;o++){let c=i[o];Object.defineProperty(this.events,c,{value:new lo(c)})}if(n)for(let o=0;o<i.length;o++){let c=i[o],h=n[c];typeof h=="function"&&this.events[c].subscribe(h)}let r=["insertToken","removeToken","removeRange","replaceToken","replaceRange","composeRUD"];for(let o=0;o<r.length;o++){let c=r[o];this.events[c].subscribe(this.updateContextsRanges)}}function en(n){this.tokens=[],this.registeredContexts={},this.contextCheckers=[],this.events={},this.registeredModifiers=[],Px.call(this,n)}Zs.prototype.setState=function(n,i){return this.state[n]=i,this.activeState={key:n,value:this.state[n]},this.activeState},Zs.prototype.getState=function(n){return this.state[n]||null},en.prototype.inboundIndex=function(n){return n>=0&&n<this.tokens.length},en.prototype.composeRUD=function(n){let r=n.map(c=>this[c[0]].apply(this,c.slice(1).concat(!0))),o=c=>typeof c=="object"&&Object.prototype.hasOwnProperty.call(c,"FAIL");if(r.every(o))return{FAIL:"composeRUD: one or more operations hasn't completed successfully",report:r.filter(o)};this.dispatch("composeRUD",[r.filter(c=>!o(c))])},en.prototype.replaceRange=function(n,i,r,o){i=i!==null?i:this.tokens.length;let c=r.every(h=>h instanceof Zs);if(!isNaN(n)&&this.inboundIndex(n)&&c){let h=this.tokens.splice.apply(this.tokens,[n,i].concat(r));return o||this.dispatch("replaceToken",[n,i,r]),[h,r]}else return{FAIL:"replaceRange: invalid tokens or startIndex."}},en.prototype.replaceToken=function(n,i,r){if(!isNaN(n)&&this.inboundIndex(n)&&i instanceof Zs){let o=this.tokens.splice(n,1,i);return r||this.dispatch("replaceToken",[n,i]),[o[0],i]}else return{FAIL:"replaceToken: invalid token or index."}},en.prototype.removeRange=function(n,i,r){i=isNaN(i)?this.tokens.length:i;let o=this.tokens.splice(n,i);return r||this.dispatch("removeRange",[o,n,i]),o},en.prototype.removeToken=function(n,i){if(!isNaN(n)&&this.inboundIndex(n)){let r=this.tokens.splice(n,1);return i||this.dispatch("removeToken",[r,n]),r}else return{FAIL:"removeToken: invalid token index."}},en.prototype.insertToken=function(n,i,r){return n.every(c=>c instanceof Zs)?(this.tokens.splice.apply(this.tokens,[i,0].concat(n)),r||this.dispatch("insertToken",[n,i]),n):{FAIL:"insertToken: invalid token(s)."}},en.prototype.registerModifier=function(n,i,r){this.events.newToken.subscribe(function(o,c){let h=[o,c],d=i===null||i.apply(this,h)===!0,g=[o,c];if(d){let y=r.apply(this,g);o.setState(n,y)}}),this.registeredModifiers.push(n)},lo.prototype.subscribe=function(n){return typeof n=="function"?this.subscribers.push(n)-1:{FAIL:`invalid '${this.eventId}' event handler`}},lo.prototype.unsubscribe=function(n){this.subscribers.splice(n,1)},bn.prototype.setCurrentIndex=function(n){this.index=n,this.current=this.context[n],this.backtrack=this.context.slice(0,n),this.lookahead=this.context.slice(n+1)},bn.prototype.get=function(n){switch(!0){case n===0:return this.current;case(n<0&&Math.abs(n)<=this.backtrack.length):return this.backtrack.slice(n)[0];case(n>0&&n<=this.lookahead.length):return this.lookahead[n-1];default:return null}},en.prototype.rangeToText=function(n){if(n instanceof Xc)return this.getRangeTokens(n).map(i=>i.char).join("")},en.prototype.getText=function(){return this.tokens.map(n=>n.char).join("")},en.prototype.getContext=function(n){let i=this.registeredContexts[n];return i||null},en.prototype.on=function(n,i){let r=this.events[n];return r?r.subscribe(i):null},en.prototype.dispatch=function(n,i){let r=this.events[n];if(r instanceof lo)for(let o=0;o<r.subscribers.length;o++)r.subscribers[o].apply(this,i||[])},en.prototype.registerContextChecker=function(n,i,r){if(this.getContext(n))return{FAIL:`context name '${n}' is already registered.`};if(typeof i!="function")return{FAIL:"missing context start check."};if(typeof r!="function")return{FAIL:"missing context end check."};let o=new Lx(n,i,r);return this.registeredContexts[n]=o,this.contextCheckers.push(o),o},en.prototype.getRangeTokens=function(n){let i=n.startIndex+n.endOffset;return[].concat(this.tokens.slice(n.startIndex,i))},en.prototype.getContextRanges=function(n){let i=this.getContext(n);return i?i.ranges:{FAIL:`context checker '${n}' is not registered.`}},en.prototype.resetContextsRanges=function(){let n=this.registeredContexts;for(let i in n)if(Object.prototype.hasOwnProperty.call(n,i)){let r=n[i];r.ranges=[]}},en.prototype.updateContextsRanges=function(){this.resetContextsRanges();let n=this.tokens.map(i=>i.char);for(let i=0;i<n.length;i++){let r=new bn(n,i);this.runContextCheck(r)}this.dispatch("updateContextsRanges",[this.registeredContexts])},en.prototype.setEndOffset=function(n,i){let r=this.getContext(i).openRange.startIndex,o=new Xc(r,n,i),c=this.getContext(i).ranges;return o.rangeId=`${i}.${c.length}`,c.push(o),this.getContext(i).openRange=null,o},en.prototype.runContextCheck=function(n){let i=n.index;for(let r=0;r<this.contextCheckers.length;r++){let o=this.contextCheckers[r],c=o.contextName,h=this.getContext(c).openRange;if(!h&&o.checkStart(n)&&(h=new Xc(i,null,c),this.getContext(c).openRange=h,this.dispatch("contextStart",[c,i])),h&&o.checkEnd(n)){let d=i-h.startIndex+1,g=this.setEndOffset(d,c);this.dispatch("contextEnd",[c,g])}}},en.prototype.tokenize=function(n){this.tokens=[],this.resetContextsRanges();let i=Array.from(n);this.dispatch("start");for(let r=0;r<i.length;r++){let o=i[r],c=new bn(i,r);this.dispatch("next",[c]),this.runContextCheck(c);let h=new Zs(o);this.tokens.push(h),this.dispatch("newToken",[h,c])}return this.dispatch("end",[this.tokens]),this.tokens};var Dx=en;function ns(n){return/[\u0600-\u065F\u066A-\u06D2\u06FA-\u06FF]/.test(n)}function Bf(n){return/[\u0630\u0690\u0621\u0631\u0661\u0671\u0622\u0632\u0672\u0692\u06C2\u0623\u0673\u0693\u06C3\u0624\u0694\u06C4\u0625\u0675\u0695\u06C5\u06E5\u0676\u0696\u06C6\u0627\u0677\u0697\u06C7\u0648\u0688\u0698\u06C8\u0689\u0699\u06C9\u068A\u06CA\u066B\u068B\u06CB\u068C\u068D\u06CD\u06FD\u068E\u06EE\u06FE\u062F\u068F\u06CF\u06EF]/.test(n)}function is(n){return/[\u0600-\u0605\u060C-\u060E\u0610-\u061B\u061E\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/.test(n)}function co(n){return/[\u0E00-\u0E7F]/.test(n)}function uo(n){return/[A-z]/.test(n)}function Ux(n){return/\s/.test(n)}function Fn(n){this.font=n,this.features={}}function ss(n){this.id=n.id,this.tag=n.tag,this.substitution=n.substitution}function ai(n,i){if(!n)return-1;switch(i.format){case 1:return i.glyphs.indexOf(n);case 2:{let r=i.ranges;for(let o=0;o<r.length;o++){let c=r[o];if(n>=c.start&&n<=c.end){let h=n-c.start;return c.index+h}}break}default:return-1}return-1}function Ox(n,i){return ai(n,i.coverage)===-1?null:n+i.deltaGlyphId}function Nx(n,i){let r=ai(n,i.coverage);return r===-1?null:i.substitute[r]}function qc(n,i){let r=[];for(let o=0;o<n.length;o++){let c=n[o],h=i.current;h=Array.isArray(h)?h[0]:h;let d=ai(h,c);d!==-1&&r.push(d)}return r.length!==n.length?-1:r}function Fx(n,i){let r=i.inputCoverage.length+i.lookaheadCoverage.length+i.backtrackCoverage.length;if(n.context.length<r)return[];let o=qc(i.inputCoverage,n);if(o===-1)return[];let c=i.inputCoverage.length-1;if(n.lookahead.length<i.lookaheadCoverage.length)return[];let h=n.lookahead.slice(c);for(;h.length&&is(h[0].char);)h.shift();let d=new bn(h,0),g=qc(i.lookaheadCoverage,d),y=[].concat(n.backtrack);for(y.reverse();y.length&&is(y[0].char);)y.shift();if(y.length<i.backtrackCoverage.length)return[];let b=new bn(y,0),_=qc(i.backtrackCoverage,b),P=o.length===i.inputCoverage.length&&g.length===i.lookaheadCoverage.length&&_.length===i.backtrackCoverage.length,D=[];if(P)for(let $=0;$<i.lookupRecords.length;$++){let z=i.lookupRecords[$],q=z.lookupListIndex,ue=this.getLookupByIndex(q);for(let Te=0;Te<ue.subtables.length;Te++){let Fe=ue.subtables[Te],at,bt=this.getSubstitutionType(ue,Fe);if(bt==="71"?(bt=this.getSubstitutionType(Fe,Fe.extension),at=this.getLookupMethod(Fe,Fe.extension),Fe=Fe.extension):at=this.getLookupMethod(ue,Fe),bt==="12"){let Ot=n.get(z.sequenceIndex),Gt=at(Ot);Gt&&D.push(Gt)}else if(bt==="21"){let Ot=n.get(z.sequenceIndex),Gt=at(Ot);Gt&&D.push(Gt)}else throw new Error(`Substitution type ${bt} is not supported in chaining substitution`)}}return D}function $s(n,i,r){return i?n.font.substitution.getGlyphClass(i,r):0}function Yc(n,i,r){if(n.length<i.length)return!1;for(let o=0;o<i.length;o++)if(r(n[o])!==i[o])return!1;return!0}function Zc(n,i,r){if(!Yc(n.lookahead,i.input,r.input))return!1;if(i.backtrack&&i.backtrack.length){let o=[].concat(n.backtrack).reverse();if(!Yc(o,i.backtrack,r.backtrack))return!1}if(i.lookahead&&i.lookahead.length){let o=n.lookahead.slice(i.input.length);if(!Yc(o,i.lookahead,r.lookahead))return!1}return!0}function $c(n,i){let r=[].concat(n);for(let o=0;o<i.length;o++){let{sequenceIndex:c,lookupListIndex:h}=i[o],d=this.getLookupByIndex(h);for(let g=0;g<d.subtables.length;g++){let y=d.subtables[g],b=this.getSubstitutionType(d,y),_;if(b==="71"?(b=this.getSubstitutionType(y,y.extension),_=this.getLookupMethod(y,y.extension),y=y.extension):_=this.getLookupMethod(d,y),b!=="11"&&b!=="12"&&b!=="21")throw new Error(`Substitution type ${b} is not supported in context substitution`);let P=r[c];if(typeof P!="number")break;let D=_(P);if(D!=null){r[c]=D;break}}}return r}function kx(n,i){let r=n.current,o=ai(r,i.coverage);if(o===-1)return[];let c=i.chainRuleSets[o];if(!c)return[];let h=g=>g,d={input:h,backtrack:h,lookahead:h};for(let g=0;g<c.length;g++){let y=c[g];if(!Zc(n,y,d))continue;let b=[r].concat(y.input);return $c.call(this,b,y.lookupRecords)}return[]}function Bx(n,i){let r=n.current;if(ai(r,i.coverage)===-1)return[];let o=i.chainClassSet[$s(this,i.inputClassDef,r)];if(!o)return[];let c={input:h=>$s(this,i.inputClassDef,h),backtrack:h=>$s(this,i.backtrackClassDef,h),lookahead:h=>$s(this,i.lookaheadClassDef,h)};for(let h=0;h<o.length;h++){let d=o[h];if(!Zc(n,d,c))continue;let g=[r].concat(n.lookahead.slice(0,d.input.length));return $c.call(this,g,d.lookupRecords)}return[]}function zx(n,i){let r=n.current,o=ai(r,i.coverage);if(o===-1)return null;let c,h=i.ligatureSets[o];for(let d=0;d<h.length;d++){c=h[d];for(let g=0;g<c.components.length;g++){let y=n.lookahead[g],b=c.components[g];if(y!==b)break;if(g===c.components.length-1)return c}}return null}function Gx(n,i){let r=n.current;if(ai(r,i.coverage)===-1)return null;for(let c of i.ruleSets)for(let h of c){let d=!0;for(let g=0;g<h.input.length;g++)if(n.lookahead[g]!==h.input[g]){d=!1;break}if(d){let g=[];g.push(r);for(let b=0;b<h.input.length;b++)g.push(h.input[b]);let y=(b,_)=>{let{lookupListIndex:P,sequenceIndex:D}=_,{subtables:$}=this.getLookupByIndex(P);for(let z of $)ai(b[D],z.coverage)!==-1&&(b[D]=z.deltaGlyphId)};for(let b=0;b<h.lookupRecords.length;b++){let _=h.lookupRecords[b];y(g,_)}return g}}return null}function Vx(n,i){let r=n.current;if(ai(r,i.coverage)===-1)return[];let o=i.classSets[$s(this,i.classDef,r)];if(!o)return[];let c={input:h=>$s(this,i.classDef,h)};for(let h=0;h<o.length;h++){let d=o[h];if(!Zc(n,{input:d.classes},c))continue;let g=[r].concat(n.lookahead.slice(0,d.classes.length));return $c.call(this,g,d.lookupRecords)}return[]}function Hx(n,i){if(n.context.length<i.coverages.length)return[];for(let o=0;o<i.coverages.length;o++){let c=n.get(o);if(c=Array.isArray(c)?c[0]:c,ai(c,i.coverages[o])===-1)return[]}let r=[];for(let o=0;o<i.lookupRecords.length;o++){let c=i.lookupRecords[o],h=c.lookupListIndex,d=this.getLookupByIndex(h);for(let g=0;g<d.subtables.length;g++){let y=d.subtables[g],b,_=this.getSubstitutionType(d,y);if(_==="71"?(_=this.getSubstitutionType(y,y.extension),b=this.getLookupMethod(y,y.extension),y=y.extension):b=this.getLookupMethod(d,y),_==="12"){let P=n.get(c.sequenceIndex),D=b(P);D&&r.push(D)}else if(_==="21"){let P=n.get(c.sequenceIndex),D=b(P);D&&r.push(D)}}}return r}function Wx(n,i){let r=ai(n,i.coverage);return r===-1?null:i.sequences[r]}Fn.prototype.getDefaultScriptFeaturesIndexes=function(){let n=this.font.tables.gsub.scripts;for(let i=0;i<n.length;i++){let r=n[i];if(r.tag==="DFLT")return r.script.defaultLangSys.featureIndexes}return[]},Fn.prototype.getScriptFeaturesIndexes=function(n){if(!this.font.tables.gsub)return[];if(!n)return this.getDefaultScriptFeaturesIndexes();let r=this.font.tables.gsub.scripts;for(let o=0;o<r.length;o++){let c=r[o];if(c.tag===n&&c.script.defaultLangSys)return c.script.defaultLangSys.featureIndexes;{let h=c.langSysRecords;if(h)for(let d=0;d<h.length;d++){let g=h[d];if(g.tag===n)return g.langSys.featureIndexes}}}return this.getDefaultScriptFeaturesIndexes()},Fn.prototype.mapTagsToFeatures=function(n,i){let r={};for(let o=0;o<n.length;o++){let c=n[o].tag,h=n[o].feature;r[c]=h}this.features[i].tags=r},Fn.prototype.getScriptFeatures=function(n){let i=this.features[n];if(Object.prototype.hasOwnProperty.call(this.features,n))return i;let r=this.getScriptFeaturesIndexes(n);if(!r)return null;let o=this.font.tables.gsub;return i=r.map(c=>o.features[c]),this.features[n]=i,this.mapTagsToFeatures(i,n),i},Fn.prototype.getSubstitutionType=function(n,i){let r=n.lookupType.toString(),o=i.substFormat.toString();return r+o},Fn.prototype.getLookupMethod=function(n,i){let r=this.getSubstitutionType(n,i);switch(r){case"11":return o=>Ox.apply(this,[o,i]);case"12":return o=>Nx.apply(this,[o,i]);case"61":return o=>kx.apply(this,[o,i]);case"62":return o=>Bx.apply(this,[o,i]);case"63":return o=>Fx.apply(this,[o,i]);case"41":return o=>zx.apply(this,[o,i]);case"21":return o=>Wx.apply(this,[o,i]);case"51":return o=>Gx.apply(this,[o,i]);case"52":return o=>Vx.apply(this,[o,i]);case"53":return o=>Hx.apply(this,[o,i]);default:throw new Error(`substitutionType : ${r} lookupType: ${n.lookupType} - substFormat: ${i.substFormat} is not yet supported`)}},Fn.prototype.lookupFeature=function(n){let i=n.contextParams,r=i.index,o=this.getFeature({tag:n.tag,script:n.script});if(!o)return new Error(`font '${(this.font.names.unicode||this.font.names.windows||this.font.names.macintosh).fullName.en}' doesn't support feature '${n.tag}' for script '${n.script}'.`);let c=this.getFeatureLookups(o),h=[].concat(i.context);for(let d=0;d<c.length;d++){let g=c[d],y=this.getLookupSubtables(g);for(let b=0;b<y.length;b++){let _=y[b],P=this.getSubstitutionType(g,_),D;P==="71"?(P=this.getSubstitutionType(_,_.extension),D=this.getLookupMethod(_,_.extension),_=_.extension):D=this.getLookupMethod(g,_);let $;switch(P){case"11":$=D(i.current),$&&h.splice(r,1,new ss({id:11,tag:n.tag,substitution:$}));break;case"12":$=D(i.current),$&&h.splice(r,1,new ss({id:12,tag:n.tag,substitution:$}));break;case"63":$=D(i),Array.isArray($)&&$.length&&h.splice(r,1,new ss({id:63,tag:n.tag,substitution:$}));break;case"41":$=D(i),$&&h.splice(r,1,new ss({id:41,tag:n.tag,substitution:$}));break;case"21":$=D(i.current),$&&h.splice(r,1,new ss({id:21,tag:n.tag,substitution:$}));break;case"51":case"52":case"53":case"61":case"62":$=D(i),Array.isArray($)&&$.length&&h.splice(r,1,new ss({id:parseInt(P),tag:n.tag,substitution:$}));break}i=new bn(h,r),!(Array.isArray($)&&!$.length)&&($=null)}}return h.length?h:null},Fn.prototype.supports=function(n){if(!n.script)return!1;this.getScriptFeatures(n.script);let i=Object.prototype.hasOwnProperty.call(this.features,n.script);if(!n.tag)return i;let r=this.features[n.script].some(o=>o.tag===n.tag);return i&&r},Fn.prototype.getLookupSubtables=function(n){return n.subtables||null},Fn.prototype.getLookupByIndex=function(n){return this.font.tables.gsub.lookups[n]||null},Fn.prototype.getFeatureLookups=function(n){return n.lookupListIndexes.map(this.getLookupByIndex.bind(this))},Fn.prototype.getFeature=function(i){if(!this.font)return{FAIL:"No font was found"};Object.prototype.hasOwnProperty.call(this.features,i.script)||this.getScriptFeatures(i.script);let r=this.features[i.script];return r?r.tags[i.tag]?this.features[i.script].tags[i.tag]:null:{FAIL:`No feature for script ${i.script}`}};var Xx=Fn;function qx(n){let i=n.current,r=n.get(-1);return r===null&&ns(i)||!ns(r)&&ns(i)}function Yx(n){let i=n.get(1);return i===null||!ns(i)}var Zx={startCheck:qx,endCheck:Yx};function $x(n){let i=n.current,r=n.get(-1);return(ns(i)||is(i))&&!ns(r)}function Jx(n){let i=n.get(1);switch(!0){case i===null:return!0;case(!ns(i)&&!is(i)):{let r=Ux(i);if(!r)return!0;if(r){let o=!1;if(o=n.lookahead.some(c=>ns(c)||is(c)),!o)return!0}break}default:return!1}}var Kx={startCheck:$x,endCheck:Jx};function jx(n,i,r){i[r].setState(n.tag,n.substitution)}function Qx(n,i,r){i[r].setState(n.tag,n.substitution)}function Js(n,i,r){for(let o=0;o<n.substitution.length;o++){let c=n.substitution[o],h=i[r+o];if(Array.isArray(c)){c.length?h.setState(n.tag,c[0]):h.setState("deleted",!0);continue}h.setState(n.tag,c)}}function ey(n,i,r){let o=i[r];o.setState(n.tag,n.substitution.ligGlyph);let c=n.substitution.components.length;for(let h=0;h<c;h++)o=i[r+h+1],o.setState("deleted",!0)}var zf={11:jx,12:Qx,63:Js,41:ey,51:Js,52:Js,53:Js,61:Js,62:Js};function ty(n,i,r){n instanceof ss&&zf[n.id]&&zf[n.id](n,i,r)}var Es=ty;function ny(n){let i=[].concat(n.backtrack);for(let r=i.length-1;r>=0;r--){let o=i[r],c=Bf(o),h=is(o);if(!c&&!h)return!0;if(c)return!1}return!1}function iy(n){if(Bf(n.current))return!1;for(let i=0;i<n.lookahead.length;i++){let r=n.lookahead[i];if(!is(r))return!0}return!1}function sy(n){let i="arab",r=this.featuresTags[i],o=this.tokenizer.getRangeTokens(n);if(o.length===1)return;let c=new bn(o.map(d=>d.getState("glyphIndex")),0),h=new bn(o.map(d=>d.char),0);for(let d=0;d<o.length;d++){let g=o[d];if(is(g.char))continue;c.setCurrentIndex(d),h.setCurrentIndex(d);let y=0;ny(h)&&(y|=1),iy(h)&&(y|=2);let b;switch(y){case 1:b="fina";break;case 2:b="init";break;case 3:b="medi";break}if(r.indexOf(b)===-1)continue;let _=this.query.lookupFeature({tag:b,script:i,contextParams:c});if(_ instanceof Error){console.info(_.message);continue}for(let P=0;P<_.length;P++){let D=_[P];D instanceof ss&&(Es(D,o,P),c.context[P]=D.substitution)}}}var ry=sy;function Gf(n,i){let r=n.map(o=>o.activeState.value);return new bn(r,i||0)}function ay(n){let i="arab",r=this.tokenizer.getRangeTokens(n),o=Gf(r);for(let c=0;c<o.context.length;c++){o.setCurrentIndex(c);let h=this.query.lookupFeature({tag:"rlig",script:i,contextParams:o});if(h.length){for(let d=0;d<h.length;d++){let g=h[d];Es(g,r,c)}o=Gf(r)}}}var oy=ay;function ly(n){return n.index===0&&n.context.length>1}function cy(n){return n.index===n.context.length-1}var uy={startCheck:ly,endCheck:cy};function Vf(n,i){let r=n.map(o=>o.activeState.value);return new bn(r,i||0)}function hy(n){let i="delf",r="ccmp",o=this.tokenizer.getRangeTokens(n),c=Vf(o);for(let h=0;h<c.context.length;h++){if(!this.query.getFeature({tag:r,script:i,contextParams:c}))continue;c.setCurrentIndex(h);let d=this.query.lookupFeature({tag:r,script:i,contextParams:c});if(d.length){for(let g=0;g<d.length;g++){let y=d[g];Es(y,o,h)}c=Vf(o)}}}var fy=hy;function dy(n){let i=n.current,r=n.get(-1);return r===null&&uo(i)||!uo(r)&&uo(i)}function py(n){let i=n.get(1);return i===null||!uo(i)}var my={startCheck:dy,endCheck:py};function Hf(n,i){let r=n.map(o=>o.activeState.value);return new bn(r,i||0)}function gy(n){let i="latn",r=this.tokenizer.getRangeTokens(n),o=Hf(r);for(let c=0;c<o.context.length;c++){o.setCurrentIndex(c);let h=this.query.lookupFeature({tag:"liga",script:i,contextParams:o});if(h.length){for(let d=0;d<h.length;d++){let g=h[d];Es(g,r,c)}o=Hf(r)}}}var xy=gy;function yy(n){let i=n.current,r=n.get(-1);return r===null&&co(i)||!co(r)&&co(i)}function vy(n){let i=n.get(1);return i===null||!co(i)}var _y={startCheck:yy,endCheck:vy};function Wf(n,i){let r=n.map(o=>o.activeState.value);return new bn(r,i||0)}function Sy(n){let i="thai",r=this.tokenizer.getRangeTokens(n),o=Wf(r,0);for(let c=0;c<o.context.length;c++){o.setCurrentIndex(c);let h=this.query.lookupFeature({tag:"ccmp",script:i,contextParams:o});if(h.length){for(let d=0;d<h.length;d++){let g=h[d];Es(g,r,c)}o=Wf(r,c)}}}var by=Sy;function Xf(n,i){let r=n.map(o=>o.activeState.value);return new bn(r,i||0)}function My(n){let i="thai",r=this.tokenizer.getRangeTokens(n),o=Xf(r,0);for(let c=0;c<o.context.length;c++){o.setCurrentIndex(c);let h=this.query.lookupFeature({tag:"liga",script:i,contextParams:o});if(h.length){for(let d=0;d<h.length;d++){let g=h[d];Es(g,r,c)}o=Xf(r,c)}}}var Ty=My;function qf(n,i){let r=n.map(o=>o.activeState.value);return new bn(r,i||0)}function Ey(n){let i="thai",r=this.tokenizer.getRangeTokens(n),o=qf(r,0);for(let c=0;c<o.context.length;c++){o.setCurrentIndex(c);let h=this.query.lookupFeature({tag:"rlig",script:i,contextParams:o});if(h.length){for(let d=0;d<h.length;d++){let g=h[d];Es(g,r,c)}o=qf(r,c)}}}var Ay=Ey;function Jc(n){if(n===null)return!1;let i=n.codePointAt(0);return i>=6155&&i<=6157||i>=65024&&i<=65039||i>=917760&&i<=917999}function wy(n){let i=n.current,r=n.get(1);return r===null&&Jc(i)||Jc(r)}function Cy(n){let i=n.get(1);return i===null||!Jc(i)}var Ry={startCheck:wy,endCheck:Cy};function Iy(n){let i=this.query.font,r=this.tokenizer.getRangeTokens(n);if(r[1].setState("deleted",!0),i.tables.cmap&&i.tables.cmap.varSelectorList){let o=r[0].char.codePointAt(0),c=r[1].char.codePointAt(0),h=i.tables.cmap.varSelectorList[c];if(h!==void 0&&h.nonDefaultUVS){let d=h.nonDefaultUVS.uvsMappings;if(d[o]){let g=d[o].glyphID;i.glyphs.glyphs[g]!==void 0&&r[0].setState("glyphIndex",g)}}}}var Ly=Iy;function Yn(n){this.baseDir=n||"ltr",this.tokenizer=new Dx,this.featuresTags={}}Yn.prototype.setText=function(n){this.text=n},Yn.prototype.contextChecks={ccmpReplacementCheck:uy,latinWordCheck:my,arabicWordCheck:Zx,arabicSentenceCheck:Kx,thaiWordCheck:_y,unicodeVariationSequenceCheck:Ry};function Ks(n){let i=this.contextChecks[`${n}Check`];return this.tokenizer.registerContextChecker(n,i.startCheck,i.endCheck)}function Py(){return Ks.call(this,"ccmpReplacement"),Ks.call(this,"latinWord"),Ks.call(this,"arabicWord"),Ks.call(this,"arabicSentence"),Ks.call(this,"thaiWord"),Ks.call(this,"unicodeVariationSequence"),this.tokenizer.tokenize(this.text)}function Dy(){let n=this.tokenizer.getContextRanges("arabicSentence");for(let i=0;i<n.length;i++){let r=n[i],o=this.tokenizer.getRangeTokens(r);this.tokenizer.replaceRange(r.startIndex,r.endOffset,o.reverse())}}Yn.prototype.registerFeatures=function(n,i){let r=i.filter(o=>this.query.supports({script:n,tag:o}));Object.prototype.hasOwnProperty.call(this.featuresTags,n)?this.featuresTags[n]=this.featuresTags[n].concat(r):this.featuresTags[n]=r},Yn.prototype.applyFeatures=function(n,i){if(!n)throw new Error("No valid font was provided to apply features");this.query||(this.query=new Xx(n));for(let r=0;r<i.length;r++){let o=i[r];this.query.supports({script:o.script})&&this.registerFeatures(o.script,o.tags)}},Yn.prototype.registerModifier=function(n,i,r){this.tokenizer.registerModifier(n,i,r)};function Wr(){if(this.tokenizer.registeredModifiers.indexOf("glyphIndex")===-1)throw new Error("glyphIndex modifier is required to apply arabic presentation features.")}function Uy(){if(!Object.prototype.hasOwnProperty.call(this.featuresTags,"arab"))return;Wr.call(this);let i=this.tokenizer.getContextRanges("arabicWord");for(let r=0;r<i.length;r++){let o=i[r];ry.call(this,o)}}function Oy(){Wr.call(this);let n=this.tokenizer.getContextRanges("ccmpReplacement");for(let i=0;i<n.length;i++){let r=n[i];fy.call(this,r)}}function Ny(){if(!this.hasFeatureEnabled("arab","rlig"))return;Wr.call(this);let n=this.tokenizer.getContextRanges("arabicWord");for(let i=0;i<n.length;i++){let r=n[i];oy.call(this,r)}}function Fy(){if(!this.hasFeatureEnabled("latn","liga"))return;Wr.call(this);let n=this.tokenizer.getContextRanges("latinWord");for(let i=0;i<n.length;i++){let r=n[i];xy.call(this,r)}}function ky(){let n=this.tokenizer.getContextRanges("unicodeVariationSequence");for(let i=0;i<n.length;i++){let r=n[i];Ly.call(this,r)}}function By(){Wr.call(this);let n=this.tokenizer.getContextRanges("thaiWord");for(let i=0;i<n.length;i++){let r=n[i];this.hasFeatureEnabled("thai","liga")&&Ty.call(this,r),this.hasFeatureEnabled("thai","rlig")&&Ay.call(this,r),this.hasFeatureEnabled("thai","ccmp")&&by.call(this,r)}}Yn.prototype.checkContextReady=function(n){return!!this.tokenizer.getContext(n)},Yn.prototype.applyFeaturesToContexts=function(){this.checkContextReady("ccmpReplacement")&&Oy.call(this),this.checkContextReady("arabicWord")&&(Uy.call(this),Ny.call(this)),this.checkContextReady("latinWord")&&Fy.call(this),this.checkContextReady("arabicSentence")&&Dy.call(this),this.checkContextReady("thaiWord")&&By.call(this),this.checkContextReady("unicodeVariationSequence")&&ky.call(this)},Yn.prototype.hasFeatureEnabled=function(n,i){return(this.featuresTags[n]||[]).indexOf(i)!==-1},Yn.prototype.processText=function(n){(!this.text||this.text!==n)&&(this.setText(n),Py.call(this),this.applyFeaturesToContexts())},Yn.prototype.getBidiText=function(n){return this.processText(n),this.tokenizer.getText()},Yn.prototype.getTextGlyphs=function(n){this.processText(n);let i=[];for(let r=0;r<this.tokenizer.tokens.length;r++){let o=this.tokenizer.tokens[r];if(o.state.deleted)continue;let c=o.activeState.value;i.push(Array.isArray(c)?c[0]:c)}return i};var zy=Yn;function Kc(n){return{fontFamily:{en:n.familyName||" "},fontSubfamily:{en:n.styleName||" "},fullName:{en:n.fullName||n.familyName+" "+n.styleName},postScriptName:{en:n.postScriptName||(n.familyName+n.styleName).replace(/\s/g,"")},designer:{en:n.designer||" "},designerURL:{en:n.designerURL||" "},manufacturer:{en:n.manufacturer||" "},manufacturerURL:{en:n.manufacturerURL||" "},license:{en:n.license||" "},licenseURL:{en:n.licenseURL||" "},version:{en:n.version||"Version 0.1"},description:{en:n.description||" "},copyright:{en:n.copyright||" "},trademark:{en:n.trademark||" "}}}function kt(n){if(n=n||{},n.tables=n.tables||{},!n.empty){if(!n.familyName)throw new Error("When creating a new Font object, familyName is required.");if(!n.styleName)throw new Error("When creating a new Font object, styleName is required.");if(!n.unitsPerEm)throw new Error("When creating a new Font object, unitsPerEm is required.");if(!n.ascender)throw new Error("When creating a new Font object, ascender is required.");if(n.descender>0)throw new Error("When creating a new Font object, negative descender value is required.");this.names={},this.names.unicode=Kc(n),this.names.macintosh=Kc(n),this.names.windows=Kc(n),this.unitsPerEm=n.unitsPerEm||1e3,this.ascender=n.ascender,this.descender=n.descender,this.createdTimestamp=n.createdTimestamp,this.italicAngle=n.italicAngle||0,this.weightClass=n.weightClass||0;let i=0;n.fsSelection?i=n.fsSelection:(this.italicAngle<0?i|=this.fsSelectionValues.ITALIC:this.italicAngle>0&&(i|=this.fsSelectionValues.OBLIQUE),this.weightClass>=600&&(i|=this.fsSelectionValues.BOLD),i===0&&(i=this.fsSelectionValues.REGULAR)),(!n.panose||!Array.isArray(n.panose))&&(n.panose=[0,0,0,0,0,0,0,0,0]),this.tables=Object.assign(n.tables,{os2:Object.assign({usWeightClass:n.weightClass||this.usWeightClasses.MEDIUM,usWidthClass:n.widthClass||this.usWidthClasses.MEDIUM,bFamilyType:n.panose[0]||0,bSerifStyle:n.panose[1]||0,bWeight:n.panose[2]||0,bProportion:n.panose[3]||0,bContrast:n.panose[4]||0,bStrokeVariation:n.panose[5]||0,bArmStyle:n.panose[6]||0,bLetterform:n.panose[7]||0,bMidline:n.panose[8]||0,bXHeight:n.panose[9]||0,fsSelection:i},n.tables.os2)})}this.supported=!0,this.glyphs=new vi.GlyphSet(this,n.glyphs||[]),this.encoding=new St(this),this.position=new Lg(this),this.substitution=new kg(this),this.tables=this.tables||{},this.tables=new Proxy(this.tables,{set:(i,r,o)=>(i[r]=o,i.fvar&&(i.gvar||i.cff2)&&!this.variation&&(this.variation=new e0(this)),!0)}),this.palettes=new hf(this),this.layers=new Bg(this),this.svgImages=new zg(this),this._push=null,this._hmtxTableData={},Object.defineProperty(this,"hinting",{get:function(){return this._hinting?this._hinting:this.outlinesFormat==="truetype"?this._hinting=new Ix(this):null}})}kt.prototype.hasChar=function(n){return this.encoding.charToGlyphIndex(n)>0},kt.prototype.charToGlyphIndex=function(n){return this.encoding.charToGlyphIndex(n)},kt.prototype.charToGlyph=function(n){let i=this.charToGlyphIndex(n),r=this.glyphs.get(i);return r||(r=this.glyphs.get(0)),r},kt.prototype.updateFeatures=function(n){return this.defaultRenderOptions.features.map(i=>i.script==="latn"?{script:"latn",tags:i.tags.filter(r=>n[r])}:i)},kt.prototype.stringToGlyphIndexes=function(n,i){let r=new zy,o=h=>this.charToGlyphIndex(h.char);r.registerModifier("glyphIndex",null,o);let c=i?this.updateFeatures(i.features):this.defaultRenderOptions.features;return r.applyFeatures(this,c),r.getTextGlyphs(n)},kt.prototype.stringToGlyphs=function(n,i){let r=this.stringToGlyphIndexes(n,i),o=r.length,c=new Array(o),h=this.glyphs.get(0);for(let d=0;d<o;d+=1)c[d]=this.glyphs.get(r[d])||h;return c},kt.prototype.nameToGlyphIndex=function(n){return this.glyphNames.nameToGlyphIndex(n)},kt.prototype.nameToGlyph=function(n){let i=this.nameToGlyphIndex(n),r=this.glyphs.get(i);return r||(r=this.glyphs.get(0)),r},kt.prototype.glyphIndexToName=function(n){return this.glyphNames.glyphIndexToName?this.glyphNames.glyphIndexToName(n):""},kt.prototype.getKerningValue=function(n,i){n=n.index||n,i=i.index||i;let r=this.position.defaultKerningTables;return r?this.position.getKerningValue(r,n,i):this.kerningPairs[n+","+i]||0},kt.prototype.defaultRenderOptions={kerning:!0,features:[{script:"arab",tags:["init","medi","fina","rlig"]},{script:"latn",tags:["liga","rlig"]},{script:"thai",tags:["liga","rlig","ccmp"]}],hinting:!1,usePalette:0,drawLayers:!0,drawSVG:!0},kt.prototype.forEachGlyph=function(n,i,r,o,c,h){i=i!==void 0?i:0,r=r!==void 0?r:0,o=o!==void 0?o:72,c=Object.assign({},this.defaultRenderOptions,c);let d=1/this.unitsPerEm*o,g=this.stringToGlyphs(n,c),y;if(c.kerning){let b=c.script||this.position.getDefaultScriptName();y=this.position.getKerningTables(b,c.language)}for(let b=0;b<g.length;b+=1){let _=g[b];if(h.call(this,_,i,r,o,c),_.advanceWidth&&(i+=_.advanceWidth*d),c.kerning&&b<g.length-1){let P=y?this.position.getKerningValue(y,_.index,g[b+1].index):this.getKerningValue(_,g[b+1]);i+=P*d}c.letterSpacing?i+=c.letterSpacing*o:c.tracking&&(i+=c.tracking/1e3*o)}return i},kt.prototype.getPath=function(n,i,r,o,c){c=Object.assign({},this.defaultRenderOptions,c);let h=new We;if(h._layers=[],Dh(this,h,o),h.stroke){let d=1/(h.unitsPerEm||1e3)*o;h.strokeWidth*=d}return this.forEachGlyph(n,i,r,o,c,(d,g,y,b)=>{let _=d.getPath(g,y,b,c,this);if(c.drawSVG||c.drawLayers){let P=_._layers;if(P&&P.length){for(let D=0;D<P.length;D++){let $=P[D];h._layers.push($)}return}}h.extend(_)}),h},kt.prototype.getPaths=function(n,i,r,o,c){c=Object.assign({},this.defaultRenderOptions,c);let h=[];return this.forEachGlyph(n,i,r,o,c,function(d,g,y,b){let _=d.getPath(g,y,b,c,this);h.push(_)}),h},kt.prototype.getAdvanceWidth=function(n,i,r){return r=Object.assign({},this.defaultRenderOptions,r),this.forEachGlyph(n,0,0,i,r,function(){})},kt.prototype.draw=function(n,i,r,o,c,h){this.getPath(i,r,o,c,h).draw(n)},kt.prototype.drawPoints=function(n,i,r,o,c,h){h=Object.assign({},this.defaultRenderOptions,h),this.forEachGlyph(i,r,o,c,h,function(d,g,y,b){d.drawPoints(n,g,y,b,h,this)})},kt.prototype.drawMetrics=function(n,i,r,o,c,h){h=Object.assign({},this.defaultRenderOptions,h),this.forEachGlyph(i,r,o,c,h,function(d,g,y,b){d.drawMetrics(n,g,y,b)})},kt.prototype.getEnglishName=function(n){let i=(this.names.unicode||this.names.macintosh||this.names.windows)[n];if(i)return i.en},kt.prototype.validate=function(){let n=[],i=this;function r(c,h){c||(console.warn(`[opentype.js] ${h}`),n.push(h))}function o(c){let h=i.getEnglishName(c);r(h&&h.trim().length>0,"No English "+c+" specified.")}if(o("fontFamily"),o("weightName"),o("manufacturer"),o("copyright"),o("version"),r(this.unitsPerEm>0,"No unitsPerEm specified."),this.tables.colr){let c=this.tables.colr.baseGlyphRecords,h=-1;for(let d=0;d<c.length;d++){let g=c[d].glyphID;if(r(h<c[d].glyphID,`baseGlyphs must be sorted by GlyphID in ascending order, but glyphID ${g} comes after ${h}`),h>c[d].glyphID)break;h=g}}return n},kt.prototype.toTables=function(){return Ig.fontToTable(this)},kt.prototype.toBuffer=function(){return console.warn("Font.toBuffer is deprecated. Use Font.toArrayBuffer instead."),this.toArrayBuffer()},kt.prototype.toArrayBuffer=function(){let i=this.toTables().encode(),r=new ArrayBuffer(i.length),o=new Uint8Array(r);for(let c=0;c<i.length;c++)o[c]=i[c];return r},kt.prototype.download=function(){console.error("DEPRECATED: platform-specific actions are to be implemented on user-side")},kt.prototype.fsSelectionValues={ITALIC:1,UNDERSCORE:2,NEGATIVE:4,OUTLINED:8,STRIKEOUT:16,BOLD:32,REGULAR:64,USER_TYPO_METRICS:128,WWS:256,OBLIQUE:512},kt.prototype.macStyleValues={BOLD:1,ITALIC:2,UNDERLINE:4,OUTLINED:8,SHADOW:16,CONDENSED:32,EXTENDED:64},kt.prototype.usWidthClasses={ULTRA_CONDENSED:1,EXTRA_CONDENSED:2,CONDENSED:3,SEMI_CONDENSED:4,MEDIUM:5,SEMI_EXPANDED:6,EXPANDED:7,EXTRA_EXPANDED:8,ULTRA_EXPANDED:9},kt.prototype.usWeightClasses={THIN:100,EXTRA_LIGHT:200,LIGHT:300,NORMAL:400,MEDIUM:500,SEMI_BOLD:600,BOLD:700,EXTRA_BOLD:800,BLACK:900};var Yf=kt;function Gy(n,i){let r=new fe.Parser(n,i),o=r.parseUShort(),c=r.parseUShort();o!==1&&console.warn(`Unsupported hvar table version ${o}.${c}`);let h=[o,c],d=r.parsePointer32(function(){return this.parseItemVariationStore()}),g=r.parsePointer32(function(){return this.parseDeltaSetIndexMap()}),y=r.parsePointer32(function(){return this.parseDeltaSetIndexMap()}),b=r.parsePointer32(function(){return this.parseDeltaSetIndexMap()});return{version:h,itemVariationStore:d,advanceWidth:g,lsb:y,rsb:b}}function Vy(){console.warn("Writing of hvar tables is not yet supported.")}var Hy={make:Vy,parse:Gy},Wy=function(){return{coverage:this.parsePointer(F.coverage),attachPoints:this.parseList(F.pointer(F.uShortList))}},Xy=function(){var n=this.parseUShort();if(ye.argument(n===1||n===2||n===3,"Unsupported CaretValue table version."),n===1)return{coordinate:this.parseShort()};if(n===2)return{pointindex:this.parseShort()};if(n===3)return{coordinate:this.parseShort()}},qy=function(){return this.parseList(F.pointer(Xy))},Yy=function(){return{coverage:this.parsePointer(F.coverage),ligGlyphs:this.parseList(F.pointer(qy))}},Zy=function(){return this.parseUShort(),this.parseList(F.pointer(F.coverage))};function $y(n,i){i=i||0;let r=new F(n,i),o=r.parseVersion(1);ye.argument(o===1||o===1.2||o===1.3,"Unsupported GDEF table version.");var c={version:o,classDef:r.parsePointer(F.classDef),attachList:r.parsePointer(Wy),ligCaretList:r.parsePointer(Yy),markAttachClassDef:r.parsePointer(F.classDef)};return o>=1.2&&(c.markGlyphSets=r.parsePointer(Zy)),c}var Jy={parse:$y},Zn=new Array(10);Zn[1]=function(){let i=this.offset+this.relativeOffset,r=this.parseUShort();if(r===1)return{posFormat:1,coverage:this.parsePointer(F.coverage),value:this.parseValueRecord()};if(r===2)return{posFormat:2,coverage:this.parsePointer(F.coverage),values:this.parseValueRecordList()};ye.assert(!1,"0x"+i.toString(16)+": GPOS lookup type 1 format must be 1 or 2.")},Zn[2]=function(){let i=this.offset+this.relativeOffset,r=this.parseUShort();ye.assert(r===1||r===2,"0x"+i.toString(16)+": GPOS lookup type 2 format must be 1 or 2.");let o=this.parsePointer(F.coverage),c=this.parseUShort(),h=this.parseUShort();if(r===1)return{posFormat:r,coverage:o,valueFormat1:c,valueFormat2:h,pairSets:this.parseList(F.pointer(F.list(function(){return{secondGlyph:this.parseUShort(),value1:this.parseValueRecord(c),value2:this.parseValueRecord(h)}})))};if(r===2){let d=this.parsePointer(F.classDef),g=this.parsePointer(F.classDef),y=this.parseUShort(),b=this.parseUShort();return{posFormat:r,coverage:o,valueFormat1:c,valueFormat2:h,classDef1:d,classDef2:g,class1Count:y,class2Count:b,classRecords:this.parseList(y,F.list(b,function(){return{value1:this.parseValueRecord(c),value2:this.parseValueRecord(h)}}))}}},Zn[3]=function(){return{error:"GPOS Lookup 3 not supported"}},Zn[4]=function(){return{error:"GPOS Lookup 4 not supported"}},Zn[5]=function(){return{error:"GPOS Lookup 5 not supported"}},Zn[6]=function(){return{error:"GPOS Lookup 6 not supported"}},Zn[7]=function(){return{error:"GPOS Lookup 7 not supported"}},Zn[8]=function(){return{error:"GPOS Lookup 8 not supported"}},Zn[9]=function(){let i=this.parseUShort();ye.argument(i===1,"GPOS Extension Positioning subtable format must be 1");let r=this.parseUShort();ye.argument(r>=1&&r<=8,"GPOS Extension Positioning lookup type "+r+" is invalid");let o=new F(this.data,this.offset+this.parseULong());return{extensionLookupType:r,extension:Zn[r].call(o)}};function Zf(n){for(let i=0;i<n.length;i++){let r=n[i];if(r.lookupType!==9||r.subtables.length===0)continue;let o=r.subtables[0].extensionLookupType;for(let c=0;c<r.subtables.length;c++)ye.argument(r.subtables[c].extensionLookupType===o,"GPOS Extension Positioning subtables of one lookup must have the same lookup type"),r.subtables[c]=r.subtables[c].extension;r.lookupType=o}return n}function Ky(n,i){i=i||0;let r=new F(n,i),o=r.parseVersion(1);return ye.argument(o===1||o===1.1,"Unsupported GPOS table version "+o),o===1?{version:o,scripts:r.parseScriptList(),features:r.parseFeatureList(),lookups:Zf(r.parseLookupList(Zn))}:{version:o,scripts:r.parseScriptList(),features:r.parseFeatureList(),lookups:Zf(r.parseLookupList(Zn)),variations:r.parseFeatureVariationsList()}}var jy=new Array(10);function Qy(n){return new X.Table("GPOS",[{name:"version",type:"ULONG",value:65536},{name:"scripts",type:"TABLE",value:new X.ScriptList(n.scripts)},{name:"features",type:"TABLE",value:new X.FeatureList(n.features)},{name:"lookups",type:"TABLE",value:new X.LookupList(n.lookups,jy)}])}var ev={parse:Ky,make:Qy};function tv(n){let i={};n.skip("uShort");let r=n.parseUShort();ye.argument(r===0,"Unsupported kern sub-table version."),n.skip("uShort",2);let o=n.parseUShort();n.skip("uShort",3);for(let c=0;c<o;c+=1){let h=n.parseUShort(),d=n.parseUShort(),g=n.parseShort();i[h+","+d]=g}return i}function nv(n){let i={};n.skip("uShort"),n.parseULong()>1&&console.warn("Only the first kern subtable is supported."),n.skip("uLong");let c=n.parseUShort()&255;if(n.skip("uShort"),c===0){let h=n.parseUShort();n.skip("uShort",3);for(let d=0;d<h;d+=1){let g=n.parseUShort(),y=n.parseUShort(),b=n.parseShort();i[g+","+y]=b}}return i}function iv(n,i){let r=new fe.Parser(n,i),o=r.parseUShort();if(o===0)return tv(r);if(o===1)return nv(r);throw new Error("Unsupported kern table version ("+o+").")}var sv={parse:iv};function rv(n,i,r,o){let c=new fe.Parser(n,i),h=o?c.parseUShort:c.parseULong,d=[];for(let g=0;g<r+1;g+=1){let y=h.call(c);o&&(y*=2),d.push(y)}return d}var av={parse:rv};function $f(n,i){let r=[],o=12;for(let c=0;c<i;c+=1){let h=fe.getTag(n,o),d=fe.getULong(n,o+4),g=fe.getULong(n,o+8),y=fe.getULong(n,o+12);r.push({tag:h,checksum:d,offset:g,length:y,compression:!1}),o+=16}return r}var ov=128*1024*1024;function lv(n,i,r=ov){let o=[],c=0,h=44;for(let d=0;d<i;d+=1){let g=fe.getTag(n,h),y=fe.getULong(n,h+4),b=fe.getULong(n,h+8),_=fe.getULong(n,h+12);if(y+b>n.byteLength)throw new Error("WOFF table "+g+" extends past the end of the file");if(b>_)throw new Error("WOFF table "+g+" has a compressed length larger than its original length");if(b<_&&_>b*1032)throw new Error("WOFF table "+g+" declares a decompressed length its compressed data cannot produce");let P;if(b<_){if(c+=_,c>r)throw new Error("WOFF tables decompress to more than "+r+" bytes (see the maxDecompressedSize option)");P="WOFF"}else P=!1;o.push({tag:g,offset:y,compression:P,compressedLength:b,length:_}),h+=20}return o}function Ut(n,i){if(i.compression==="WOFF"){let r=new Uint8Array(n.buffer,i.offset+2,i.compressedLength-2),o=new Uint8Array(i.length);if(oe(r,o),o.byteLength!==i.length)throw new Error("Decompression error: "+i.tag+" decompressed length doesn't match recorded length");return{data:new DataView(o.buffer,0),offset:0}}else return{data:n,offset:i.offset}}function cv(n,i={}){let r,o,c=new Yf({empty:!0});n.constructor!==ArrayBuffer&&(n=new Uint8Array(n).buffer);let h=new DataView(n,0),d,g=[],y=fe.getTag(h,0);if(y==="\0\0\0"||y==="true"||y==="typ1")c.outlinesFormat="truetype",d=fe.getUShort(h,4),g=$f(h,d);else if(y==="OTTO")c.outlinesFormat="cff",d=fe.getUShort(h,4),g=$f(h,d);else if(y==="wOFF"){let tt=fe.getTag(h,4);if(tt==="\0\0\0")c.outlinesFormat="truetype";else if(tt==="OTTO")c.outlinesFormat="cff";else throw new Error("Unsupported OpenType flavor "+y);d=fe.getUShort(h,12),g=lv(h,d,i.maxDecompressedSize)}else if(y==="wOF2"){let tt="https://github.com/opentypejs/opentype.js/issues/183#issuecomment-1147228025";throw new Error("WOFF2 require an external decompressor library, see examples at: "+tt)}else throw new Error("Unsupported OpenType signature "+y);let b,_,P,D,$,z,q,ue,Te,Fe,at,bt,Ot,Gt,Vt,rn,oi,Mt;for(let tt=0;tt<d;tt+=1){let Ze=g[tt],Ke;switch(Ze.tag){case"avar":q=Ze;break;case"cmap":Ke=Ut(h,Ze),c.tables.cmap=De.parse(Ke.data,Ke.offset),c.encoding=new Yt(c.tables.cmap);break;case"cvt ":Ke=Ut(h,Ze),Mt=new fe.Parser(Ke.data,Ke.offset),c.tables.cvt=Mt.parseShortList(Ze.length/2);break;case"fvar":P=Ze;break;case"STAT":D=Ze;break;case"gvar":$=Ze;break;case"cvar":z=Ze;break;case"fpgm":Ke=Ut(h,Ze),Mt=new fe.Parser(Ke.data,Ke.offset),c.tables.fpgm=Mt.parseByteList(Ze.length);break;case"head":Ke=Ut(h,Ze),c.tables.head=Bh.parse(Ke.data,Ke.offset),c.unitsPerEm=c.tables.head.unitsPerEm,r=c.tables.head.indexToLocFormat;break;case"hhea":Ke=Ut(h,Ze),c.tables.hhea=zh.parse(Ke.data,Ke.offset),c.ascender=c.tables.hhea.ascender,c.descender=c.tables.hhea.descender,c.numberOfHMetrics=c.tables.hhea.numberOfHMetrics;break;case"HVAR":Ot=Ze;break;case"hmtx":bt=Ze;break;case"ltag":Ke=Ut(h,Ze),o=Vh.parse(Ke.data,Ke.offset);break;case"COLR":Ke=Ut(h,Ze),c.tables.colr=Yh.parse(Ke.data,Ke.offset);break;case"CPAL":Ke=Ut(h,Ze),c.tables.cpal=Nr.parse(Ke.data,Ke.offset);break;case"maxp":Ke=Ut(h,Ze),c.tables.maxp=Hh.parse(Ke.data,Ke.offset),c.numGlyphs=c.tables.maxp.numGlyphs;break;case"name":rn=Ze;break;case"OS/2":Ke=Ut(h,Ze),c.tables.os2=Oc.parse(Ke.data,Ke.offset);break;case"post":Ke=Ut(h,Ze),c.tables.post=Wh.parse(Ke.data,Ke.offset),c.glyphNames=new Dt(c.tables.post);break;case"prep":Ke=Ut(h,Ze),Mt=new fe.Parser(Ke.data,Ke.offset),c.tables.prep=Mt.parseByteList(Ze.length);break;case"glyf":ue=Ze;break;case"loca":Vt=Ze;break;case"CFF ":b=Ze;break;case"CFF2":_=Ze;break;case"kern":Gt=Ze;break;case"GDEF":Te=Ze;break;case"GPOS":Fe=Ze;break;case"GSUB":at=Ze;break;case"meta":oi=Ze;break;case"gasp":try{Ke=Ut(h,Ze),c.tables.gasp=Qh.parse(Ke.data,Ke.offset)}catch(mn){console.warn("Failed to parse gasp table, skipping."),console.warn(mn)}break;case"SVG ":Ke=Ut(h,Ze),c.tables.svg=ef.parse(Ke.data,Ke.offset);break;default:break}}let kn=Ut(h,rn);if(c.tables.name=Or.parse(kn.data,kn.offset,o),c.names=c.tables.name,ue&&Vt){let tt=r===0,Ze=Ut(h,Vt),Ke=av.parse(Ze.data,Ze.offset,c.numGlyphs,tt),mn=Ut(h,ue);c.glyphs=gf.parse(mn.data,mn.offset,Ke,c,i)}else if(b){let tt=Ut(h,b);Dc.parse(tt.data,tt.offset,c,i)}else if(_){let tt=Ut(h,_);Dc.parse(tt.data,tt.offset,c,i)}else throw new Error("Font doesn't contain TrueType, CFF or CFF2 outlines.");let Mn=Ut(h,bt);if(Gh.parse(c,Mn.data,Mn.offset,c.numberOfHMetrics,c.numGlyphs,c.glyphs,i),hn(c,i),Gt){let tt=Ut(h,Gt);c.kerningPairs=sv.parse(tt.data,tt.offset)}else c.kerningPairs={};if(Te){let tt=Ut(h,Te);c.tables.gdef=Jy.parse(tt.data,tt.offset)}if(Fe){let tt=Ut(h,Fe);c.tables.gpos=ev.parse(tt.data,tt.offset),c.position.init()}if(at){let tt=Ut(h,at);c.tables.gsub=Xh.parse(tt.data,tt.offset)}if(P){let tt=Ut(h,P);c.tables.fvar=Zh.parse(tt.data,tt.offset,c.names)}if(D){let tt=Ut(h,D);c.tables.stat=$h.parse(tt.data,tt.offset,c.tables.fvar)}if($){P||console.warn("This font provides a gvar table, but no fvar table, which is required for variable fonts."),ue||console.warn("This font provides a gvar table, but no glyf table. Glyph variation only works with TrueType outlines.");let tt=Ut(h,$);c.tables.gvar=jh.parse(tt.data,tt.offset,c.tables.fvar,c.glyphs)}if(z){P||console.warn("This font provides a cvar table, but no fvar table, which is required for variable fonts."),c.tables.cvt||console.warn("This font provides a cvar table, but no cvt table which could be made variable."),ue||console.warn("This font provides a gvar table, but no glyf table. Glyph variation only works with TrueType outlines.");let tt=Ut(h,z);c.tables.cvar=Kh.parse(tt.data,tt.offset,c.tables.fvar,c.tables.cvt||[])}if(q){P||console.warn("This font provides an avar table, but no fvar table, which is required for variable fonts.");let tt=Ut(h,q);c.tables.avar=Jh.parse(tt.data,tt.offset,c.tables.fvar)}if(Ot){P||console.warn("This font provides an HVAR table, but no fvar table, which is required for variable fonts."),bt||console.warn("This font provides an HVAR table, but no hmtx table to vary.");let tt=Ut(h,Ot);c.tables.hvar=Hy.parse(tt.data,tt.offset,c.tables.fvar)}if(oi){let tt=Ut(h,oi);c.tables.meta=qh.parse(tt.data,tt.offset),c.metas=c.tables.meta}return c.palettes=new hf(c),c}function uv(){console.error("DEPRECATED! migrate to: opentype.parse(buffer, opt) See: https://github.com/opentypejs/opentype.js/issues/675")}function hv(){console.error('DEPRECATED! migrate to: opentype.parse(require("fs").readFileSync(url), opt)')}return f(p)})();(function(a,e){typeof define=="function"&&define.amd?define(e):typeof Mc=="object"&&Mc.exports?Mc.exports=e():a.opentype=e()})(typeof self<"u"?self:rm,()=>({...sm,default:sm}))});var MT={};vv(MT,{ACESFilmicToneMapping:()=>Oa,AmbientLight:()=>Pa,Box3:()=>ti,BufferAttribute:()=>Vn,CanvasTexture:()=>da,Color:()=>xt,DirectionalLight:()=>La,ExtrudeGeometry:()=>Ma,Group:()=>Wi,Mesh:()=>tn,MeshPhysicalMaterial:()=>Ea,MeshStandardMaterial:()=>Ji,NoToneMapping:()=>ni,PMREMGenerator:()=>Rr,Path:()=>$i,PerspectiveCamera:()=>vn,PointLight:()=>Ns,RepeatWrapping:()=>mr,RoomEnvironment:()=>bc,SRGBColorSpace:()=>wn,Scene:()=>Ds,Shape:()=>Us,ShapePath:()=>Da,ShapeUtils:()=>Ai,Vector2:()=>Re,Vector3:()=>j,WebGLRenderer:()=>vc,parseFont:()=>om.parse});var Od=0,Bu=1,Nd=2;var Ua=1,Fd=2,Tr=3,gs=0,dn=1,Pi=2,Fs=0,Er=1,zu=2,Gu=3,Vu=4,kd=5;var ks=100,Bd=101,zd=102,Gd=103,Vd=104,Hd=200,Wd=201,Xd=202,qd=203,Hu=204,Wu=205,Yd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,ep=213,tp=214,qo=0,Yo=1,Zo=2,pr=3,$o=4,Jo=5,Ko=6,jo=7,Rl=0,np=1,ip=2,ni=0,Xu=1,qu=2,Yu=3,Oa=4,Zu=5,$u=6,Ju=7;var Ku=300,Ki=301,xs=302,Na=303,Fa=304,mr=1e3,Ei=1001,Qo=1002,Kt=1003,Il=1004;var ju=1005;var Cn=1006,sp=1007;var Bs=1008;var Un=1009,Qu=1010,eh=1011,Ar=1012,Ll=1013,mi=1014,qn=1015,gi=1016,Pl=1017,Dl=1018,zs=1020,th=35902,nh=35899,ih=1021,sh=1022,xi=1023,wi=1026,Di=1027,Ul=1028,Ol=1029,ys=1030,Nl=1031;var Fl=1033,ka=33776,Ba=33777,za=33778,Ga=33779,kl=35840,Bl=35841,zl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,Xl=37488,ql=37489,Va=37490,Yl=37491,Zl=37808,$l=37809,Jl=37810,Kl=37811,jl=37812,Ql=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,ac=37820,oc=37821,lc=36492,cc=36494,uc=36495,hc=36283,fc=36284,Ha=36285,dc=36286;var ea=2300,el=2301,Wo=2302,wu=2303,Cu=2400,Ru=2401,Iu=2402;var rp=3200;var Wa=0,ap=1,ji="",wn="srgb",ta="srgb-linear",na="linear",Nt="srgb";var Xo=7680;var op=519,lp=512,cp=513,up=514,rh=515,hp=516,fp=517,ah=518,oh=519,dp=35044;var lh="300 es",Qn=2e3,gr=2001;function bv(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}var Mv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Mv.Float16Array=Float16Array);function Tv(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function ia(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function pp(){let a=ia("canvas");return a.style.display="block",a}var ed={},xr=null;function ch(...a){let e="THREE."+a.shift();xr?xr("log",e,...a):console.log(e,...a)}function mp(a){let e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function ut(...a){a=mp(a);let e="THREE."+a.shift();if(xr)xr("warn",e,...a);else{let t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function ct(...a){a=mp(a);let e="THREE."+a.shift();if(xr)xr("error",e,...a);else{let t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function ei(...a){let e=a.join(" ");e in ed||(ed[e]=!0,ut(...a))}function gp(a,e,t){return new Promise(function(s,l){function u(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:l();break;case a.TIMEOUT_EXPIRED:setTimeout(u,t);break;default:s()}}setTimeout(u,t)})}var xp={[qo]:qo,[Zo]:Ko,[$o]:$o,[pr]:Jo,[Yo]:Yo,[Ko]:Zo,[jo]:jo,[Jo]:pr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){let s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){let s=this._listeners;if(s===void 0)return;let l=s[e];if(l!==void 0){let u=l.indexOf(t);u!==-1&&l.splice(u,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let s=t[e.type];if(s!==void 0){e.target=this;let l=s.slice(0);for(let u=0,f=l.length;u<f;u++)l[u].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,tl=180/Math.PI;function wr(){let a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(xn[a&255]+xn[a>>8&255]+xn[a>>16&255]+xn[a>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[s&255]+xn[s>>8&255]+xn[s>>16&255]+xn[s>>24&255]).toLowerCase()}function wt(a,e,t){return Math.max(e,Math.min(t,a))}function Ev(a,e){return(a%e+e)%e}function tu(a,e,t){return(1-t)*a+t*e}function pc(a){return Math.pow(2,Math.floor(Math.log2(a)))}function uh(a){switch(a.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Av(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(a/t,-1)}function wv(a,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return a;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(a*t)}var Re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,s=this.y,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6],this.y=l[1]*t+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(wt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(wt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let s=Math.cos(t),l=Math.sin(t),u=this.x-e.x,f=this.y-e.y;return this.x=u*s-f*l+e.x,this.y=u*l+f*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(e=0,t=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=l}static slerpFlat(e,t,s,l,u,f,p){let m=s[l+0],x=s[l+1],v=s[l+2],M=s[l+3],S=u[f+0],T=u[f+1],C=u[f+2],L=u[f+3];if(M!==L||m!==S||x!==T||v!==C){let A=m*S+x*T+v*C+M*L;A<0&&(S=-S,T=-T,C=-C,L=-L,A=-A);let w=1-p;if(A<.9995){let B=Math.acos(A),G=Math.sin(B);w=Math.sin(w*B)/G,p=Math.sin(p*B)/G,m=m*w+S*p,x=x*w+T*p,v=v*w+C*p,M=M*w+L*p}else{m=m*w+S*p,x=x*w+T*p,v=v*w+C*p,M=M*w+L*p;let B=1/Math.sqrt(m*m+x*x+v*v+M*M);m*=B,x*=B,v*=B,M*=B}}e[t]=m,e[t+1]=x,e[t+2]=v,e[t+3]=M}static multiplyQuaternionsFlat(e,t,s,l,u,f){let p=s[l],m=s[l+1],x=s[l+2],v=s[l+3],M=u[f],S=u[f+1],T=u[f+2],C=u[f+3];return e[t]=p*C+v*M+m*T-x*S,e[t+1]=m*C+v*S+x*M-p*T,e[t+2]=x*C+v*T+p*S-m*M,e[t+3]=v*C-p*M-m*S-x*T,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,l){return this._x=e,this._y=t,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let s=e._x,l=e._y,u=e._z,f=e._order,p=Math.cos,m=Math.sin,x=p(s/2),v=p(l/2),M=p(u/2),S=m(s/2),T=m(l/2),C=m(u/2);switch(f){case"XYZ":this._x=S*v*M+x*T*C,this._y=x*T*M-S*v*C,this._z=x*v*C+S*T*M,this._w=x*v*M-S*T*C;break;case"YXZ":this._x=S*v*M+x*T*C,this._y=x*T*M-S*v*C,this._z=x*v*C-S*T*M,this._w=x*v*M+S*T*C;break;case"ZXY":this._x=S*v*M-x*T*C,this._y=x*T*M+S*v*C,this._z=x*v*C+S*T*M,this._w=x*v*M-S*T*C;break;case"ZYX":this._x=S*v*M-x*T*C,this._y=x*T*M+S*v*C,this._z=x*v*C-S*T*M,this._w=x*v*M+S*T*C;break;case"YZX":this._x=S*v*M+x*T*C,this._y=x*T*M+S*v*C,this._z=x*v*C-S*T*M,this._w=x*v*M-S*T*C;break;case"XZY":this._x=S*v*M-x*T*C,this._y=x*T*M-S*v*C,this._z=x*v*C+S*T*M,this._w=x*v*M+S*T*C;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+f)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let s=t/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,s=t[0],l=t[4],u=t[8],f=t[1],p=t[5],m=t[9],x=t[2],v=t[6],M=t[10],S=s+p+M;if(S>0){let T=.5/Math.sqrt(S+1);this._w=.25/T,this._x=(v-m)*T,this._y=(u-x)*T,this._z=(f-l)*T}else if(s>p&&s>M){let T=2*Math.sqrt(1+s-p-M);this._w=(v-m)/T,this._x=.25*T,this._y=(l+f)/T,this._z=(u+x)/T}else if(p>M){let T=2*Math.sqrt(1+p-s-M);this._w=(u-x)/T,this._x=(l+f)/T,this._y=.25*T,this._z=(m+v)/T}else{let T=2*Math.sqrt(1+M-s-p);this._w=(f-l)/T,this._x=(u+x)/T,this._y=(m+v)/T,this._z=.25*T}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let s=this.angleTo(e);if(s===0)return this;let l=Math.min(1,t/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let s=e._x,l=e._y,u=e._z,f=e._w,p=t._x,m=t._y,x=t._z,v=t._w;return this._x=s*v+f*p+l*x-u*m,this._y=l*v+f*m+u*p-s*x,this._z=u*v+f*x+s*m-l*p,this._w=f*v-s*p-l*m-u*x,this._onChangeCallback(),this}slerp(e,t){let s=e._x,l=e._y,u=e._z,f=e._w,p=this.dot(e);p<0&&(s=-s,l=-l,u=-u,f=-f,p=-p);let m=1-t;if(p<.9995){let x=Math.acos(p),v=Math.sin(x);m=Math.sin(m*x)/v,t=Math.sin(t*x)/v,this._x=this._x*m+s*t,this._y=this._y*m+l*t,this._z=this._z*m+u*t,this._w=this._w*m+f*t,this._onChangeCallback()}else this._x=this._x*m+s*t,this._y=this._y*m+l*t,this._z=this._z*m+u*t,this._w=this._w*m+f*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(t),u*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*t+u[3]*s+u[6]*l,this.y=u[1]*t+u[4]*s+u[7]*l,this.z=u[2]*t+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,s=this.y,l=this.z,u=e.elements,f=1/(u[3]*t+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*t+u[4]*s+u[8]*l+u[12])*f,this.y=(u[1]*t+u[5]*s+u[9]*l+u[13])*f,this.z=(u[2]*t+u[6]*s+u[10]*l+u[14])*f,this}applyQuaternion(e){let t=this.x,s=this.y,l=this.z,u=e.x,f=e.y,p=e.z,m=e.w,x=2*(f*l-p*s),v=2*(p*t-u*l),M=2*(u*s-f*t);return this.x=t+m*x+f*M-p*v,this.y=s+m*v+p*x-u*M,this.z=l+m*M+u*v-f*x,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*l,this.y=u[1]*t+u[5]*s+u[9]*l,this.z=u[2]*t+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(wt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let s=e.x,l=e.y,u=e.z,f=t.x,p=t.y,m=t.z;return this.x=l*m-u*p,this.y=u*f-s*m,this.z=s*p-l*f,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let s=this.dot(e)/t;return Math.acos(wt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return t*t+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){let l=Math.sin(t)*e;return this.x=l*Math.sin(s),this.y=Math.cos(t)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=l,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new j,td=new Ri,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,s,l,u,f,p,m,x){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,l,u,f,p,m,x)}set(e,t,s,l,u,f,p,m,x){let v=this.elements;return v[0]=e,v[1]=l,v[2]=p,v[3]=t,v[4]=u,v[5]=m,v[6]=s,v[7]=f,v[8]=x,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,l=t.elements,u=this.elements,f=s[0],p=s[3],m=s[6],x=s[1],v=s[4],M=s[7],S=s[2],T=s[5],C=s[8],L=l[0],A=l[3],w=l[6],B=l[1],G=l[4],N=l[7],W=l[2],k=l[5],E=l[8];return u[0]=f*L+p*B+m*W,u[3]=f*A+p*G+m*k,u[6]=f*w+p*N+m*E,u[1]=x*L+v*B+M*W,u[4]=x*A+v*G+M*k,u[7]=x*w+v*N+M*E,u[2]=S*L+T*B+C*W,u[5]=S*A+T*G+C*k,u[8]=S*w+T*N+C*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[1],l=e[2],u=e[3],f=e[4],p=e[5],m=e[6],x=e[7],v=e[8];return t*f*v-t*p*x-s*u*v+s*p*m+l*u*x-l*f*m}invert(){let e=this.elements,t=e[0],s=e[1],l=e[2],u=e[3],f=e[4],p=e[5],m=e[6],x=e[7],v=e[8],M=v*f-p*x,S=p*m-v*u,T=x*u-f*m,C=t*M+s*S+l*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/C;return e[0]=M*L,e[1]=(l*x-v*s)*L,e[2]=(p*s-l*f)*L,e[3]=S*L,e[4]=(v*t-l*m)*L,e[5]=(l*u-p*t)*L,e[6]=T*L,e[7]=(s*m-x*t)*L,e[8]=(f*t-s*u)*L,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,l,u,f,p){let m=Math.cos(u),x=Math.sin(u);return this.set(s*m,s*x,-s*(m*f+x*p)+f+e,-l*x,l*m,-l*(-x*f+m*p)+p+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,s=e.elements;for(let l=0;l<9;l++)if(t[l]!==s[l])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new pt,nd=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cv(){let a={enabled:!0,workingColorSpace:ta,spaces:{},convert:function(l,u,f){return this.enabled===!1||u===f||!u||!f||(this.spaces[u].transfer===Nt&&(l.r=Xi(l.r),l.g=Xi(l.g),l.b=Xi(l.b)),this.spaces[u].primaries!==this.spaces[f].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[f].fromXYZ)),this.spaces[f].transfer===Nt&&(l.r=dr(l.r),l.g=dr(l.g),l.b=dr(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ji?na:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,f){return l.copy(this.spaces[f].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return a.define({[ta]:{primaries:e,whitePoint:s,transfer:na,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:s,transfer:Nt,toXYZ:nd,fromXYZ:id,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),a}var It=Cv();function Xi(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function dr(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}var Qs,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Qs===void 0&&(Qs=ia("canvas")),Qs.width=e.width,Qs.height=e.height;let l=Qs.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=Qs}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);let l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let f=0;f<u.length;f++)u[f]=Xi(u[f]/255)*255;return s.putImageData(l,0,0),t}else if(e.data){let t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(Xi(t[s]/255)*255):t[s]=Xi(t[s]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rv=0,yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=wr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let f=0,p=l.length;f<p;f++)l[f].isDataTexture?u.push(su(l[f].image)):u.push(su(l[f]))}else u=su(l);s.url=u}return t||(e.images[this.uuid]=s),s}};function su(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?nl.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Iv=0,ru=new j,Rn=class a extends Ci{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,s=Ei,l=Ei,u=Cn,f=Bs,p=xi,m=Un,x=a.DEFAULT_ANISOTROPY,v=ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Iv++}),this.uuid=wr(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=f,this.anisotropy=x,this.format=p,this.internalFormat=null,this.type=m,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let s=e[t];if(s===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let l=this[t];if(l===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mr:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mr:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Ku;Rn.DEFAULT_ANISOTROPY=1;var qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,s=0,l=1){this.x=e,this.y=t,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,l){return this.x=e,this.y=t,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,s=this.y,l=this.z,u=this.w,f=e.elements;return this.x=f[0]*t+f[4]*s+f[8]*l+f[12]*u,this.y=f[1]*t+f[5]*s+f[9]*l+f[13]*u,this.z=f[2]*t+f[6]*s+f[10]*l+f[14]*u,this.w=f[3]*t+f[7]*s+f[11]*l+f[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wt(e.w,-1,1);this.w=2*Math.acos(t);let s=Math.sqrt(1-t*t);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/s,this.y=e.y/s,this.z=e.z/s),this}setAxisAngleFromRotationMatrix(e){let t,s,l,u,m=e.elements,x=m[0],v=m[4],M=m[8],S=m[1],T=m[5],C=m[9],L=m[2],A=m[6],w=m[10];if(Math.abs(v-S)<.01&&Math.abs(M-L)<.01&&Math.abs(C-A)<.01){if(Math.abs(v+S)<.1&&Math.abs(M+L)<.1&&Math.abs(C+A)<.1&&Math.abs(x+T+w-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let G=(x+1)/2,N=(T+1)/2,W=(w+1)/2,k=(v+S)/4,E=(M+L)/4,O=(C+A)/4;return G>N&&G>W?G<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(G),l=k/s,u=E/s):N>W?N<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(N),s=k/l,u=O/l):W<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(W),s=E/u,l=O/u),this.set(s,l,u,t),this}let B=Math.sqrt((A-C)*(A-C)+(M-L)*(M-L)+(S-v)*(S-v));return Math.abs(B)<.001&&(B=1),this.x=(A-C)/B,this.y=(M-L)/B,this.z=(S-v)/B,this.w=Math.acos((x+T+w-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let s=this.length();return this.divideScalar(s||1).multiplyScalar(wt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Ci{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];let l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Rn({width:e,height:t,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++){let p=this.textures[u],m=p.images?p.images[0]:p.image;m.width=e,m.height=t,m.depth=s,p.isData3DTexture!==!0&&(p.isArrayTexture=m.depth>1)}let l=this._depthTexture;this.textures.length===0&&l!==null&&l.renderTarget===this&&(l.image.width=e,l.image.height=t,l.image.depth=s),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let l=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(l)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends il{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}},sa=class extends Rn{constructor(e=null,t=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:l},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Rn{constructor(e=null,t=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:l},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ht=class a{static{this.prototype.isMatrix4=!0}constructor(e,t,s,l,u,f,p,m,x,v,M,S,T,C,L,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,l,u,f,p,m,x,v,M,S,T,C,L,A)}set(e,t,s,l,u,f,p,m,x,v,M,S,T,C,L,A){let w=this.elements;return w[0]=e,w[4]=t,w[8]=s,w[12]=l,w[1]=u,w[5]=f,w[9]=p,w[13]=m,w[2]=x,w[6]=v,w[10]=M,w[14]=S,w[3]=T,w[7]=C,w[11]=L,w[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){let t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,s=e.elements,l=1/er.setFromMatrixColumn(e,0).length(),u=1/er.setFromMatrixColumn(e,1).length(),f=1/er.setFromMatrixColumn(e,2).length();return t[0]=s[0]*l,t[1]=s[1]*l,t[2]=s[2]*l,t[3]=0,t[4]=s[4]*u,t[5]=s[5]*u,t[6]=s[6]*u,t[7]=0,t[8]=s[8]*f,t[9]=s[9]*f,t[10]=s[10]*f,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,s=e.x,l=e.y,u=e.z,f=Math.cos(s),p=Math.sin(s),m=Math.cos(l),x=Math.sin(l),v=Math.cos(u),M=Math.sin(u);if(e.order==="XYZ"){let S=f*v,T=f*M,C=p*v,L=p*M;t[0]=m*v,t[4]=-m*M,t[8]=x,t[1]=T+C*x,t[5]=S-L*x,t[9]=-p*m,t[2]=L-S*x,t[6]=C+T*x,t[10]=f*m}else if(e.order==="YXZ"){let S=m*v,T=m*M,C=x*v,L=x*M;t[0]=S+L*p,t[4]=C*p-T,t[8]=f*x,t[1]=f*M,t[5]=f*v,t[9]=-p,t[2]=T*p-C,t[6]=L+S*p,t[10]=f*m}else if(e.order==="ZXY"){let S=m*v,T=m*M,C=x*v,L=x*M;t[0]=S-L*p,t[4]=-f*M,t[8]=C+T*p,t[1]=T+C*p,t[5]=f*v,t[9]=L-S*p,t[2]=-f*x,t[6]=p,t[10]=f*m}else if(e.order==="ZYX"){let S=f*v,T=f*M,C=p*v,L=p*M;t[0]=m*v,t[4]=C*x-T,t[8]=S*x+L,t[1]=m*M,t[5]=L*x+S,t[9]=T*x-C,t[2]=-x,t[6]=p*m,t[10]=f*m}else if(e.order==="YZX"){let S=f*m,T=f*x,C=p*m,L=p*x;t[0]=m*v,t[4]=L-S*M,t[8]=C*M+T,t[1]=M,t[5]=f*v,t[9]=-p*v,t[2]=-x*v,t[6]=T*M+C,t[10]=S-L*M}else if(e.order==="XZY"){let S=f*m,T=f*x,C=p*m,L=p*x;t[0]=m*v,t[4]=-M,t[8]=x*v,t[1]=S*M+L,t[5]=f*v,t[9]=T*M-C,t[2]=C*M-T,t[6]=p*v,t[10]=L*M+S}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lv,e,Pv)}lookAt(e,t,s){let l=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),as.crossVectors(s,zn),as.lengthSq()===0&&(Math.abs(s.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),as.crossVectors(s,zn)),as.normalize(),go.crossVectors(zn,as),l[0]=as.x,l[4]=go.x,l[8]=zn.x,l[1]=as.y,l[5]=go.y,l[9]=zn.y,l[2]=as.z,l[6]=go.z,l[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let s=e.elements,l=t.elements,u=this.elements,f=s[0],p=s[4],m=s[8],x=s[12],v=s[1],M=s[5],S=s[9],T=s[13],C=s[2],L=s[6],A=s[10],w=s[14],B=s[3],G=s[7],N=s[11],W=s[15],k=l[0],E=l[4],O=l[8],Q=l[12],H=l[1],K=l[5],ce=l[9],J=l[13],ae=l[2],oe=l[6],xe=l[10],ie=l[14],Se=l[3],re=l[7],_e=l[11],Pe=l[15];return u[0]=f*k+p*H+m*ae+x*Se,u[4]=f*E+p*K+m*oe+x*re,u[8]=f*O+p*ce+m*xe+x*_e,u[12]=f*Q+p*J+m*ie+x*Pe,u[1]=v*k+M*H+S*ae+T*Se,u[5]=v*E+M*K+S*oe+T*re,u[9]=v*O+M*ce+S*xe+T*_e,u[13]=v*Q+M*J+S*ie+T*Pe,u[2]=C*k+L*H+A*ae+w*Se,u[6]=C*E+L*K+A*oe+w*re,u[10]=C*O+L*ce+A*xe+w*_e,u[14]=C*Q+L*J+A*ie+w*Pe,u[3]=B*k+G*H+N*ae+W*Se,u[7]=B*E+G*K+N*oe+W*re,u[11]=B*O+G*ce+N*xe+W*_e,u[15]=B*Q+G*J+N*ie+W*Pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],s=e[4],l=e[8],u=e[12],f=e[1],p=e[5],m=e[9],x=e[13],v=e[2],M=e[6],S=e[10],T=e[14],C=e[3],L=e[7],A=e[11],w=e[15],B=m*T-x*S,G=p*T-x*M,N=p*S-m*M,W=f*T-x*v,k=f*S-m*v,E=f*M-p*v;return t*(L*B-A*G+w*N)-s*(C*B-A*W+w*k)+l*(C*G-L*W+w*E)-u*(C*N-L*k+A*E)}determinantAffine(){let e=this.elements,t=e[0],s=e[4],l=e[8],u=e[1],f=e[5],p=e[9],m=e[2],x=e[6],v=e[10];return t*(f*v-p*x)-s*(u*v-p*m)+l*(u*x-f*m)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){let l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=t,l[14]=s),this}invert(){let e=this.elements,t=e[0],s=e[1],l=e[2],u=e[3],f=e[4],p=e[5],m=e[6],x=e[7],v=e[8],M=e[9],S=e[10],T=e[11],C=e[12],L=e[13],A=e[14],w=e[15],B=t*p-s*f,G=t*m-l*f,N=t*x-u*f,W=s*m-l*p,k=s*x-u*p,E=l*x-u*m,O=v*L-M*C,Q=v*A-S*C,H=v*w-T*C,K=M*A-S*L,ce=M*w-T*L,J=S*w-T*A,ae=B*J-G*ce+N*K+W*H-k*Q+E*O;if(ae===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let oe=1/ae;return e[0]=(p*J-m*ce+x*K)*oe,e[1]=(l*ce-s*J-u*K)*oe,e[2]=(L*E-A*k+w*W)*oe,e[3]=(S*k-M*E-T*W)*oe,e[4]=(m*H-f*J-x*Q)*oe,e[5]=(t*J-l*H+u*Q)*oe,e[6]=(A*N-C*E-w*G)*oe,e[7]=(v*E-S*N+T*G)*oe,e[8]=(f*ce-p*H+x*O)*oe,e[9]=(s*H-t*ce-u*O)*oe,e[10]=(C*k-L*N+w*B)*oe,e[11]=(M*N-v*k-T*B)*oe,e[12]=(p*Q-f*K-m*O)*oe,e[13]=(t*K-s*Q+l*O)*oe,e[14]=(L*G-C*W-A*B)*oe,e[15]=(v*W-M*G+S*B)*oe,this}scale(e){let t=this.elements,s=e.x,l=e.y,u=e.z;return t[0]*=s,t[4]*=l,t[8]*=u,t[1]*=s,t[5]*=l,t[9]*=u,t[2]*=s,t[6]*=l,t[10]*=u,t[3]*=s,t[7]*=l,t[11]*=u,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,l))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let s=Math.cos(t),l=Math.sin(t),u=1-s,f=e.x,p=e.y,m=e.z,x=u*f,v=u*p;return this.set(x*f+s,x*p-l*m,x*m+l*p,0,x*p+l*m,v*p+s,v*m-l*f,0,x*m-l*p,v*m+l*f,u*m*m+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,l,u,f){return this.set(1,s,u,0,e,1,f,0,t,l,1,0,0,0,0,1),this}compose(e,t,s){let l=this.elements,u=t._x,f=t._y,p=t._z,m=t._w,x=u+u,v=f+f,M=p+p,S=u*x,T=u*v,C=u*M,L=f*v,A=f*M,w=p*M,B=m*x,G=m*v,N=m*M,W=s.x,k=s.y,E=s.z;return l[0]=(1-(L+w))*W,l[1]=(T+N)*W,l[2]=(C-G)*W,l[3]=0,l[4]=(T-N)*k,l[5]=(1-(S+w))*k,l[6]=(A+B)*k,l[7]=0,l[8]=(C+G)*E,l[9]=(A-B)*E,l[10]=(1-(S+L))*E,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,t,s){let l=this.elements;e.x=l[12],e.y=l[13],e.z=l[14];let u=this.determinantAffine();if(u===0)return s.set(1,1,1),t.identity(),this;let f=er.set(l[0],l[1],l[2]).length(),p=er.set(l[4],l[5],l[6]).length(),m=er.set(l[8],l[9],l[10]).length();u<0&&(f=-f),ui.copy(this);let x=1/f,v=1/p,M=1/m;return ui.elements[0]*=x,ui.elements[1]*=x,ui.elements[2]*=x,ui.elements[4]*=v,ui.elements[5]*=v,ui.elements[6]*=v,ui.elements[8]*=M,ui.elements[9]*=M,ui.elements[10]*=M,t.setFromRotationMatrix(ui),s.x=f,s.y=p,s.z=m,this}makePerspective(e,t,s,l,u,f,p=Qn,m=!1){let x=this.elements,v=2*u/(t-e),M=2*u/(s-l),S=(t+e)/(t-e),T=(s+l)/(s-l),C,L;if(m)C=u/(f-u),L=f*u/(f-u);else if(p===Qn)C=-(f+u)/(f-u),L=-2*f*u/(f-u);else if(p===gr)C=-f/(f-u),L=-f*u/(f-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+p);return x[0]=v,x[4]=0,x[8]=S,x[12]=0,x[1]=0,x[5]=M,x[9]=T,x[13]=0,x[2]=0,x[6]=0,x[10]=C,x[14]=L,x[3]=0,x[7]=0,x[11]=-1,x[15]=0,this}makeOrthographic(e,t,s,l,u,f,p=Qn,m=!1){let x=this.elements,v=2/(t-e),M=2/(s-l),S=-(t+e)/(t-e),T=-(s+l)/(s-l),C,L;if(m)C=1/(f-u),L=f/(f-u);else if(p===Qn)C=-2/(f-u),L=-(f+u)/(f-u);else if(p===gr)C=-1/(f-u),L=-u/(f-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+p);return x[0]=v,x[4]=0,x[8]=0,x[12]=S,x[1]=0,x[5]=M,x[9]=0,x[13]=T,x[2]=0,x[6]=0,x[10]=C,x[14]=L,x[3]=0,x[7]=0,x[11]=0,x[15]=1,this}equals(e){let t=this.elements,s=e.elements;for(let l=0;l<16;l++)if(t[l]!==s[l])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){let s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}},er=new j,ui=new Ht,Lv=new j(0,0,0),Pv=new j(1,1,1),as=new j,go=new j,zn=new j,sd=new Ht,rd=new Ri,Ii=class a{constructor(e=0,t=0,s=0,l=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,l=this._order){return this._x=e,this._y=t,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){let l=e.elements,u=l[0],f=l[4],p=l[8],m=l[1],x=l[5],v=l[9],M=l[2],S=l[6],T=l[10];switch(t){case"XYZ":this._y=Math.asin(wt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,T),this._z=Math.atan2(-f,u)):(this._x=Math.atan2(S,x),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(p,T),this._z=Math.atan2(m,x)):(this._y=Math.atan2(-M,u),this._z=0);break;case"ZXY":this._x=Math.asin(wt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-M,T),this._z=Math.atan2(-f,x)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-wt(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(S,T),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-f,x));break;case"YZX":this._z=Math.asin(wt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,x),this._y=Math.atan2(-M,u)):(this._x=0,this._y=Math.atan2(p,T));break;case"XZY":this._z=Math.asin(-wt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(S,x),this._y=Math.atan2(p,u)):(this._x=Math.atan2(-v,T),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dv=0,ad=new j,tr=new Ri,Bi=new Ht,xo=new j,Xr=new j,Uv=new j,Ov=new Ri,od=new j(1,0,0),ld=new j(0,1,0),cd=new j(0,0,1),ud={type:"added"},Nv={type:"removed"},nr={type:"childadded",child:null},au={type:"childremoved",child:null},ou=!0,lu=!0,In=class a extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dv++}),this.uuid=wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new j,t=new Ii,s=new Ri,l=new j(1,1,1);function u(){s.setFromEuler(t,!1)}function f(){t.setFromQuaternion(s,void 0,!1)}t._onChange(u),s._onChange(f),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ht},normalMatrix:{value:new pt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=ou,this.matrixWorldAutoUpdate=lu,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(od,e)}rotateY(e){return this.rotateOnAxis(ld,e)}rotateZ(e){return this.rotateOnAxis(cd,e)}translateOnAxis(e,t){return ad.copy(e).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(od,e)}translateY(e){return this.translateOnAxis(ld,e)}translateZ(e){return this.translateOnAxis(cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?xo.copy(e):xo.set(e,t,s);let l=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Xr,xo,this.up):Bi.lookAt(xo,Xr,this.up),this.quaternion.setFromRotationMatrix(Bi),l&&(Bi.extractRotation(l.matrixWorld),tr.setFromRotationMatrix(Bi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ud),nr.child=e,this.dispatchEvent(nr),nr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nv),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ud),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,l=this.children.length;s<l;s++){let f=this.children[s].getObjectByProperty(e,t);if(f!==void 0)return f}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);let l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Uv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let s=0,l=t.length;s<l;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let s=0,l=t.length;s<l;s++)t[s].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,s=e.y,l=e.z,u=this.matrix.elements;u[12]+=t-u[0]*t-u[4]*s-u[8]*l,u[13]+=s-u[1]*t-u[5]*s-u[9]*l,u[14]+=l-u[2]*t-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let s=0,l=t.length;s<l;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){let l=this.parent;if(e===!0&&l!==null&&l.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){let u=this.children;for(let f=0,p=u.length;f<p;f++)u[f].updateWorldMatrix(!1,!0,s)}return s}toJSON(e){let t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,l.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(l.count=this.count),this.isInstancedMesh&&(l.type="InstancedMesh",l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(l.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(p=>({...p,boundingBox:p.boundingBox?p.boundingBox.toJSON():void 0,boundingSphere:p.boundingSphere?p.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(p=>({...p})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(p,m){return p[m.uuid]===void 0&&(p[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);let p=this.geometry.parameters;if(p!==void 0&&p.shapes!==void 0){let m=p.shapes;if(Array.isArray(m))for(let x=0,v=m.length;x<v;x++){let M=m[x];u(e.shapes,M)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let p=[];for(let m=0,x=this.material.length;m<x;m++)p.push(u(e.materials,this.material[m]));l.material=p}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let p=0;p<this.children.length;p++)l.children.push(this.children[p].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let p=0;p<this.animations.length;p++){let m=this.animations[p];l.animations.push(u(e.animations,m))}}if(t){let p=f(e.geometries),m=f(e.materials),x=f(e.textures),v=f(e.images),M=f(e.shapes),S=f(e.skeletons),T=f(e.animations),C=f(e.nodes);p.length>0&&(s.geometries=p),m.length>0&&(s.materials=m),x.length>0&&(s.textures=x),v.length>0&&(s.images=v),M.length>0&&(s.shapes=M),S.length>0&&(s.skeletons=S),T.length>0&&(s.animations=T),C.length>0&&(s.nodes=C)}return s.object=l,s;function f(p){let m=[];for(let x in p){let v=p[x];delete v.metadata,m.push(v)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){let l=e.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ou=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lu=e}};In.DEFAULT_UP=new j(0,1,0);var Wi=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fv={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let l=null,u=null,f=null,p=this._targetRay,m=this._grip,x=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(x&&e.hand){f=!0;for(let L of e.hand.values()){let A=t.getJointPose(L,s),w=this._getHandJoint(x,L);A!==null&&(w.matrix.fromArray(A.transform.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale),w.matrixWorldNeedsUpdate=!0,w.jointRadius=A.radius),w.visible=A!==null}let v=x.joints["index-finger-tip"],M=x.joints["thumb-tip"],S=v.position.distanceTo(M.position),T=.02,C=.005;x.inputState.pinching&&S>T+C?(x.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!x.inputState.pinching&&S<=T-C&&(x.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=t.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1,m.eventsEnabled&&m.dispatchEvent({type:"gripUpdated",data:e,target:this})));p!==null&&(l=t.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,this.dispatchEvent(Fv)))}return p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),x!==null&&(x.visible=f!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let s=new Wi;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function cu(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}var xt=class{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){let l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,s,l=It.workingColorSpace){return this.r=e,this.g=t,this.b=s,It.colorSpaceToWorking(this,l),this}setHSL(e,t,s,l=It.workingColorSpace){if(e=Ev(e,1),t=wt(t,0,1),s=wt(s,0,1),t===0)this.r=this.g=this.b=s;else{let u=s<=.5?s*(1+t):s+t-s*t,f=2*s-u;this.r=cu(f,u,e+1/3),this.g=cu(f,u,e),this.b=cu(f,u,e-1/3)}return It.colorSpaceToWorking(this,l),this}setStyle(e,t=wn){function s(u){u!==void 0&&parseFloat(u)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u,f=l[1],p=l[2];switch(f){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,t);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,t);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(p))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){let u=l[1],f=u.length;if(f===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,t);if(f===6)return this.setHex(parseInt(u,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let s=yp[e.toLowerCase()];return s!==void 0?this.setHex(s,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return It.workingToColorSpace(yn.copy(this),e),Math.round(wt(yn.r*255,0,255))*65536+Math.round(wt(yn.g*255,0,255))*256+Math.round(wt(yn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(yn.copy(this),t);let s=yn.r,l=yn.g,u=yn.b,f=Math.max(s,l,u),p=Math.min(s,l,u),m,x,v=(p+f)/2;if(p===f)m=0,x=0;else{let M=f-p;switch(x=v<=.5?M/(f+p):M/(2-f-p),f){case s:m=(l-u)/M+(l<u?6:0);break;case l:m=(u-s)/M+2;break;case u:m=(s-l)/M+4;break}m/=6}return e.h=m,e.s=x,e.l=v,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=wn){It.workingToColorSpace(yn.copy(this),e);let t=yn.r,s=yn.g,l=yn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,t,s){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Cs),hi.s===0&&(hi.h=Cs.h),Cs.s===0&&(Cs.h=hi.h);let s=tu(hi.h,Cs.h,t),l=tu(hi.s,Cs.s,t),u=tu(hi.l,Cs.l,t);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*t+u[3]*s+u[6]*l,this.g=u[1]*t+u[4]*s+u[7]*l,this.b=u[2]*t+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new xt;xt.NAMES=yp;var Ds=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new j,zi=new j,uu=new j,Gi=new j,ir=new j,sr=new j,hd=new j,hu=new j,fu=new j,du=new j,pu=new qt,mu=new qt,gu=new qt,aa=class a{constructor(e=new j,t=new j,s=new j){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,l){l.subVectors(s,t),fi.subVectors(e,t),l.cross(fi);let u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,t,s,l,u){fi.subVectors(l,t),zi.subVectors(s,t),uu.subVectors(e,t);let f=fi.dot(fi),p=fi.dot(zi),m=fi.dot(uu),x=zi.dot(zi),v=zi.dot(uu),M=f*x-p*p;if(M===0)return u.set(0,0,0),null;let S=1/M,T=(x*m-p*v)*S,C=(f*v-p*m)*S;return u.set(1-T-C,C,T)}static containsPoint(e,t,s,l){return this.getBarycoord(e,t,s,l,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,s,l,u,f,p,m){return this.getBarycoord(e,t,s,l,Gi)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,Gi.x),m.addScaledVector(f,Gi.y),m.addScaledVector(p,Gi.z),m)}static getInterpolatedAttribute(e,t,s,l,u,f){return pu.setScalar(0),mu.setScalar(0),gu.setScalar(0),pu.fromBufferAttribute(e,t),mu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,l),f.setScalar(0),f.addScaledVector(pu,u.x),f.addScaledVector(mu,u.y),f.addScaledVector(gu,u.z),f}static isFrontFacing(e,t,s,l){return fi.subVectors(s,t),zi.subVectors(e,t),fi.cross(zi).dot(l)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,l){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,t,s,l){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),fi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,l,u){return a.getInterpolation(e,this.a,this.b,this.c,t,s,l,u)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let s=this.a,l=this.b,u=this.c,f,p;ir.subVectors(l,s),sr.subVectors(u,s),hu.subVectors(e,s);let m=ir.dot(hu),x=sr.dot(hu);if(m<=0&&x<=0)return t.copy(s);fu.subVectors(e,l);let v=ir.dot(fu),M=sr.dot(fu);if(v>=0&&M<=v)return t.copy(l);let S=m*M-v*x;if(S<=0&&m>=0&&v<=0&&m-v>0)return f=m/(m-v),t.copy(s).addScaledVector(ir,f);du.subVectors(e,u);let T=ir.dot(du),C=sr.dot(du);if(C>=0&&T<=C)return t.copy(u);let L=T*x-m*C;if(L<=0&&x>=0&&C<=0)return p=x/(x-C),t.copy(s).addScaledVector(sr,p);let A=v*C-T*M;if(A<=0&&M-v>=0&&T-C>=0)return hd.subVectors(u,l),p=(M-v)/(M-v+(T-C)),t.copy(l).addScaledVector(hd,p);let w=1/(A+L+S);return f=L*w,p=S*w,t.copy(s).addScaledVector(ir,f).addScaledVector(sr,p)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let s=e.geometry;if(s!==void 0){let u=s.getAttribute("position");if(t===!0&&u!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let f=0,p=u.count;f<p;f++)e.isMesh===!0?e.getVertexPosition(f,di):di.fromBufferAttribute(u,f),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),yo.copy(s.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let l=e.children;for(let u=0,f=l.length;u<f;u++)this.expandByObject(l[u],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qr),vo.subVectors(this.max,qr),rr.subVectors(e.a,qr),ar.subVectors(e.b,qr),or.subVectors(e.c,qr),!xu(kv,rr,ar,or,vo)))return!1;os.subVectors(ar,rr),ls.subVectors(or,ar),Rs.subVectors(rr,or);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Rs.z,Rs.y,os.z,0,-os.x,ls.z,0,-ls.x,Rs.z,0,-Rs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Rs.y,Rs.x,0];return xu(t,rr,ar,or,vo)?(_o.crossVectors(os,ls),t=[_o.x,_o.y,_o.z],xu(t,rr,ar,or,vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new j,new j,new j,new j,new j,new j,new j,new j],di=new j,yo=new ti,rr=new j,ar=new j,or=new j,os=new j,ls=new j,Rs=new j,qr=new j,vo=new j,_o=new j,Is=new j,kv=[1,0,0,0,1,0,0,0,1];function xu(a,e,t,s,l){for(let u=0,f=a.length-3;u<=f;u+=3){Is.fromArray(a,u);let p=l.x*Math.abs(Is.x)+l.y*Math.abs(Is.y)+l.z*Math.abs(Is.z),m=e.dot(Is),x=t.dot(Is),v=s.dot(Is);if(Math.max(-Math.max(m,x,v),Math.min(m,x,v))>p)return!1}return!0}var an=new j,So=new Re,Bv=0,Vn=class extends Ci{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=dp,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=t.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXY(t,So.x,So.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,t,s,l,u){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Av(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wv(e,this.array)}};var oa=class extends Vn{constructor(e,t,s){super(new Uint16Array(e),t,s)}};var la=class extends Vn{constructor(e,t,s){super(new Uint32Array(e),t,s)}};var Dn=class extends Vn{constructor(e,t,s){super(new Float32Array(e),t,s)}},zv=new ti,Yr=new j,yu=new j,us=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let s=this.center;t!==void 0?s.copy(t):zv.setFromPoints(e).getCenter(s);let l=0;for(let u=0,f=e.length;u<f;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let s=Math.sqrt(t),l=(s-this.radius)*.5;this.center.addScaledVector(Yr,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(yu)),this.expandByPoint(Yr.copy(e.center).sub(yu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gv=0,jn=new Ht,vu=new In,lr=new j,Gn=new ti,Zr=new ti,Mi=new j,bo=new j,Mo=new j,qi=class a extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bv(e)?la:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let s=this.attributes.normal;if(s!==void 0){let u=new pt().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}let l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,s){return jn.makeTranslation(e,t,s),this.applyMatrix4(jn),this}scale(e,t,s){return jn.makeScale(e,t,s),this.applyMatrix4(jn),this}lookAt(e){return vu.lookAt(e),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let s=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];s.push(f.x,f.y,f.z||0)}this.setAttribute("position",new Dn(s,3))}else{let s=Math.min(e.length,t.count);for(let l=0;l<s;l++){let u=e[l];t.setXYZ(l,u.x,u.y,u.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,l=t.length;s<l;s++){let u=t[s];Gn.setFromBufferAttribute(u),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,Gn.min),Mo.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let s=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let u=0,f=t.length;u<f;u++){let p=t[u];Zr.setFromBufferAttribute(p),this.morphTargetsRelative?(bo.addVectors(Gn.min,Zr.min),Mo.addVectors(Gn.max,Zr.max),Gn.expandByPoint(bo),Gn.expandByPoint(Mo)):(Gn.expandByPoint(Zr.min),Gn.expandByPoint(Zr.max))}Gn.getCenter(s);let l=0;for(let u=0,f=e.count;u<f;u++)Mi.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Mi));if(t)for(let u=0,f=t.length;u<f;u++){let p=t[u],m=this.morphTargetsRelative;for(let x=0,v=p.count;x<v;x++)Mi.fromBufferAttribute(p,x),m&&(lr.fromBufferAttribute(e,x),Mi.add(lr)),l=Math.max(l,s.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let s=t.position,l=t.normal,u=t.uv,f=this.getAttribute("tangent");(f===void 0||f.count!==s.count)&&(f=new Vn(new Float32Array(4*s.count),4),this.setAttribute("tangent",f));let p=[],m=[],x=new Uint8Array(s.count);for(let Q=0;Q<s.count;Q++)p[Q]=new j,m[Q]=new j;let v=new j,M=new j,S=new j,T=new Re,C=new Re,L=new Re,A=new j,w=new j;function B(Q,H,K){x[Q]=x[H]=x[K]=1,v.fromBufferAttribute(s,Q),M.fromBufferAttribute(s,H),S.fromBufferAttribute(s,K),T.fromBufferAttribute(u,Q),C.fromBufferAttribute(u,H),L.fromBufferAttribute(u,K),M.sub(v),S.sub(v),C.sub(T),L.sub(T);let ce=1/(C.x*L.y-L.x*C.y);isFinite(ce)&&(A.copy(M).multiplyScalar(L.y).addScaledVector(S,-C.y).multiplyScalar(ce),w.copy(S).multiplyScalar(C.x).addScaledVector(M,-L.x).multiplyScalar(ce),p[Q].add(A),p[H].add(A),p[K].add(A),m[Q].add(w),m[H].add(w),m[K].add(w))}let G=this.groups;G.length===0&&(G=[{start:0,count:e.count}]);for(let Q=0,H=G.length;Q<H;++Q){let K=G[Q],ce=K.start,J=K.count;for(let ae=ce,oe=Math.min(e.count,ce+J);ae<oe;ae+=3)B(e.getX(ae+0),e.getX(ae+1),e.getX(ae+2))}let N=new j,W=new j,k=new j,E=new j;function O(Q){k.fromBufferAttribute(l,Q),E.copy(k);let H=p[Q];N.copy(H),N.sub(k.multiplyScalar(k.dot(H))).normalize(),N.lengthSq()===0&&(Math.abs(E.x)<.9?N.set(1,0,0):N.set(0,1,0),N.crossVectors(E,N).normalize()),W.crossVectors(E,H);let ce=W.dot(m[Q])<0?-1:1;f.setXYZW(Q,N.x,N.y,N.z,ce)}for(let Q=0,H=s.count;Q<H;++Q)x[Q]&&O(Q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let S=0,T=s.count;S<T;S++)s.setXYZ(S,0,0,0);let l=new j,u=new j,f=new j,p=new j,m=new j,x=new j,v=new j,M=new j;if(e)for(let S=0,T=e.count;S<T;S+=3){let C=e.getX(S+0),L=e.getX(S+1),A=e.getX(S+2);l.fromBufferAttribute(t,C),u.fromBufferAttribute(t,L),f.fromBufferAttribute(t,A),v.subVectors(f,u),M.subVectors(l,u),v.cross(M),p.fromBufferAttribute(s,C),m.fromBufferAttribute(s,L),x.fromBufferAttribute(s,A),p.add(v),m.add(v),x.add(v),s.setXYZ(C,p.x,p.y,p.z),s.setXYZ(L,m.x,m.y,m.z),s.setXYZ(A,x.x,x.y,x.z)}else for(let S=0,T=t.count;S<T;S+=3)l.fromBufferAttribute(t,S+0),u.fromBufferAttribute(t,S+1),f.fromBufferAttribute(t,S+2),v.subVectors(f,u),M.subVectors(l,u),v.cross(M),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(p,m){let x=p.array,v=p.itemSize,M=p.normalized,S=new x.constructor(m.length*v),T=0,C=0;for(let L=0,A=m.length;L<A;L++){p.isInterleavedBufferAttribute?T=m[L]*p.data.stride+p.offset:T=m[L]*v;for(let w=0;w<v;w++)S[C++]=x[T++]}return new Vn(S,v,M)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,s=this.index.array,l=this.attributes;for(let p in l){let m=l[p],x=e(m,s);t.setAttribute(p,x)}let u=this.morphAttributes;for(let p in u){let m=[],x=u[p];for(let v=0,M=x.length;v<M;v++){let S=x[v],T=e(S,s);m.push(T)}t.morphAttributes[p]=m}t.morphTargetsRelative=this.morphTargetsRelative;let f=this.groups;for(let p=0,m=f.length;p<m;p++){let x=f[p];t.addGroup(x.start,x.count,x.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let m=this.parameters;for(let x in m)m[x]!==void 0&&(e[x]=m[x]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let s=this.attributes;for(let m in s){let x=s[m];e.data.attributes[m]=x.toJSON(e.data)}let l={},u=!1;for(let m in this.morphAttributes){let x=this.morphAttributes[m],v=[];for(let M=0,S=x.length;M<S;M++){let T=x[M];v.push(T.toJSON(e.data))}v.length>0&&(l[m]=v,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);let f=this.groups;f.length>0&&(e.data.groups=JSON.parse(JSON.stringify(f)));let p=this.boundingSphere;return p!==null&&(e.data.boundingSphere=p.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let s=e.index;s!==null&&this.setIndex(s.clone());let l=e.attributes;for(let x in l){let v=l[x];this.setAttribute(x,v.clone(t))}let u=e.morphAttributes;for(let x in u){let v=[],M=u[x];for(let S=0,T=M.length;S<T;S++)v.push(M[S].clone(t));this.morphAttributes[x]=v}this.morphTargetsRelative=e.morphTargetsRelative;let f=e.groups;for(let x=0,v=f.length;x<v;x++){let M=f[x];this.addGroup(M.start,M.count,M.materialIndex)}let p=e.boundingBox;p!==null&&(this.boundingBox=p.clone());let m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var _u=new j,Vv=new j,Hv=new pt,pi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,l){return this.normal.set(e,t,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){let l=_u.subVectors(s,t).cross(Vv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){let l=e.delta(_u),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let f=-(e.start.dot(this.normal)+this.constant)/u;return s===!0&&(f<0||f>1)?null:t.copy(e.start).addScaledVector(l,f)}intersectsLine(e){let t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let s=t||Hv.getNormalMatrix(e),l=this.coplanarPoint(_u).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wv=0,Yi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wv++}),this.uuid=wr(),this.name="",this.type="Material",this.blending=Er,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Wu,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let s=e[t];if(s===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let l=this[t];if(l===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[t]=s}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){let f=[];for(let p in u){let m=u[p];delete m.metadata,f.push(m)}return f}if(t){let u=l(e.textures),f=l(e.images);u.length>0&&(s.textures=u),f.length>0&&(s.images=f)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new pi().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Re().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,s=null;if(t!==null){let l=t.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=t[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new j,Su=new j,To=new j,Eo=new j,rl=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,s,l){Su.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(Su);let u=e.distanceTo(t)*.5,f=-this.direction.dot(To),p=Eo.dot(this.direction),m=-Eo.dot(To),x=Eo.lengthSq(),v=Math.abs(1-f*f),M,S,T,C;if(v>0)if(M=f*m-p,S=f*p-m,C=u*v,M>=0)if(S>=-C)if(S<=C){let L=1/v;M*=L,S*=L,T=M*(M+f*S+2*p)+S*(f*M+S+2*m)+x}else S=u,M=Math.max(0,-(f*S+p)),T=-M*M+S*(S+2*m)+x;else S=-u,M=Math.max(0,-(f*S+p)),T=-M*M+S*(S+2*m)+x;else S<=-C?(M=Math.max(0,-(-f*u+p)),S=M>0?-u:Math.min(Math.max(-u,-m),u),T=-M*M+S*(S+2*m)+x):S<=C?(M=0,S=Math.min(Math.max(-u,-m),u),T=S*(S+2*m)+x):(M=Math.max(0,-(f*u+p)),S=M>0?u:Math.min(Math.max(-u,-m),u),T=-M*M+S*(S+2*m)+x);else S=f>0?-u:u,M=Math.max(0,-(f*S+p)),T=-M*M+S*(S+2*m)+x;return s&&s.copy(this.origin).addScaledVector(this.direction,M),l&&l.copy(Su).addScaledVector(To,S),T}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let s=Hi.dot(this.direction),l=Hi.dot(Hi)-s*s,u=e.radius*e.radius;if(l>u)return null;let f=Math.sqrt(u-l),p=s-f,m=s+f;return m<0?null:p<0?this.at(m,t):this.at(p,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){let s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,l,u,f,p,m,x=1/this.direction.x,v=1/this.direction.y,M=1/this.direction.z,S=this.origin;return x>=0?(s=(e.min.x-S.x)*x,l=(e.max.x-S.x)*x):(s=(e.max.x-S.x)*x,l=(e.min.x-S.x)*x),v>=0?(u=(e.min.y-S.y)*v,f=(e.max.y-S.y)*v):(u=(e.max.y-S.y)*v,f=(e.min.y-S.y)*v),s>f||u>l||((u>s||isNaN(s))&&(s=u),(f<l||isNaN(l))&&(l=f),M>=0?(p=(e.min.z-S.z)*M,m=(e.max.z-S.z)*M):(p=(e.max.z-S.z)*M,m=(e.min.z-S.z)*M),s>m||p>l)||((p>s||s!==s)&&(s=p),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,s,l,u){let f=this.origin,p=this.direction,m=p.x,x=p.y,v=p.z,M=e.x-f.x,S=e.y-f.y,T=e.z-f.z,C=t.x-f.x,L=t.y-f.y,A=t.z-f.z,w=s.x-f.x,B=s.y-f.y,G=s.z-f.z,N=Math.abs(m),W=Math.abs(x),k=Math.abs(v),E,O,Q,H,K,ce,J,ae,oe,xe,ie,Se;if(N>=W&&N>=k?(Q=m,ce=M,oe=C,Se=w,m>=0?(E=x,O=v,H=S,K=T,J=L,ae=A,xe=B,ie=G):(E=v,O=x,H=T,K=S,J=A,ae=L,xe=G,ie=B)):W>=k?(Q=x,ce=S,oe=L,Se=B,x>=0?(E=v,O=m,H=T,K=M,J=A,ae=C,xe=G,ie=w):(E=m,O=v,H=M,K=T,J=C,ae=A,xe=w,ie=G)):(Q=v,ce=T,oe=A,Se=G,v>=0?(E=m,O=x,H=M,K=S,J=C,ae=L,xe=w,ie=B):(E=x,O=m,H=S,K=M,J=L,ae=C,xe=B,ie=w)),Q===0)return null;let re=E/Q,_e=O/Q,Pe=1/Q,Xe=H-re*ce,dt=K-_e*ce,pe=J-re*oe,Be=ae-_e*oe,We=xe-re*Se,it=ie-_e*Se,ke=We*Be-it*pe,ye=Xe*it-dt*We,Bt=pe*dt-Be*Xe;if(l){if(ke<0||ye<0||Bt<0)return null}else if((ke<0||ye<0||Bt<0)&&(ke>0||ye>0||Bt>0))return null;let rt=ke+ye+Bt;if(rt===0)return null;let _t=Pe*(ke*ce+ye*oe+Bt*Se);return(rt>0?_t<0:_t>0)?null:this.at(_t/rt,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},al=class extends Yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fd=new Ht,Ls=new rl,Ao=new us,dd=new j,wo=new j,Co=new j,Ro=new j,pd=new j,md=new j,gd=new j,Io=new Re,Lo=new Re,Po=new Re,bu=new qt,Do=new qt,xd=new j,Uo=new j,tn=class extends In{constructor(e=new qi,t=new al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){let l=t[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,f=l.length;u<f;u++){let p=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[p]=u}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,s){let l=this.geometry,u=l.attributes[e],f=l.morphAttributes[e],p=l.morphTargetsRelative;s.fromBufferAttribute(u,t);let m=this.morphTargetInfluences;if(f&&m){Do.setScalar(0);for(let x=0,v=f.length;x<v;x++){let M=m[x];M!==0&&(bu.fromBufferAttribute(f[x],t),p?Do.addScaledVector(bu,M):Do.addScaledVector(bu.sub(s),M))}s.add(Do)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ao.copy(s.boundingSphere),Ao.applyMatrix4(u),Ls.copy(e.ray).recast(e.near),!(Ao.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Ao,dd)===null||Ls.origin.distanceToSquared(dd)>(e.far-e.near)**2))&&(fd.copy(u).invert(),Ls.copy(e.ray).applyMatrix4(fd),!(s.boundingBox!==null&&Ls.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,s){let l,u=this.geometry,f=this.material,p=u.index,m=u.attributes.position,x=u.attributes.uv,v=u.attributes.uv1,M=u.attributes.normal,S=u.groups,T=u.drawRange;if(p!==null)if(Array.isArray(f))for(let C=0,L=S.length;C<L;C++){let A=S[C],w=f[A.materialIndex],B=Math.max(A.start,T.start),G=Math.min(p.count,Math.min(A.start+A.count,T.start+T.count));for(let N=B,W=G;N<W;N+=3){let k=p.getX(N),E=p.getX(N+1),O=p.getX(N+2);l=Oo(this,w,e,s,x,v,M,k,E,O),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=A.materialIndex,t.push(l))}}else{let C=Math.max(0,T.start),L=Math.min(p.count,T.start+T.count);for(let A=C,w=L;A<w;A+=3){let B=p.getX(A),G=p.getX(A+1),N=p.getX(A+2);l=Oo(this,f,e,s,x,v,M,B,G,N),l&&(l.faceIndex=Math.floor(A/3),t.push(l))}}else if(m!==void 0)if(Array.isArray(f))for(let C=0,L=S.length;C<L;C++){let A=S[C],w=f[A.materialIndex],B=Math.max(A.start,T.start),G=Math.min(m.count,Math.min(A.start+A.count,T.start+T.count));for(let N=B,W=G;N<W;N+=3){let k=N,E=N+1,O=N+2;l=Oo(this,w,e,s,x,v,M,k,E,O),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=A.materialIndex,t.push(l))}}else{let C=Math.max(0,T.start),L=Math.min(m.count,T.start+T.count);for(let A=C,w=L;A<w;A+=3){let B=A,G=A+1,N=A+2;l=Oo(this,f,e,s,x,v,M,B,G,N),l&&(l.faceIndex=Math.floor(A/3),t.push(l))}}}};function Xv(a,e,t,s,l,u,f,p){let m;if(e.side===dn?m=s.intersectTriangle(f,u,l,!0,p):m=s.intersectTriangle(l,u,f,e.side===gs,p),m===null)return null;Uo.copy(p),Uo.applyMatrix4(a.matrixWorld);let x=t.ray.origin.distanceTo(Uo);return x<t.near||x>t.far?null:{distance:x,point:Uo.clone(),object:a}}function Oo(a,e,t,s,l,u,f,p,m,x){a.getVertexAttribute("position",p,wo),a.getVertexAttribute("position",m,Co),a.getVertexAttribute("position",x,Ro);let v=Xv(a,e,t,s,wo,Co,Ro,xd);if(v){let M=new j;aa.getBarycoord(xd,wo,Co,Ro,M),l&&(a.getVertexAttribute("uv",p,Io),a.getVertexAttribute("uv",m,Lo),a.getVertexAttribute("uv",x,Po),v.uv=new Re().addScaledVector(Io,M.x).addScaledVector(Lo,M.y).addScaledVector(Po,M.z)),u&&(a.getVertexAttribute("uv1",p,Io),a.getVertexAttribute("uv1",m,Lo),a.getVertexAttribute("uv1",x,Po),v.uv1=new Re().addScaledVector(Io,M.x).addScaledVector(Lo,M.y).addScaledVector(Po,M.z)),f&&(a.getVertexAttribute("normal",p,pd),a.getVertexAttribute("normal",m,md),a.getVertexAttribute("normal",x,gd),v.normal=new j().addScaledVector(pd,M.x).addScaledVector(md,M.y).addScaledVector(gd,M.z),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));let S={a:p,b:m,c:x,normal:new j,materialIndex:0};aa.getNormal(wo,Co,Ro,S.normal),v.face=S,v.barycoord=M}return v}var ca=class extends Rn{constructor(e=null,t=1,s=1,l,u,f,p,m,x=Kt,v=Kt,M,S){super(null,f,p,m,x,v,l,u,M,S),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends Vn{constructor(e,t,s,l=1){super(e,t,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cr=new Ht,yd=new Ht,No=[],vd=new ti,qv=new Ht,$r=new tn,Jr=new us,ha=class extends tn{constructor(e,t,s){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,qv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<t;s++)this.getMatrixAt(s,cr),vd.copy(e.boundingBox).applyMatrix4(cr),this.boundingBox.union(vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<t;s++)this.getMatrixAt(s,cr),Jr.copy(e.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let s=t.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,f=e*u+1;for(let p=0;p<s.length;p++)s[p]=l[f+p]}raycast(e,t){let s=this.matrixWorld,l=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(s),e.ray.intersectsSphere(Jr)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,cr),yd.multiplyMatrices(s,cr),$r.matrixWorld=yd,$r.raycast(e,No);for(let f=0,p=No.length;f<p;f++){let m=No[f];m.instanceId=u,m.object=this,t.push(m)}No.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let s=t.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(l*this.count),l,this.count,Ul,qn));let u=this.morphTexture.source.data.data,f=0;for(let x=0;x<s.length;x++)f+=s[x];let p=this.geometry.morphTargetsRelative?1:1-f,m=l*e;return u[m]=p,u.set(s,m+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new us,Yv=new Re(.5,.5),Fo=new j,hs=class{constructor(e=new pi,t=new pi,s=new pi,l=new pi,u=new pi,f=new pi){this.planes=[e,t,s,l,u,f]}set(e,t,s,l,u,f){let p=this.planes;return p[0].copy(e),p[1].copy(t),p[2].copy(s),p[3].copy(l),p[4].copy(u),p[5].copy(f),this}copy(e){let t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Qn,s=!1){let l=this.planes,u=e.elements,f=u[0],p=u[1],m=u[2],x=u[3],v=u[4],M=u[5],S=u[6],T=u[7],C=u[8],L=u[9],A=u[10],w=u[11],B=u[12],G=u[13],N=u[14],W=u[15];if(l[0].setComponents(x-f,T-v,w-C,W-B).normalize(),l[1].setComponents(x+f,T+v,w+C,W+B).normalize(),l[2].setComponents(x+p,T+M,w+L,W+G).normalize(),l[3].setComponents(x-p,T-M,w-L,W-G).normalize(),s)l[4].setComponents(m,S,A,N).normalize(),l[5].setComponents(x-m,T-S,w-A,W-N).normalize();else if(l[4].setComponents(x-m,T-S,w-A,W-N).normalize(),t===Qn)l[5].setComponents(x+m,T+S,w+A,W+N).normalize();else if(t===gr)l[5].setComponents(m,S,A,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=Yv.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(t[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){let t=this.planes;for(let s=0;s<6;s++){let l=t[s];if(Fo.x=l.normal.x>0?e.max.x:e.min.x,Fo.y=l.normal.y>0?e.max.y:e.min.y,Fo.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_d=new Ht,ol=class a{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,s=this._frustums;for(let l=0;l<t.length;l++){let u=t[l];_d.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new hs),s[l].setFromProjectionMatrix(_d,u.coordinateSystem,u.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,s=e._frustums;for(let l=0;l<e._count;l++)t[l]===void 0&&(t[l]=new hs),t[l].copy(s[l]);return this._count=e._count,this}clone(){return new a().copy(this)}};var fa=class extends Rn{constructor(e=[],t=Ki,s,l,u,f,p,m,x,v){super(e,t,s,l,u,f,p,m,x,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Rn{constructor(e,t,s,l,u,f,p,m,x){super(e,t,s,l,u,f,p,m,x),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Rn{constructor(e,t,s=mi,l,u,f,p=Kt,m=Kt,x,v=wi,M=1){if(v!==wi&&v!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let S={width:e,height:t,depth:M};super(S,l,u,f,p,m,v,s,x),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends Zi{constructor(e,t=mi,s=Ki,l,u,f=Kt,p=Kt,m,x=wi){let v={width:e,height:e,depth:1},M=[v,v,v,v,v,v];super(e,e,t,s,l,u,f,p,m,x),this.image=M,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fs=class a extends qi{constructor(e=1,t=1,s=1,l=1,u=1,f=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:l,heightSegments:u,depthSegments:f};let p=this;l=Math.floor(l),u=Math.floor(u),f=Math.floor(f);let m=[],x=[],v=[],M=[],S=0,T=0;C("z","y","x",-1,-1,s,t,e,f,u,0),C("z","y","x",1,-1,s,t,-e,f,u,1),C("x","z","y",1,1,e,s,t,l,f,2),C("x","z","y",1,-1,e,s,-t,l,f,3),C("x","y","z",1,-1,e,t,s,l,u,4),C("x","y","z",-1,-1,e,t,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new Dn(x,3)),this.setAttribute("normal",new Dn(v,3)),this.setAttribute("uv",new Dn(M,2));function C(L,A,w,B,G,N,W,k,E,O,Q){let H=N/E,K=W/O,ce=N/2,J=W/2,ae=k/2,oe=E+1,xe=O+1,ie=0,Se=0,re=new j;for(let _e=0;_e<xe;_e++){let Pe=_e*K-J;for(let Xe=0;Xe<oe;Xe++){let dt=Xe*H-ce;re[L]=dt*B,re[A]=Pe*G,re[w]=ae,x.push(re.x,re.y,re.z),re[L]=0,re[A]=0,re[w]=k>0?1:-1,v.push(re.x,re.y,re.z),M.push(Xe/E),M.push(1-_e/O),ie+=1}}for(let _e=0;_e<O;_e++)for(let Pe=0;Pe<E;Pe++){let Xe=S+Pe+oe*_e,dt=S+Pe+oe*(_e+1),pe=S+(Pe+1)+oe*(_e+1),Be=S+(Pe+1)+oe*_e;m.push(Xe,dt,Be),m.push(dt,pe,Be),Se+=6}p.addGroup(T,Se,Q),T+=Se,S+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let s=this.getUtoTmapping(e);return this.getPoint(s,t)}getPoints(e=5){let t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return t}getSpacedPoints(e=5){let t=[];for(let s=0;s<=e;s++)t.push(this.getPointAt(s/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],s,l=this.getPoint(0),u=0;t.push(0);for(let f=1;f<=e;f++)s=this.getPoint(f/e),u+=s.distanceTo(l),t.push(u),l=s;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let s=this.getLengths(),l=0,u=s.length,f;t?f=t:f=e*s[u-1];let p=0,m=u-1,x;for(;p<=m;)if(l=Math.floor(p+(m-p)/2),x=s[l]-f,x<0)p=l+1;else if(x>0)m=l-1;else{m=l;break}if(l=m,s[l]===f)return l/(u-1);let v=s[l],S=s[l+1]-v,T=(f-v)/S;return(l+T)/(u-1)}getTangent(e,t){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);let f=this.getPoint(l),p=this.getPoint(u),m=t||(f.isVector2?new Re:new j);return m.copy(p).sub(f).normalize(),m}getTangentAt(e,t){let s=this.getUtoTmapping(e);return this.getTangent(s,t)}computeFrenetFrames(e,t=!1){let s=new j,l=[],u=[],f=[],p=new j,m=new Ht;for(let T=0;T<=e;T++){let C=T/e;l[T]=this.getTangentAt(C,new j)}u[0]=new j,f[0]=new j;let x=Number.MAX_VALUE,v=Math.abs(l[0].x),M=Math.abs(l[0].y),S=Math.abs(l[0].z);v<=x&&(x=v,s.set(1,0,0)),M<=x&&(x=M,s.set(0,1,0)),S<=x&&s.set(0,0,1),p.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],p),f[0].crossVectors(l[0],u[0]);for(let T=1;T<=e;T++){if(u[T]=u[T-1].clone(),f[T]=f[T-1].clone(),p.crossVectors(l[T-1],l[T]),p.length()>Number.EPSILON){p.normalize();let C=Math.acos(wt(l[T-1].dot(l[T]),-1,1));u[T].applyMatrix4(m.makeRotationAxis(p,C))}f[T].crossVectors(l[T],u[T])}if(t===!0){let T=Math.acos(wt(u[0].dot(u[e]),-1,1));T/=e,l[0].dot(p.crossVectors(u[0],u[e]))>0&&(T=-T);for(let C=1;C<=e;C++)u[C].applyMatrix4(m.makeRotationAxis(l[C],T*C)),f[C].crossVectors(l[C],u[C])}return{tangents:l,normals:u,binormals:f}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Wn{constructor(e=0,t=0,s=1,l=1,u=0,f=Math.PI*2,p=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=f,this.aClockwise=p,this.aRotation=m}getPoint(e,t=new Re){let s=t,l=Math.PI*2,u=this.aEndAngle-this.aStartAngle,f=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(f?u=0:u=l),this.aClockwise===!0&&!f&&(u===l?u=-l:u=u-l);let p=this.aStartAngle+e*u,m=this.aX+this.xRadius*Math.cos(p),x=this.aY+this.yRadius*Math.sin(p);if(this.aRotation!==0){let v=Math.cos(this.aRotation),M=Math.sin(this.aRotation),S=m-this.aX,T=x-this.aY;m=S*v-T*M+this.aX,x=S*M+T*v+this.aY}return s.set(m,x)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends _r{constructor(e,t,s,l,u,f){super(e,t,s,s,l,u,f),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let a=0,e=0,t=0,s=0;function l(u,f,p,m){a=u,e=p,t=-3*u+3*f-2*p-m,s=2*u-2*f+p+m}return{initCatmullRom:function(u,f,p,m,x){l(f,p,x*(p-u),x*(m-f))},initNonuniformCatmullRom:function(u,f,p,m,x,v,M){let S=(f-u)/x-(p-u)/(x+v)+(p-f)/v,T=(p-f)/v-(m-f)/(v+M)+(m-p)/M;S*=v,T*=v,l(f,p,S,T)},calc:function(u){let f=u*u,p=f*u;return a+e*u+t*f+s*p}}}var Sd=new j,bd=new j,Mu=new hh,Tu=new hh,Eu=new hh,cl=class extends Wn{constructor(e=[],t=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=s,this.tension=l}getPoint(e,t=new j){let s=t,l=this.points,u=l.length,f=(u-(this.closed?0:1))*e,p=Math.floor(f),m=f-p;this.closed?p+=p>0?0:(Math.floor(Math.abs(p)/u)+1)*u:m===0&&p===u-1&&(p=u-2,m=1);let x,v;this.closed||p>0?x=l[(p-1)%u]:(bd.subVectors(l[0],l[1]).add(l[0]),x=bd);let M=l[p%u],S=l[(p+1)%u];if(this.closed||p+2<u?v=l[(p+2)%u]:(Sd.subVectors(l[u-1],l[u-2]).add(l[u-1]),v=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let T=this.curveType==="chordal"?.5:.25,C=Math.pow(x.distanceToSquared(M),T),L=Math.pow(M.distanceToSquared(S),T),A=Math.pow(S.distanceToSquared(v),T);L<1e-4&&(L=1),C<1e-4&&(C=L),A<1e-4&&(A=L),Mu.initNonuniformCatmullRom(x.x,M.x,S.x,v.x,C,L,A),Tu.initNonuniformCatmullRom(x.y,M.y,S.y,v.y,C,L,A),Eu.initNonuniformCatmullRom(x.z,M.z,S.z,v.z,C,L,A)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(x.x,M.x,S.x,v.x,this.tension),Tu.initCatmullRom(x.y,M.y,S.y,v.y,this.tension),Eu.initCatmullRom(x.z,M.z,S.z,v.z,this.tension));return s.set(Mu.calc(m),Tu.calc(m),Eu.calc(m)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let l=e.points[t];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){let l=this.points[t];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let l=e.points[t];this.points.push(new j().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Md(a,e,t,s,l){let u=(s-e)*.5,f=(l-t)*.5,p=a*a,m=a*p;return(2*t-2*s+u+f)*m+(-3*t+3*s-2*u-f)*p+u*a+t}function Zv(a,e){let t=1-a;return t*t*e}function $v(a,e){return 2*(1-a)*a*e}function Jv(a,e){return a*a*e}function jr(a,e,t,s){return Zv(a,e)+$v(a,t)+Jv(a,s)}function Kv(a,e){let t=1-a;return t*t*t*e}function jv(a,e){let t=1-a;return 3*t*t*a*e}function Qv(a,e){return 3*(1-a)*a*a*e}function e_(a,e){return a*a*a*e}function Qr(a,e,t,s,l){return Kv(a,e)+jv(a,t)+Qv(a,s)+e_(a,l)}var ga=class extends Wn{constructor(e=new Re,t=new Re,s=new Re,l=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=s,this.v3=l}getPoint(e,t=new Re){let s=t,l=this.v0,u=this.v1,f=this.v2,p=this.v3;return s.set(Qr(e,l.x,u.x,f.x,p.x),Qr(e,l.y,u.y,f.y,p.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Wn{constructor(e=new j,t=new j,s=new j,l=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=s,this.v3=l}getPoint(e,t=new j){let s=t,l=this.v0,u=this.v1,f=this.v2,p=this.v3;return s.set(Qr(e,l.x,u.x,f.x,p.x),Qr(e,l.y,u.y,f.y,p.y),Qr(e,l.z,u.z,f.z,p.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends Wn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Wn{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let s=t;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Wn{constructor(e=new Re,t=new Re,s=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new Re){let s=t,l=this.v0,u=this.v1,f=this.v2;return s.set(jr(e,l.x,u.x,f.x),jr(e,l.y,u.y,f.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Wn{constructor(e=new j,t=new j,s=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=s}getPoint(e,t=new j){let s=t,l=this.v0,u=this.v1,f=this.v2;return s.set(jr(e,l.x,u.x,f.x),jr(e,l.y,u.y,f.y),jr(e,l.z,u.z,f.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let s=t,l=this.points,u=(l.length-1)*e,f=Math.floor(u),p=u-f,m=l[f===0?f:f-1],x=l[f],v=l[f>l.length-2?l.length-1:f+1],M=l[f>l.length-3?l.length-1:f+2];return s.set(Md(p,m.x,x.x,v.x,M.x),Md(p,m.y,x.y,v.y,M.y)),s}copy(e){super.copy(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let l=e.points[t];this.points.push(l.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,s=this.points.length;t<s;t++){let l=this.points[t];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,s=e.points.length;t<s;t++){let l=e.points[t];this.points.push(new Re().fromArray(l))}return this}},Lu=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:cl,CubicBezierCurve:ga,CubicBezierCurve3:ul,EllipseCurve:_r,LineCurve:xa,LineCurve3:hl,QuadraticBezierCurve:ya,QuadraticBezierCurve3:fl,SplineCurve:va}),dl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lu[s](t,e))}return this}getPoint(e,t){let s=e*this.getLength(),l=this.getCurveLengths(),u=0;for(;u<l.length;){if(l[u]>=s){let f=l[u]-s,p=this.curves[u],m=p.getLength(),x=m===0?0:1-f/m;return p.getPointAt(x,t)}u++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let s=0,l=this.curves.length;s<l;s++)t+=this.curves[s].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let s=0;s<=e;s++)t.push(this.getPoint(s/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],s;for(let l=0,u=this.curves;l<u.length;l++){let f=u[l],p=f.isEllipseCurve?e*2:f.isLineCurve||f.isLineCurve3?1:f.isSplineCurve?e*f.points.length:e,m=f.getPoints(p);for(let x=0;x<m.length;x++){let v=m[x];s&&s.equals(v)||(t.push(v),s=v)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){let l=e.curves[t];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,s=this.curves.length;t<s;t++){let l=this.curves[t];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,s=e.curves.length;t<s;t++){let l=e.curves[t];this.curves.push(new Lu[l.type]().fromJSON(l))}return this.cacheLengths=null,this}},$i=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,s=e.length;t<s;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let s=new xa(this.currentPoint.clone(),new Re(e,t));return this.curves.push(s),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,s,l){let u=new ya(this.currentPoint.clone(),new Re(e,t),new Re(s,l));return this.curves.push(u),this.currentPoint.set(s,l),this}bezierCurveTo(e,t,s,l,u,f){let p=new ga(this.currentPoint.clone(),new Re(e,t),new Re(s,l),new Re(u,f));return this.curves.push(p),this.currentPoint.set(u,f),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),s=new va(t);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,s,l,u,f){let p=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(e+p,t+m,s,l,u,f),this}absarc(e,t,s,l,u,f){return this.absellipse(e,t,s,s,l,u,f),this}ellipse(e,t,s,l,u,f,p,m){let x=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+x,t+v,s,l,u,f,p,m),this}absellipse(e,t,s,l,u,f,p,m){let x=new _r(e,t,s,l,u,f,p,m);if(this.curves.length>0){let M=x.getPoint(0);M.equals(this.currentPoint)||this.lineTo(M.x,M.y)}this.curves.push(x);let v=x.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Us=class extends $i{constructor(e){super(e),this.uuid=wr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let s=0,l=this.holes.length;s<l;s++)t[s]=this.holes[s].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){let l=e.holes[t];this.holes.push(l.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,s=this.holes.length;t<s;t++){let l=this.holes[t];e.holes.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,s=e.holes.length;t<s;t++){let l=e.holes[t];this.holes.push(new $i().fromJSON(l))}return this}};function t_(a,e,t=2){let s=e&&e.length,l=s?e[0]*t:a.length,u=vp(a,0,l,t,!0),f=[];if(!u||u.next===u.prev)return f;let p,m,x;if(s&&(u=a_(a,e,u,t)),a.length>80*t){p=a[0],m=a[1];let v=p,M=m;for(let S=t;S<l;S+=t){let T=a[S],C=a[S+1];T<p&&(p=T),C<m&&(m=C),T>v&&(v=T),C>M&&(M=C)}x=Math.max(v-p,M-m),x=x!==0?32767/x:0}return _a(u,f,t,p,m,x,0),f}function vp(a,e,t,s,l){let u;if(l===x_(a,e,t,s)>0)for(let f=e;f<t;f+=s)u=Td(f/s|0,a[f],a[f+1],u);else for(let f=t-s;f>=e;f-=s)u=Td(f/s|0,a[f],a[f+1],u);return u&&Sr(u,u.next)&&(ba(u),u=u.next),u}function Os(a,e){if(!a)return a;e||(e=a);let t=a,s;do if(s=!1,!t.steiner&&(Sr(t,t.next)||Jt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;s=!0}else t=t.next;while(s||t!==e);return e}function _a(a,e,t,s,l,u,f){if(!a)return;!f&&u&&h_(a,s,l,u);let p=a;for(;a.prev!==a.next;){let m=a.prev,x=a.next;if(u?i_(a,s,l,u):n_(a)){e.push(m.i,a.i,x.i),ba(a),a=x.next,p=x.next;continue}if(a=x,a===p){f?f===1?(a=s_(Os(a),e),_a(a,e,t,s,l,u,2)):f===2&&r_(a,e,t,s,l,u):_a(Os(a),e,t,s,l,u,1);break}}}function n_(a){let e=a.prev,t=a,s=a.next;if(Jt(e,t,s)>=0)return!1;let l=e.x,u=t.x,f=s.x,p=e.y,m=t.y,x=s.y,v=Math.min(l,u,f),M=Math.min(p,m,x),S=Math.max(l,u,f),T=Math.max(p,m,x),C=s.next;for(;C!==e;){if(C.x>=v&&C.x<=S&&C.y>=M&&C.y<=T&&Kr(l,p,u,m,f,x,C.x,C.y)&&Jt(C.prev,C,C.next)>=0)return!1;C=C.next}return!0}function i_(a,e,t,s){let l=a.prev,u=a,f=a.next;if(Jt(l,u,f)>=0)return!1;let p=l.x,m=u.x,x=f.x,v=l.y,M=u.y,S=f.y,T=Math.min(p,m,x),C=Math.min(v,M,S),L=Math.max(p,m,x),A=Math.max(v,M,S),w=Pu(T,C,e,t,s),B=Pu(L,A,e,t,s),G=a.prevZ,N=a.nextZ;for(;G&&G.z>=w&&N&&N.z<=B;){if(G.x>=T&&G.x<=L&&G.y>=C&&G.y<=A&&G!==l&&G!==f&&Kr(p,v,m,M,x,S,G.x,G.y)&&Jt(G.prev,G,G.next)>=0||(G=G.prevZ,N.x>=T&&N.x<=L&&N.y>=C&&N.y<=A&&N!==l&&N!==f&&Kr(p,v,m,M,x,S,N.x,N.y)&&Jt(N.prev,N,N.next)>=0))return!1;N=N.nextZ}for(;G&&G.z>=w;){if(G.x>=T&&G.x<=L&&G.y>=C&&G.y<=A&&G!==l&&G!==f&&Kr(p,v,m,M,x,S,G.x,G.y)&&Jt(G.prev,G,G.next)>=0)return!1;G=G.prevZ}for(;N&&N.z<=B;){if(N.x>=T&&N.x<=L&&N.y>=C&&N.y<=A&&N!==l&&N!==f&&Kr(p,v,m,M,x,S,N.x,N.y)&&Jt(N.prev,N,N.next)>=0)return!1;N=N.nextZ}return!0}function s_(a,e){let t=a;do{let s=t.prev,l=t.next.next;!Sr(s,l)&&Sp(s,t,t.next,l)&&Sa(s,l)&&Sa(l,s)&&(e.push(s.i,t.i,l.i),ba(t),ba(t.next),t=a=l),t=t.next}while(t!==a);return Os(t)}function r_(a,e,t,s,l,u){let f=a;do{let p=f.next.next;for(;p!==f.prev;){if(f.i!==p.i&&p_(f,p)){let m=bp(f,p);f=Os(f,f.next),m=Os(m,m.next),_a(f,e,t,s,l,u,0),_a(m,e,t,s,l,u,0);return}p=p.next}f=f.next}while(f!==a)}function a_(a,e,t,s){let l=[];for(let u=0,f=e.length;u<f;u++){let p=e[u]*s,m=u<f-1?e[u+1]*s:a.length,x=vp(a,p,m,s,!1);x===x.next&&(x.steiner=!0),l.push(d_(x))}l.sort(o_);for(let u=0;u<l.length;u++)t=l_(l[u],t);return t}function o_(a,e){let t=a.x-e.x;if(t===0&&(t=a.y-e.y,t===0)){let s=(a.next.y-a.y)/(a.next.x-a.x),l=(e.next.y-e.y)/(e.next.x-e.x);t=s-l}return t}function l_(a,e){let t=c_(a,e);if(!t)return e;let s=bp(t,a);return Os(s,s.next),Os(t,t.next)}function c_(a,e){let t=e,s=a.x,l=a.y,u=-1/0,f;if(Sr(a,t))return t;do{if(Sr(a,t.next))return t.next;if(l<=t.y&&l>=t.next.y&&t.next.y!==t.y){let M=t.x+(l-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(M<=s&&M>u&&(u=M,f=t.x<t.next.x?t:t.next,M===s))return f}t=t.next}while(t!==e);if(!f)return null;let p=f,m=f.x,x=f.y,v=1/0;t=f;do{if(s>=t.x&&t.x>=m&&s!==t.x&&_p(l<x?s:u,l,m,x,l<x?u:s,l,t.x,t.y)){let M=Math.abs(l-t.y)/(s-t.x);Sa(t,a)&&(M<v||M===v&&(t.x>f.x||t.x===f.x&&u_(f,t)))&&(f=t,v=M)}t=t.next}while(t!==p);return f}function u_(a,e){return Jt(a.prev,a,e.prev)<0&&Jt(e.next,a,a.next)<0}function h_(a,e,t,s){let l=a;do l.z===0&&(l.z=Pu(l.x,l.y,e,t,s)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==a);l.prevZ.nextZ=null,l.prevZ=null,f_(l)}function f_(a){let e,t=1;do{let s=a,l;a=null;let u=null;for(e=0;s;){e++;let f=s,p=0;for(let x=0;x<t&&(p++,f=f.nextZ,!!f);x++);let m=t;for(;p>0||m>0&&f;)p!==0&&(m===0||!f||s.z<=f.z)?(l=s,s=s.nextZ,p--):(l=f,f=f.nextZ,m--),u?u.nextZ=l:a=l,l.prevZ=u,u=l;s=f}u.nextZ=null,t*=2}while(e>1);return a}function Pu(a,e,t,s,l){return a=(a-t)*l|0,e=(e-s)*l|0,a=(a|a<<8)&16711935,a=(a|a<<4)&252645135,a=(a|a<<2)&858993459,a=(a|a<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,a|e<<1}function d_(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function _p(a,e,t,s,l,u,f,p){return(l-f)*(e-p)>=(a-f)*(u-p)&&(a-f)*(s-p)>=(t-f)*(e-p)&&(t-f)*(u-p)>=(l-f)*(s-p)}function Kr(a,e,t,s,l,u,f,p){return!(a===f&&e===p)&&_p(a,e,t,s,l,u,f,p)}function p_(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!m_(a,e)&&(Sa(a,e)&&Sa(e,a)&&g_(a,e)&&(Jt(a.prev,a,e.prev)||Jt(a,e.prev,e))||Sr(a,e)&&Jt(a.prev,a,a.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function Sr(a,e){return a.x===e.x&&a.y===e.y}function Sp(a,e,t,s){let l=Bo(Jt(a,e,t)),u=Bo(Jt(a,e,s)),f=Bo(Jt(t,s,a)),p=Bo(Jt(t,s,e));return!!(l!==u&&f!==p||l===0&&ko(a,t,e)||u===0&&ko(a,s,e)||f===0&&ko(t,a,s)||p===0&&ko(t,e,s))}function ko(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function Bo(a){return a>0?1:a<0?-1:0}function m_(a,e){let t=a;do{if(t.i!==a.i&&t.next.i!==a.i&&t.i!==e.i&&t.next.i!==e.i&&Sp(t,t.next,a,e))return!0;t=t.next}while(t!==a);return!1}function Sa(a,e){return Jt(a.prev,a,a.next)<0?Jt(a,e,a.next)>=0&&Jt(a,a.prev,e)>=0:Jt(a,e,a.prev)<0||Jt(a,a.next,e)<0}function g_(a,e){let t=a,s=!1,l=(a.x+e.x)/2,u=(a.y+e.y)/2;do t.y>u!=t.next.y>u&&t.next.y!==t.y&&l<(t.next.x-t.x)*(u-t.y)/(t.next.y-t.y)+t.x&&(s=!s),t=t.next;while(t!==a);return s}function bp(a,e){let t=Du(a.i,a.x,a.y),s=Du(e.i,e.x,e.y),l=a.next,u=e.prev;return a.next=e,e.prev=a,t.next=l,l.prev=t,s.next=t,t.prev=s,u.next=s,s.prev=u,s}function Td(a,e,t,s){let l=Du(a,e,t);return s?(l.next=s.next,l.prev=s,s.next.prev=l,s.next=l):(l.prev=l,l.next=l),l}function ba(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Du(a,e,t){return{i:a,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function x_(a,e,t,s){let l=0;for(let u=e,f=t-s;u<t;u+=s)l+=(a[f]-a[u])*(a[u+1]+a[f+1]),f=u;return l}var Uu=class{static triangulate(e,t,s=2){return t_(e,t,s)}},Ai=class a{static area(e){let t=e.length,s=0;for(let l=t-1,u=0;u<t;l=u++)s+=e[l].x*e[u].y-e[u].x*e[l].y;return s*.5}static isClockWise(e){return a.area(e)<0}static triangulateShape(e,t){let s=[],l=[],u=[];Ed(e),Ad(s,e);let f=e.length;t.forEach(Ed);for(let m=0;m<t.length;m++)l.push(f),f+=t[m].length,Ad(s,t[m]);let p=Uu.triangulate(s,l);for(let m=0;m<p.length;m+=3)u.push(p.slice(m,m+3));return u}};function Ed(a){let e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function Ad(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}var Ma=class a extends qi{constructor(e=new Us([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let s=this,l=[],u=[];for(let p=0,m=e.length;p<m;p++){let x=e[p];f(x)}this.setAttribute("position",new Dn(l,3)),this.setAttribute("uv",new Dn(u,2)),this.computeVertexNormals();function f(p){let m=[],x=t.curveSegments!==void 0?t.curveSegments:12,v=t.steps!==void 0?t.steps:1,M=t.depth!==void 0?t.depth:1,S=t.bevelEnabled!==void 0?t.bevelEnabled:!0,T=t.bevelThickness!==void 0?t.bevelThickness:.2,C=t.bevelSize!==void 0?t.bevelSize:T-.1,L=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,w=t.extrudePath,B=t.UVGenerator!==void 0?t.UVGenerator:y_,G,N=!1,W,k,E,O;if(w){G=w.getSpacedPoints(v),N=!0,S=!1;let ve=w.isCatmullRomCurve3?w.closed:!1;W=w.computeFrenetFrames(v,ve),k=new j,E=new j,O=new j}S||(A=0,T=0,C=0,L=0);let Q=p.extractPoints(x),H=Q.shape,K=Q.holes;!Ai.isClockWise(H)&&(H=H.reverse());for(let ve=0,ne=K.length;ve<ne;ve++){let he=K[ve];Ai.isClockWise(he)&&(K[ve]=he.reverse())}function J(ve){let he=10000000000000001e-36,ze=ve[0];for(let Le=1;Le<=ve.length;Le++){let ht=Le%ve.length,et=ve[ht],Tt=et.x-ze.x,Et=et.y-ze.y,Lt=Tt*Tt+Et*Et,Z=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(ze.x),Math.abs(ze.y)),jt=he*Z*Z;if(Lt<=jt){ve.splice(ht,1),Le--;continue}ze=et}}J(H),K.forEach(J);let ae=K.length,oe=H;for(let ve=0;ve<ae;ve++){let ne=K[ve];H=H.concat(ne)}function xe(ve,ne,he){return ne||ct("ExtrudeGeometry: vec does not exist"),ve.clone().addScaledVector(ne,he)}let ie=H.length;function Se(ve,ne,he){let ze,Le,ht,et=ve.x-ne.x,Tt=ve.y-ne.y,Et=he.x-ve.x,Lt=he.y-ve.y,Z=et*et+Tt*Tt,jt=et*Lt-Tt*Et;if(Math.abs(jt)>Number.EPSILON){let yt=Math.sqrt(Z),ft=Math.sqrt(Et*Et+Lt*Lt),Ee=ne.x-Tt/yt,Xt=ne.y+et/yt,nt=he.x-Lt/ft,ot=he.y+Et/ft,U=((nt-Ee)*Lt-(ot-Xt)*Et)/(et*Lt-Tt*Et);ze=Ee+et*U-ve.x,Le=Xt+Tt*U-ve.y;let R=ze*ze+Le*Le;if(R<=2)return new Re(ze,Le);ht=Math.sqrt(R/2)}else{let yt=!1;et>Number.EPSILON?Et>Number.EPSILON&&(yt=!0):et<-Number.EPSILON?Et<-Number.EPSILON&&(yt=!0):Math.sign(Tt)===Math.sign(Lt)&&(yt=!0),yt?(ze=-Tt,Le=et,ht=Math.sqrt(Z)):(ze=et,Le=Tt,ht=Math.sqrt(Z/2))}return new Re(ze/ht,Le/ht)}let re=[];for(let ve=0,ne=oe.length,he=ne-1,ze=ve+1;ve<ne;ve++,he++,ze++)he===ne&&(he=0),ze===ne&&(ze=0),re[ve]=Se(oe[ve],oe[he],oe[ze]);let _e=[],Pe,Xe=re.concat();for(let ve=0,ne=ae;ve<ne;ve++){let he=K[ve];Pe=[];for(let ze=0,Le=he.length,ht=Le-1,et=ze+1;ze<Le;ze++,ht++,et++)ht===Le&&(ht=0),et===Le&&(et=0),Pe[ze]=Se(he[ze],he[ht],he[et]);_e.push(Pe),Xe=Xe.concat(Pe)}let dt;if(A===0)dt=Ai.triangulateShape(oe,K);else{let ve=[],ne=[];for(let he=0;he<A;he++){let ze=he/A,Le=T*Math.cos(ze*Math.PI/2),ht=C*Math.sin(ze*Math.PI/2)+L;for(let et=0,Tt=oe.length;et<Tt;et++){let Et=xe(oe[et],re[et],ht);ye(Et.x,Et.y,-Le),ze===0&&ve.push(Et)}for(let et=0,Tt=ae;et<Tt;et++){let Et=K[et];Pe=_e[et];let Lt=[];for(let Z=0,jt=Et.length;Z<jt;Z++){let yt=xe(Et[Z],Pe[Z],ht);ye(yt.x,yt.y,-Le),ze===0&&Lt.push(yt)}ze===0&&ne.push(Lt)}}dt=Ai.triangulateShape(ve,ne)}let pe=dt.length,Be=C+L;for(let ve=0;ve<ie;ve++){let ne=S?xe(H[ve],Xe[ve],Be):H[ve];N?(E.copy(W.normals[0]).multiplyScalar(ne.x),k.copy(W.binormals[0]).multiplyScalar(ne.y),O.copy(G[0]).add(E).add(k),ye(O.x,O.y,O.z)):ye(ne.x,ne.y,0)}for(let ve=1;ve<=v;ve++)for(let ne=0;ne<ie;ne++){let he=S?xe(H[ne],Xe[ne],Be):H[ne];N?(E.copy(W.normals[ve]).multiplyScalar(he.x),k.copy(W.binormals[ve]).multiplyScalar(he.y),O.copy(G[ve]).add(E).add(k),ye(O.x,O.y,O.z)):ye(he.x,he.y,M/v*ve)}for(let ve=A-1;ve>=0;ve--){let ne=ve/A,he=T*Math.cos(ne*Math.PI/2),ze=C*Math.sin(ne*Math.PI/2)+L;for(let Le=0,ht=oe.length;Le<ht;Le++){let et=xe(oe[Le],re[Le],ze);ye(et.x,et.y,M+he)}for(let Le=0,ht=K.length;Le<ht;Le++){let et=K[Le];Pe=_e[Le];for(let Tt=0,Et=et.length;Tt<Et;Tt++){let Lt=xe(et[Tt],Pe[Tt],ze);N?ye(Lt.x,Lt.y+G[v-1].y,G[v-1].x+he):ye(Lt.x,Lt.y,M+he)}}}We(),it();function We(){let ve=l.length/3;if(S){let ne=0,he=ie*ne;for(let ze=0;ze<pe;ze++){let Le=dt[ze];Bt(Le[2]+he,Le[1]+he,Le[0]+he)}ne=v+A*2,he=ie*ne;for(let ze=0;ze<pe;ze++){let Le=dt[ze];Bt(Le[0]+he,Le[1]+he,Le[2]+he)}}else{for(let ne=0;ne<pe;ne++){let he=dt[ne];Bt(he[2],he[1],he[0])}for(let ne=0;ne<pe;ne++){let he=dt[ne];Bt(he[0]+ie*v,he[1]+ie*v,he[2]+ie*v)}}s.addGroup(ve,l.length/3-ve,0)}function it(){let ve=l.length/3,ne=0;ke(oe,ne),ne+=oe.length;for(let he=0,ze=K.length;he<ze;he++){let Le=K[he];ke(Le,ne),ne+=Le.length}s.addGroup(ve,l.length/3-ve,1)}function ke(ve,ne){let he=ve.length;for(;--he>=0;){let ze=he,Le=he-1;Le<0&&(Le=ve.length-1);for(let ht=0,et=v+A*2;ht<et;ht++){let Tt=ie*ht,Et=ie*(ht+1),Lt=ne+ze+Tt,Z=ne+Le+Tt,jt=ne+Le+Et,yt=ne+ze+Et;rt(Lt,Z,jt,yt)}}}function ye(ve,ne,he){m.push(ve),m.push(ne),m.push(he)}function Bt(ve,ne,he){_t(ve),_t(ne),_t(he);let ze=l.length/3,Le=B.generateTopUV(s,l,ze-3,ze-2,ze-1);Rt(Le[0]),Rt(Le[1]),Rt(Le[2])}function rt(ve,ne,he,ze){_t(ve),_t(ne),_t(ze),_t(ne),_t(he),_t(ze);let Le=l.length/3,ht=B.generateSideWallUV(s,l,Le-6,Le-3,Le-2,Le-1);Rt(ht[0]),Rt(ht[1]),Rt(ht[3]),Rt(ht[1]),Rt(ht[2]),Rt(ht[3])}function _t(ve){l.push(m[ve*3+0]),l.push(m[ve*3+1]),l.push(m[ve*3+2])}function Rt(ve){u.push(ve.x),u.push(ve.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,s=this.parameters.options;return v_(t,s,e)}static fromJSON(e,t){let s=[];for(let u=0,f=e.shapes.length;u<f;u++){let p=t[e.shapes[u]];s.push(p)}let l=e.options.extrudePath;return l!==void 0&&(e.options.extrudePath=new Lu[l.type]().fromJSON(l)),new a(s,e.options)}},y_={generateTopUV:function(a,e,t,s,l){let u=e[t*3],f=e[t*3+1],p=e[s*3],m=e[s*3+1],x=e[l*3],v=e[l*3+1];return[new Re(u,f),new Re(p,m),new Re(x,v)]},generateSideWallUV:function(a,e,t,s,l,u){let f=e[t*3],p=e[t*3+1],m=e[t*3+2],x=e[s*3],v=e[s*3+1],M=e[s*3+2],S=e[l*3],T=e[l*3+1],C=e[l*3+2],L=e[u*3],A=e[u*3+1],w=e[u*3+2];return Math.abs(p-v)<Math.abs(f-x)?[new Re(f,1-m),new Re(x,1-M),new Re(S,1-C),new Re(L,1-w)]:[new Re(p,1-m),new Re(v,1-M),new Re(T,1-C),new Re(A,1-w)]}};function v_(a,e,t){if(t.shapes=[],Array.isArray(a))for(let s=0,l=a.length;s<l;s++){let u=a[s];t.shapes.push(u.uuid)}else t.shapes.push(a.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ta=class a extends qi{constructor(e=1,t=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:l};let u=e/2,f=t/2,p=Math.floor(s),m=Math.floor(l),x=p+1,v=m+1,M=e/p,S=t/m,T=[],C=[],L=[],A=[];for(let w=0;w<v;w++){let B=w*S-f;for(let G=0;G<x;G++){let N=G*M-u;C.push(N,-B,0),L.push(0,0,1),A.push(G/p),A.push(1-w/m)}}for(let w=0;w<m;w++)for(let B=0;B<p;B++){let G=B+x*w,N=B+x*(w+1),W=B+1+x*(w+1),k=B+1+x*w;T.push(G,N,k),T.push(N,W,k)}this.setIndex(T),this.setAttribute("position",new Dn(C,3)),this.setAttribute("normal",new Dn(L,3)),this.setAttribute("uv",new Dn(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}};function Gs(a){let e={};for(let t in a){e[t]={};for(let s in a[t]){let l=a[t][s];if(wd(l))l.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=l.clone();else if(Array.isArray(l))if(wd(l[0])){let u=[];for(let f=0,p=l.length;f<p;f++)u[f]=l[f].clone();e[t][s]=u}else e[t][s]=l.slice();else e[t][s]=l}}return e}function _n(a){let e={};for(let t=0;t<a.length;t++){let s=Gs(a[t]);for(let l in s)e[l]=s[l]}return e}function wd(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function __(a){let e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function fh(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var Mp={clone:Gs,merge:_n},S_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Li=class extends Yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S_,this.fragmentShader=b_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=__(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let l in this.uniforms){let f=this.uniforms[l].value;f&&f.isTexture?t.uniforms[l]={type:"t",value:f.toJSON(e).uuid}:f&&f.isColor?t.uniforms[l]={type:"c",value:f.getHex()}:f&&f.isVector2?t.uniforms[l]={type:"v2",value:f.toArray()}:f&&f.isVector3?t.uniforms[l]={type:"v3",value:f.toArray()}:f&&f.isVector4?t.uniforms[l]={type:"v4",value:f.toArray()}:f&&f.isMatrix3?t.uniforms[l]={type:"m3",value:f.toArray()}:f&&f.isMatrix4?t.uniforms[l]={type:"m4",value:f.toArray()}:t.uniforms[l]={value:f}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let s={};for(let l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let s in e.uniforms){let l=e.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=t[l.value]||null;break;case"c":this.uniforms[s].value=new xt().setHex(l.value);break;case"v2":this.uniforms[s].value=new Re().fromArray(l.value);break;case"v3":this.uniforms[s].value=new j().fromArray(l.value);break;case"v4":this.uniforms[s].value=new qt().fromArray(l.value);break;case"m3":this.uniforms[s].value=new pt().fromArray(l.value);break;case"m4":this.uniforms[s].value=new Ht().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pl=class extends Li{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ji=class extends Yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends Ji{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Re(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ei('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Aa=class extends Yi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends Yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends Yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ur(a,e){return!a||a.constructor===e?a:typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a)}function zo(a){return a!==void 0&&a.inTangents!==void 0&&a.outTangents!==void 0}var ds=class{constructor(e,t,s,l){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=l!==void 0?l:new t.constructor(s),this.sampleValues=t,this.valueSize=s,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,s=this._cachedIndex,l=t[s],u=t[s-1];e:{t:{let f;n:{i:if(!(e<l)){for(let p=s+2;;){if(l===void 0){if(e<u)break i;return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}if(s===p)break;if(u=l,l=t[++s],e<l)break t}f=t.length;break n}if(!(e>=u)){let p=t[1];e<p&&(s=2,u=p);for(let m=s-2;;){if(u===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===m)break;if(l=u,u=t[--s-1],e>=u)break t}f=s,s=0;break n}break e}for(;s<f;){let p=s+f>>>1;e<t[p]?f=p:s=p+1}if(l=t[s],u=t[s-1],u===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(l===void 0)return s=t.length,this._cachedIndex=s,this.copySampleValue_(s-1)}this._cachedIndex=s,this.intervalChanged_(s,u,l)}return this.interpolate_(s,u,e,l)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,s=this.sampleValues,l=this.valueSize,u=e*l;for(let f=0;f!==l;++f)t[f]=s[u+f];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends ds{constructor(e,t,s,l){super(e,t,s,l),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,s){let l=this.parameterPositions,u=e-2,f=e+1,p=l[u],m=l[f];if(p===void 0)switch(this.getSettings_().endingStart){case Ru:u=e,p=2*t-s;break;case Iu:u=l.length-2,p=t+l[u]-l[u+1];break;default:u=e,p=s}if(m===void 0)switch(this.getSettings_().endingEnd){case Ru:f=e,m=2*s-t;break;case Iu:f=1,m=s+l[1]-l[0];break;default:f=e-1,m=t}let x=(s-t)*.5,v=this.valueSize;this._weightPrev=x/(t-p),this._weightNext=x/(m-s),this._offsetPrev=u*v,this._offsetNext=f*v}interpolate_(e,t,s,l){let u=this.resultBuffer,f=this.sampleValues,p=this.valueSize,m=e*p,x=m-p,v=this._offsetPrev,M=this._offsetNext,S=this._weightPrev,T=this._weightNext,C=(s-t)/(l-t),L=C*C,A=L*C,w=-S*A+2*S*L-S*C,B=(1+S)*A+(-1.5-2*S)*L+(-.5+S)*C+1,G=(-1-T)*A+(1.5+T)*L+.5*C,N=T*A-T*L;for(let W=0;W!==p;++W)u[W]=w*f[v+W]+B*f[x+W]+G*f[m+W]+N*f[M+W];return u}},yl=class extends ds{constructor(e,t,s,l){super(e,t,s,l)}interpolate_(e,t,s,l){let u=this.resultBuffer,f=this.sampleValues,p=this.valueSize,m=e*p,x=m-p,v=(s-t)/(l-t),M=1-v;for(let S=0;S!==p;++S)u[S]=f[x+S]*M+f[m+S]*v;return u}},vl=class extends ds{constructor(e,t,s,l){super(e,t,s,l)}interpolate_(e){return this.copySampleValue_(e-1)}},_l=class extends ds{interpolate_(e,t,s,l){let u=this.resultBuffer,f=this.sampleValues,p=this.valueSize,m=e*p,x=m-p,v=this.inTangents,M=this.outTangents;if(!v||!M){let C=(s-t)/(l-t),L=1-C;for(let A=0;A!==p;++A)u[A]=f[x+A]*L+f[m+A]*C;return u}let S=p*2,T=e-1;for(let C=0;C!==p;++C){let L=f[x+C],A=f[m+C],w=T*S+C*2,B=M[w],G=M[w+1],N=e*S+C*2,W=v[N],k=v[N+1],E=T_(s,t,B,W,l);u[C]=Tp(E,L,G,k,A)}return u}};function Tp(a,e,t,s,l){let u=1-a;return u*u*u*e+3*u*u*a*t+3*u*a*a*s+a*a*a*l}function M_(a,e,t,s,l){let u=1-a;return 3*u*u*(t-e)+6*u*a*(s-t)+3*a*a*(l-s)}function T_(a,e,t,s,l){let u=(a-e)/(l-e);for(let f=0;f<8;f++){let p=Tp(u,e,t,s,l)-a;if(Math.abs(p)<1e-10)break;let m=M_(u,e,t,s,l);if(Math.abs(m)<1e-10)break;u=Math.max(0,Math.min(1,u-p/m))}return u}var Xn=class{constructor(e,t,s,l){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(s,this.ValueBufferType),this.setInterpolation(l||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,s;if(t.toJSON!==this.toJSON)s=t.toJSON(e);else{s={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};let l=e.getInterpolation();l!==e.DefaultInterpolation&&(s.interpolation=l),zo(e.settings)&&(s.settings={inTangents:ur(e.settings.inTangents,Array),outTangents:ur(e.settings.outTangents,Array)})}return s.type=e.ValueTypeName,s}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ea:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Wo:t=this.InterpolantFactoryMethodSmooth;break;case wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let s="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(s);return ut("KeyframeTrack:",s),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let s=0,l=t.length;s!==l;++s)t[s]+=e;zo(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let s=0,l=t.length;s!==l;++s)t[s]*=e;zo(this.settings)&&(Rd(this.settings.inTangents,e),Rd(this.settings.outTangents,e))}return this}trim(e,t){let s=this.times,l=s.length,u=0,f=l-1;for(;u!==l&&s[u]<e;)++u;for(;f!==-1&&s[f]>t;)--f;if(++f,u!==0||f!==l){u>=f&&(f=Math.max(f,1),u=f-1);let p=this.getValueSize();this.times=s.slice(u,f),this.values=this.values.slice(u*p,f*p)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let s=this.times,l=this.values,u=s.length;u===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let f=null;for(let p=0;p!==u;p++){let m=s[p];if(typeof m=="number"&&isNaN(m)){ct("KeyframeTrack: Time is not a valid number.",this,p,m),e=!1;break}if(f!==null&&f>m){ct("KeyframeTrack: Out of order keys.",this,p,m,f),e=!1;break}f=m}if(l!==void 0&&Tv(l))for(let p=0,m=l.length;p!==m;++p){let x=l[p];if(isNaN(x)){ct("KeyframeTrack: Value is not a valid number.",this,p,x),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),s=this.getValueSize(),l=this.getInterpolation()===Wo,u=e.length-1,f=1;for(let p=1;p<u;++p){let m=!1,x=e[p],v=e[p+1];if(x!==v&&(p!==1||x!==e[0]))if(l)m=!0;else{let M=p*s,S=M-s,T=M+s;for(let C=0;C!==s;++C){let L=t[M+C];if(L!==t[S+C]||L!==t[T+C]){m=!0;break}}}if(m){if(p!==f){e[f]=e[p];let M=p*s,S=f*s;for(let T=0;T!==s;++T)t[S+T]=t[M+T]}++f}}if(u>0){e[f]=e[u];for(let p=u*s,m=f*s,x=0;x!==s;++x)t[m+x]=t[p+x];++f}return f!==e.length?(this.times=e.slice(0,f),this.values=t.slice(0,f*s)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),s=this.constructor,l=new s(this.name,e,t);return l.createInterpolant=this.createInterpolant,zo(this.settings)&&(l.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),l}};function Cd(a,e){for(let t=0,s=a.length;t!==s;t+=2)a[t]+=e}function Rd(a,e){for(let t=0,s=a.length;t!==s;t+=2)a[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=el;var ps=class extends Xn{constructor(e,t,s){super(e,t,s)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ea;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Xn{constructor(e,t,s,l){super(e,t,s,l)}};Sl.prototype.ValueTypeName="color";var bl=class extends Xn{constructor(e,t,s,l){super(e,t,s,l)}};bl.prototype.ValueTypeName="number";var Ml=class extends ds{constructor(e,t,s,l){super(e,t,s,l)}interpolate_(e,t,s,l){let u=this.resultBuffer,f=this.sampleValues,p=this.valueSize,m=(s-t)/(l-t),x=e*p;for(let v=x+p;x!==v;x+=4)Ri.slerpFlat(u,0,f,x-p,f,x,m);return u}},wa=class extends Xn{constructor(e,t,s,l){super(e,t,s,l)}InterpolantFactoryMethodLinear(e){return new Ml(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Xn{constructor(e,t,s){super(e,t,s)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=ea;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Xn{constructor(e,t,s,l){super(e,t,s,l)}};Tl.prototype.ValueTypeName="vector";var El=class{constructor(e,t,s){let l=this,u=!1,f=0,p=0,m,x=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(v){p++,u===!1&&l.onStart!==void 0&&l.onStart(v,f,p),u=!0},this.itemEnd=function(v){f++,l.onProgress!==void 0&&l.onProgress(v,f,p),f===p&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(v){l.onError!==void 0&&l.onError(v)},this.resolveURL=function(v){return v=v.normalize("NFC"),m?m(v):v},this.setURLModifier=function(v){return m=v,this},this.addHandler=function(v,M){return x.push(v,M),this},this.removeHandler=function(v){let M=x.indexOf(v);return M!==-1&&x.splice(M,2),this},this.getHandler=function(v){for(let M=0,S=x.length;M<S;M+=2){let T=x[M],C=x[M+1];if(T.global&&(T.lastIndex=0),T.test(v))return C}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new El,Al=class{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let s=this;return new Promise(function(l,u){s.load(e,l,t,u)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=class extends In{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Au=new Ht,Id=new j,Ld=new j,Ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Id.setFromMatrixPosition(e.matrixWorld),t.position.copy(Id),Ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,s,l){Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth);let u=this._frameExtents,f=l?l.z/u.x:1,p=l?l.w/u.y:1,m=l?l.x/u.x:0,x=l?l.y/u.y:0;e.coordinateSystem===gr||e.reversedDepth?t.set(.5*f,0,0,.5*f+m,0,.5*p,0,.5*p+x,0,0,1,0,0,0,0,1):t.set(.5*f,0,0,.5*f+m,0,.5*p,0,.5*p+x,0,0,.5,.5,0,0,0,1),t.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Go=new j,Vo=new Ri,Ti=new j,Ra=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Go,Vo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){let l=super.updateWorldMatrix(e,t,s);return this.matrixWorld.decompose(Go,Vo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Go,Vo,Ti.set(1,1,1)).invert(),l}clone(){return new this.constructor().copy(this)}},cs=new j,Pd=new Re,Dd=new Re,vn=class extends Ra{constructor(e=50,t=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Dd),t.subVectors(Dd,Pd)}setViewOffset(e,t,s,l,u,f){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eu*.5*this.fov)/this.zoom,s=2*t,l=this.aspect*s,u=-.5*l,f=this.view;if(this.view!==null&&this.view.enabled){let m=f.fullWidth,x=f.fullHeight;u+=f.offsetX*l/m,t-=f.offsetY*s/x,l*=f.width/m,s*=f.height/x}let p=this.filmOffset;p!==0&&(u+=e*p/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ou=class extends Ca{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends br{constructor(e,t,s=0,l=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ia=class extends Ra{constructor(e=-1,t=1,s=1,l=-1,u=.1,f=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=l,this.near=u,this.far=f,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,l,u,f){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=f,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2,u=s-e,f=s+e,p=l+t,m=l-t;if(this.view!==null&&this.view.enabled){let x=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=x*this.view.offsetX,f=u+x*this.view.width,p-=v*this.view.offsetY,m=p-v*this.view.height}this.projectionMatrix.makeOrthographic(u,f,p,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nu=class extends Ca{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new Nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Pa=class extends br{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var hr=-90,fr=1,Mr=class extends In{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;let l=new vn(hr,fr,e,t);l.layers=this.layers,this.add(l);let u=new vn(hr,fr,e,t);u.layers=this.layers,this.add(u);let f=new vn(hr,fr,e,t);f.layers=this.layers,this.add(f);let p=new vn(hr,fr,e,t);p.layers=this.layers,this.add(p);let m=new vn(hr,fr,e,t);m.layers=this.layers,this.add(m);let x=new vn(hr,fr,e,t);x.layers=this.layers,this.add(x)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[s,l,u,f,p,m]=t;for(let x of t)this.remove(x);if(e===Qn)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),f.up.set(0,0,1),f.lookAt(0,-1,0),p.up.set(0,1,0),p.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===gr)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),f.up.set(0,0,-1),f.lookAt(0,-1,0),p.up.set(0,-1,0),p.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let x of t)this.add(x),x.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[u,f,p,m,x,v]=this.children,M=e.getRenderTarget(),S=e.getActiveCubeFace(),T=e.getActiveMipmapLevel(),C=e.xr.enabled;e.xr.enabled=!1;let L=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let A=!1;e.isWebGLRenderer===!0?A=e.state.buffers.depth.getReversed():A=e.reversedDepthBuffer,e.setRenderTarget(s,0,l),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(s,1,l),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(s,2,l),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(s,3,l),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(s,4,l),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,x),s.texture.mipmapsAutoUpdate=L,e.setRenderTarget(s,5,l),A&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(M,S,T),e.xr.enabled=C,s.texture.needsPMREMUpdate=!0}},wl=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",E_=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",A_="[^"+dh.replace("\\.","")+"]",w_=/((?:WC+[\/:])*)/.source.replace("WC",ph),C_=/(WCOD+)?/.source.replace("WCOD",A_),R_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),I_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),L_=new RegExp("^"+w_+C_+R_+I_+"$"),P_=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],Fu=class{constructor(e,t,s){let l=s||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,l)}getValue(e,t){this.bind();let s=this._targetGroup.nCachedObjects_,l=this._bindings[s];l!==void 0&&l.getValue(e,t)}setValue(e,t){let s=this._bindings;for(let l=this._targetGroup.nCachedObjects_,u=s.length;l!==u;++l)s[l].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,s=e.length;t!==s;++t)e[t].unbind()}},Zt=class a{constructor(e,t,s){this.path=t,this.parsedPath=s||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,s){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,s):new a(e,t,s)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E_,"")}static parseTrackName(e){let t=L_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let s={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},l=s.nodeName&&s.nodeName.lastIndexOf(".");if(l!==void 0&&l!==-1){let u=s.nodeName.substring(l+1);P_.indexOf(u)!==-1&&(s.nodeName=s.nodeName.substring(0,l),s.objectName=u)}if(s.propertyName===null||s.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return s}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let s=e.skeleton.getBoneByName(t);if(s!==void 0)return s}if(e.children){let s=function(u){for(let f=0;f<u.length;f++){let p=u[f];if(p.name===t||p.uuid===t)return p;let m=s(p.children);if(m)return m}return null},l=s(e.children);if(l)return l}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let s=this.resolvedProperty;for(let l=0,u=s.length;l!==u;++l)e[t++]=s[l]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let s=this.resolvedProperty;for(let l=0,u=s.length;l!==u;++l)s[l]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let s=this.resolvedProperty;for(let l=0,u=s.length;l!==u;++l)s[l]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let s=this.resolvedProperty;for(let l=0,u=s.length;l!==u;++l)s[l]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,s=t.objectName,l=t.propertyName,u=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(s)||Ho.includes(t.objectIndex)||Ho.includes(l)||Ho.includes(u)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(s){let x=t.objectIndex;switch(s){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let v=0;v<e.length;v++)if(e[v].name===x){x=v;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[s]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[s]}if(x!==void 0){if(e[x]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[x]}}let f=e[l];if(f===void 0){let x=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+x+"."+l+" but it wasn't found.",e);return}let p=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?p=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(p=this.Versioning.MatrixWorldNeedsUpdate);let m=this.BindingType.Direct;if(u!==void 0){if(l==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[u]!==void 0&&(u=e.morphTargetDictionary[u])}if(f[u]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}m=this.BindingType.ArrayElement,this.resolvedProperty=f,this.propertyIndex=u}else f.fromArray!==void 0&&f.toArray!==void 0?(m=this.BindingType.HasFromToArray,this.resolvedProperty=f):Array.isArray(f)?(m=this.BindingType.EntireArray,this.resolvedProperty=f):this.propertyName=l;this.getValue=this.GetterByBindingType[m],this.setValue=this.SetterByBindingTypeAndVersioning[m][p]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Fu;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ET=new Float32Array(1);var ku=class{static{this.prototype.isMatrix2=!0}constructor(e,t,s,l){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,l)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,l){let u=this.elements;return u[0]=e,u[2]=t,u[1]=s,u[3]=l,this}},Ud=new Re,Cl=class{constructor(e=new Re(1/0,1/0),t=new Re(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let s=Ud.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ud).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Da=class{constructor(){this.type="ShapePath",this.color=new xt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new $i,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,s,l){return this.currentPath.quadraticCurveTo(e,t,s,l),this}bezierCurveTo(e,t,s,l,u,f){return this.currentPath.bezierCurveTo(e,t,s,l,u,f),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(m,x){let v=!1,M=x.length;for(let S=0,T=M-1;S<M;T=S++){let C=x[S],L=x[T];C.y>m.y!=L.y>m.y&&m.x<(L.x-C.x)*(m.y-C.y)/(L.y-C.y)+C.x&&(v=!v)}return v}function t(m,x){let v=x.getCenter(new Re);if(e(v,m))return v;let M=v.y,S=[],T=m.length;for(let C=0;C<T;C++){let L=m[C],A=m[(C+1)%T];if(L.y>M!=A.y>M){let w=L.x+(M-L.y)*(A.x-L.x)/(A.y-L.y);S.push(w)}}return S.length>1&&(S.sort((C,L)=>C-L),v.x=(S[0]+S[1])/2),v}let s=this.userData.style&&this.userData.style.fillRule||"nonzero";s!=="nonzero"&&s!=="evenodd"&&(ut('Fill-rule "'+s+'" is not supported, falling back to "nonzero".'),s="nonzero");let l=s==="nonzero"?(m=>m!==0):(m=>(m&1)!==0),u=[];for(let m of this.subPaths){let x=m.getPoints();if(x.length<3)continue;let v=Ai.area(x);if(v===0)continue;let M=new Cl;for(let S=0;S<x.length;S++)M.expandByPoint(x[S]);u.push({subPath:m,points:x,boundingBox:M,interiorPoint:t(x,M),absArea:Math.abs(v),winding:v<0?-1:1,container:null,exclude:!1,role:null})}u.sort((m,x)=>x.absArea-m.absArea);for(let m=0;m<u.length;m++){let x=u[m],v=0;for(let M=m-1;M>=0;M--){let S=u[M];if(S.boundingBox.containsBox(x.boundingBox)&&e(x.interiorPoint,S.points)){x.container=S.exclude?S.container:S,v=S.winding,x.winding+=v;break}}l(x.winding)===l(v)&&(x.exclude=!0)}for(let m of u)m.exclude||(m.role=m.container===null||m.container.role==="hole"?"outer":"hole");let f=[],p=new Map;for(let m of u){if(m.exclude||m.role!=="outer")continue;let x=new Us;x.curves=m.subPath.curves,f.push(x),p.set(m,x)}for(let m of u){if(m.exclude||m.role!=="hole")continue;let x=p.get(m.container);if(!x)continue;let v=new $i;v.curves=m.subPath.curves,x.holes.push(v)}return f}};function mh(a,e,t,s){let l=D_(s);switch(t){case ih:return a*e;case Ul:return a*e/l.components*l.byteLength;case Ol:return a*e/l.components*l.byteLength;case ys:return a*e*2/l.components*l.byteLength;case Nl:return a*e*2/l.components*l.byteLength;case sh:return a*e*3/l.components*l.byteLength;case xi:return a*e*4/l.components*l.byteLength;case Fl:return a*e*4/l.components*l.byteLength;case ka:case Ba:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case za:case Ga:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Bl:case Gl:return Math.max(a,16)*Math.max(e,8)/4;case kl:case zl:return Math.max(a,8)*Math.max(e,8)/2;case Vl:case Hl:case Xl:case ql:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Va:case Yl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case jl:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case ac:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case uc:return Math.ceil(a/4)*Math.ceil(e/4)*16;case hc:case fc:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Ha:case dc:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D_(a){switch(a){case Un:case Qu:return{byteLength:1,components:1};case Ar:case eh:case gi:return{byteLength:2,components:1};case Pl:case Dl:return{byteLength:2,components:4};case mi:case Ll:case qn:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yp(){let a=null,e=!1,t=null,s=null;function l(u,f){s=a.requestAnimationFrame(l),t(u,f)}return{start:function(){e!==!0&&t!==null&&a!==null&&(s=a.requestAnimationFrame(l),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){t=u},setContext:function(u){a=u}}}function O_(a){let e=new WeakMap;function t(m,x){let v=m.array,M=m.usage,S=v.byteLength,T=a.createBuffer();a.bindBuffer(x,T),a.bufferData(x,v,M),m.onUploadCallback();let C;if(v instanceof Float32Array)C=a.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)C=a.HALF_FLOAT;else if(v instanceof Uint16Array)C=a.UNSIGNED_SHORT;else if(v instanceof Int16Array)C=a.SHORT;else if(v instanceof Uint32Array)C=a.UNSIGNED_INT;else if(v instanceof Int32Array)C=a.INT;else if(v instanceof Int8Array)C=a.BYTE;else if(v instanceof Uint8Array)C=a.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)C=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:T,type:C,bytesPerElement:v.BYTES_PER_ELEMENT,version:m.version,size:S}}function s(m,x,v){let M=x.array,S=x.updateRanges;if(a.bindBuffer(v,m),S.length===0)a.bufferSubData(v,0,M);else{S.sort(l);let T=0;for(let C=1;C<S.length;C++){let L=S[T],A=S[C];A.start<=L.start+L.count+1?L.count=Math.max(L.count,A.start+A.count-L.start):(++T,S[T]=A)}S.length=T+1;for(let C=0,L=S.length;C<L;C++){let A=S[C];a.bufferSubData(v,A.start*M.BYTES_PER_ELEMENT,M,A.start,A.count)}x.clearUpdateRanges()}x.onUploadCallback()}function l(m,x){return m.start-x.start}function u(m){return m.isInterleavedBufferAttribute&&(m=m.data),e.get(m)}function f(m){m.isInterleavedBufferAttribute&&(m=m.data);let x=e.get(m);x&&(a.deleteBuffer(x.buffer),e.delete(m))}function p(m,x){if(m.isInterleavedBufferAttribute&&(m=m.data),m.isGLBufferAttribute){let M=e.get(m);(!M||M.version<m.version)&&e.set(m,{buffer:m.buffer,type:m.type,bytesPerElement:m.elementSize,version:m.version});return}let v=e.get(m);if(v===void 0)e.set(m,t(m,x));else if(v.version<m.version){if(v.size!==m.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,m,x),v.version=m.version}}return{get:u,remove:f,update:p}}var N_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,H_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,X_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,J_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,iS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,aS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,oS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hS="gl_FragColor = linearToOutputTexel( gl_FragColor );",fS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_S=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,SS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,MS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ES=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,CS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,IS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,DS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,US=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,OS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,NS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,WS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,XS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$S=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,JS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,jS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ob=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ub=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,db=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,yb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_b=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ib=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ob=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$b=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,e1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,n1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,i1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,a1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,At={alphahash_fragment:N_,alphahash_pars_fragment:F_,alphamap_fragment:k_,alphamap_pars_fragment:B_,alphatest_fragment:z_,alphatest_pars_fragment:G_,aomap_fragment:V_,aomap_pars_fragment:H_,batching_pars_vertex:W_,batching_vertex:X_,begin_vertex:q_,beginnormal_vertex:Y_,bsdfs:Z_,iridescence_fragment:$_,bumpmap_pars_fragment:J_,clipping_planes_fragment:K_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:eS,color_fragment:tS,color_pars_fragment:nS,color_pars_vertex:iS,color_vertex:sS,common:rS,defaultnormal_vertex:aS,displacementmap_pars_vertex:oS,displacementmap_vertex:lS,emissivemap_fragment:cS,emissivemap_pars_fragment:uS,colorspace_fragment:hS,colorspace_pars_fragment:fS,envmap_fragment:dS,envmap_common_pars_fragment:pS,envmap_pars_fragment:mS,envmap_pars_vertex:gS,envmap_physical_pars_fragment:wS,envmap_vertex:xS,fog_vertex:yS,fog_pars_vertex:vS,fog_fragment:_S,fog_pars_fragment:SS,gradientmap_pars_fragment:bS,lightmap_pars_fragment:MS,lights_lambert_fragment:TS,lights_lambert_pars_fragment:ES,lights_pars_begin:AS,lights_toon_fragment:CS,lights_toon_pars_fragment:RS,lights_phong_fragment:IS,lights_phong_pars_fragment:LS,lights_physical_fragment:PS,lights_physical_pars_fragment:DS,lights_fragment_begin:US,lights_fragment_maps:OS,lights_fragment_end:NS,lightprobes_pars_fragment:FS,logdepthbuf_fragment:kS,logdepthbuf_pars_fragment:BS,logdepthbuf_pars_vertex:zS,logdepthbuf_vertex:GS,map_fragment:VS,map_pars_fragment:HS,map_particle_fragment:WS,map_particle_pars_fragment:XS,metalnessmap_fragment:qS,metalnessmap_pars_fragment:YS,morphinstance_vertex:ZS,morphcolor_vertex:$S,morphnormal_vertex:JS,morphtarget_pars_vertex:KS,morphtarget_vertex:jS,normal_fragment_begin:QS,normal_fragment_maps:eb,normal_pars_fragment:tb,normal_pars_vertex:nb,normal_vertex:ib,normalmap_pars_fragment:sb,clearcoat_normal_fragment_begin:rb,clearcoat_normal_fragment_maps:ab,clearcoat_pars_fragment:ob,iridescence_pars_fragment:lb,opaque_fragment:cb,packing:ub,premultiplied_alpha_fragment:hb,project_vertex:fb,dithering_fragment:db,dithering_pars_fragment:pb,roughnessmap_fragment:mb,roughnessmap_pars_fragment:gb,shadowmap_pars_fragment:xb,shadowmap_pars_vertex:yb,shadowmap_vertex:vb,shadowmask_pars_fragment:_b,skinbase_vertex:Sb,skinning_pars_vertex:bb,skinning_vertex:Mb,skinnormal_vertex:Tb,specularmap_fragment:Eb,specularmap_pars_fragment:Ab,tonemapping_fragment:wb,tonemapping_pars_fragment:Cb,transmission_fragment:Rb,transmission_pars_fragment:Ib,uv_pars_fragment:Lb,uv_pars_vertex:Pb,uv_vertex:Db,worldpos_vertex:Ub,background_vert:Ob,background_frag:Nb,backgroundCube_vert:Fb,backgroundCube_frag:kb,cube_vert:Bb,cube_frag:zb,depth_vert:Gb,depth_frag:Vb,distance_vert:Hb,distance_frag:Wb,equirect_vert:Xb,equirect_frag:qb,linedashed_vert:Yb,linedashed_frag:Zb,meshbasic_vert:$b,meshbasic_frag:Jb,meshlambert_vert:Kb,meshlambert_frag:jb,meshmatcap_vert:Qb,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:o1,meshtoon_frag:l1,points_vert:c1,points_frag:u1,shadow_vert:h1,shadow_frag:f1,sprite_vert:d1,sprite_frag:p1},Ya=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new fa(l),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new fs(5,5,5),u=new Li({name:"CubemapFromEquirect",uniforms:Gs(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:dn,blending:Fs});u.uniforms.tEquirect.value=t;let f=new tn(l,u),p=t.minFilter;return t.minFilter===Bs&&(t.minFilter=Cn),new Mr(1,10,this).update(e,f),t.minFilter=p,f.geometry.dispose(),f.material.dispose(),this}clear(e,t=!0,s=!0,l=!0){let u=e.getRenderTarget();for(let f=0;f<6;f++)e.setRenderTarget(this,f),e.clear(t,s,l);e.setRenderTarget(u)}},xc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new tn(new fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let s;return e.mapping===Ki||e.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=e,this.render(t,0,s),t}render(e,t,s){let l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=e,u.activeMipmapLevel=t;let f=e.width>>t;e.viewport.set(0,0,f,f),u.update(this._renderer,l),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yc(a,e,t){return new Ya(a,{minFilter:Bs,generateMipmaps:e,type:gi,colorSpace:ta,depthBuffer:t})}function Ir(a,e,t){return new Li({name:a,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:dn,blending:Fs,depthTest:!1,depthWrite:!1})}function Ap(a){return Ir(a+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wp(a){return Ir(a+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m1=256,Cp=256,g1=512,yh=class{constructor(e){this._cubeMapGenerator=new xc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,s=null){let l=t*9-1,u=(l<0?Math.max(l+1,0):Math.pow(2,l))/64,f=Math.min(Math.max(pc(6/u),16),m1),p=Math.min(2*f,Cp),m=2/p,x=2/f,v=Math.max(Math.sqrt(Math.max(u*u-x*x/3-m*m/6,0)),.25*x);s!==null&&s.width!==f&&(s.dispose(),s=null),s===null&&(s=yc(f,!1,!1),s.texture.minFilter=Cn);let M=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=x1());let S=this._blurMaterial.uniforms;return S.envMap.value=M.texture,S.falloff.value=-.5/(v*v),S.level.value=Math.log2(M.width/p),S.sourceSize.value=p,S.radius.value=f>16?Math.ceil(4*v/m):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,l=e.mapping===Ki||e.mapping===xs?t[0].width||t[0].image.width:t.width/8,u=Math.min(Math.max(pc(l),Cp),g1);return this._sourceTarget!==null&&this._sourceTarget.width!==u&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yc(u,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function x1(){return Ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var He={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Oi={basic:{uniforms:_n([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:_n([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:_n([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:_n([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:_n([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new xt(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:_n([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:_n([He.points,He.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:_n([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:_n([He.common,He.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:_n([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:_n([He.sprite,He.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:_n([He.common,He.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:_n([He.lights,He.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};Oi.physical={uniforms:_n([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var mc={r:0,b:0,g:0},y1=new Ht,Zp=new pt;Zp.set(-1,0,0,0,1,0,0,0,1);function v1(a,e,t,s,l,u){let f=new xt(0),p=l===!0?0:1,m,x,v=null,M=0,S=null,T=new WeakMap,C=null;function L(W){let k=W.isScene===!0?W.background:null;if(k&&k.isTexture){let E=k.mapping;(E===Ki||E===xs||E===Na||E===Fa)&&W.backgroundBlurriness>0&&k.isPMREMTexture===!1?k=A(W):k=e.get(k)}return k}function A(W){let k=W.background,E=T.get(W);E===void 0&&(E={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){E.texture.removeEventListener("dispose",E.onTextureDispose),E.texture=null,E.renderTarget.dispose(),E.renderTarget=null}},T.set(W,E));let O=W.backgroundBlurriness;if(E.texture!==k||E.version!==k.pmremVersion||E.blurriness!==O){let Q=k.image;if(!(Q&&(k.isCubeTexture===!0?Q.length===6&&Q.includes(void 0)===!1:Q.height>0)))return null;C===null&&(C=new yh(a)),E.renderTarget=C.fromTexture(k,O,E.renderTarget),E.texture!==k&&(E.texture!==null&&E.texture.removeEventListener("dispose",E.onTextureDispose),k.addEventListener("dispose",E.onTextureDispose),E.texture=k),E.version=k.pmremVersion,E.blurriness=O}return E.renderTarget.texture}function w(W){let k=!1,E=L(W);E===null?G(f,p):E&&E.isColor&&(G(E,1),k=!0);let O=a.xr.getEnvironmentBlendMode();O==="additive"?t.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,u),(a.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function B(W,k){let E=L(k);E&&E.isCubeTexture?(x===void 0&&(x=new tn(new fs(1,1,1),new Li({name:"BackgroundCubeMaterial",uniforms:Gs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),x.geometry.deleteAttribute("normal"),x.geometry.deleteAttribute("uv"),x.onBeforeRender=function(O,Q,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(x.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(x)),x.material.uniforms.envMap.value=E,x.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,x.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,x.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(k.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&x.material.uniforms.backgroundRotation.value.premultiply(Zp),x.material.toneMapped=It.getTransfer(E.colorSpace)!==Nt,(v!==E||M!==E.version||S!==a.toneMapping)&&(x.material.needsUpdate=!0,v=E,M=E.version,S=a.toneMapping),x.layers.enableAll(),W.unshift(x,x.geometry,x.material,0,0,null)):E&&E.isTexture&&(m===void 0&&(m=new tn(new Ta(2,2),new Li({name:"BackgroundMaterial",uniforms:Gs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(m)),m.material.uniforms.t2D.value=E,m.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,m.material.toneMapped=It.getTransfer(E.colorSpace)!==Nt,E.matrixAutoUpdate===!0&&E.updateMatrix(),m.material.uniforms.uvTransform.value.copy(E.matrix),(v!==E||M!==E.version||S!==a.toneMapping)&&(m.material.needsUpdate=!0,v=E,M=E.version,S=a.toneMapping),m.layers.enableAll(),W.unshift(m,m.geometry,m.material,0,0,null))}function G(W,k){W.getRGB(mc,fh(a)),t.buffers.color.setClear(mc.r,mc.g,mc.b,k,u)}function N(){x!==void 0&&(x.geometry.dispose(),x.material.dispose(),x=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),T=new WeakMap,C!==null&&(C.dispose(),C=null)}return{getClearColor:function(){return f},setClearColor:function(W,k=1){f.set(W),p=k,G(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(W){p=W,G(f,p)},render:w,addToRenderList:B,dispose:N}}function _1(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),s={},l=S(null),u=l,f=!1;function p(K,ce,J,ae,oe){let xe=!1,ie=M(K,ae,J,ce);u!==ie&&(u=ie,x(u.object)),xe=T(K,ae,J,oe),xe&&C(K,ae,J,oe),oe!==null&&e.update(oe,a.ELEMENT_ARRAY_BUFFER),(xe||f)&&(f=!1,N(K,ce,J,ae),oe!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function m(){return a.createVertexArray()}function x(K){return a.bindVertexArray(K)}function v(K){return a.deleteVertexArray(K)}function M(K,ce,J,ae){let oe=ae.wireframe===!0,xe=s[ce.id];xe===void 0&&(xe={},s[ce.id]=xe);let ie=K.isInstancedMesh===!0?K.id:0,Se=xe[ie];Se===void 0&&(Se={},xe[ie]=Se);let re=Se[J.id];re===void 0&&(re={},Se[J.id]=re);let _e=re[oe];return _e===void 0&&(_e=S(m()),re[oe]=_e),_e}function S(K){let ce=[],J=[],ae=[];for(let oe=0;oe<t;oe++)ce[oe]=0,J[oe]=0,ae[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ce,enabledAttributes:J,attributeDivisors:ae,object:K,attributes:{},index:null}}function T(K,ce,J,ae){let oe=u.attributes,xe=ce.attributes,ie=0,Se=J.getAttributes();for(let re in Se)if(Se[re].location>=0){let Pe=oe[re],Xe=xe[re];if(Xe===void 0&&(re==="instanceMatrix"&&K.instanceMatrix&&(Xe=K.instanceMatrix),re==="instanceColor"&&K.instanceColor&&(Xe=K.instanceColor)),Pe===void 0||Pe.attribute!==Xe||Xe&&Pe.data!==Xe.data)return!0;ie++}return u.attributesNum!==ie||u.index!==ae}function C(K,ce,J,ae){let oe={},xe=ce.attributes,ie=0,Se=J.getAttributes();for(let re in Se)if(Se[re].location>=0){let Pe=xe[re];Pe===void 0&&(re==="instanceMatrix"&&K.instanceMatrix&&(Pe=K.instanceMatrix),re==="instanceColor"&&K.instanceColor&&(Pe=K.instanceColor));let Xe={};Xe.attribute=Pe,Pe&&Pe.data&&(Xe.data=Pe.data),oe[re]=Xe,ie++}u.attributes=oe,u.attributesNum=ie,u.index=ae}function L(){let K=u.newAttributes;for(let ce=0,J=K.length;ce<J;ce++)K[ce]=0}function A(K){w(K,0)}function w(K,ce){let J=u.newAttributes,ae=u.enabledAttributes,oe=u.attributeDivisors;J[K]=1,ae[K]===0&&(a.enableVertexAttribArray(K),ae[K]=1),oe[K]!==ce&&(a.vertexAttribDivisor(K,ce),oe[K]=ce)}function B(){let K=u.newAttributes,ce=u.enabledAttributes;for(let J=0,ae=ce.length;J<ae;J++)ce[J]!==K[J]&&(a.disableVertexAttribArray(J),ce[J]=0)}function G(K,ce,J,ae,oe,xe,ie){ie===!0?a.vertexAttribIPointer(K,ce,J,oe,xe):a.vertexAttribPointer(K,ce,J,ae,oe,xe)}function N(K,ce,J,ae){L();let oe=ae.attributes,xe=J.getAttributes(),ie=ce.defaultAttributeValues;for(let Se in xe){let re=xe[Se];if(re.location>=0){let _e=oe[Se];if(_e===void 0&&(Se==="instanceMatrix"&&K.instanceMatrix&&(_e=K.instanceMatrix),Se==="instanceColor"&&K.instanceColor&&(_e=K.instanceColor)),_e!==void 0){let Pe=_e.normalized,Xe=_e.itemSize,dt=e.get(_e);if(dt===void 0)continue;let pe=dt.buffer,Be=dt.type,We=dt.bytesPerElement,it=Be===a.INT||Be===a.UNSIGNED_INT||_e.gpuType===Ll;if(_e.isInterleavedBufferAttribute){let ke=_e.data,ye=ke.isInterleavedBuffer===!0?ke.stride:ke.itemSize,Bt=_e.offset;if(ke.isInstancedInterleavedBuffer||ke.isInstancedBufferAttribute){for(let rt=0;rt<re.locationSize;rt++)w(re.location+rt,ke.meshPerAttribute);K.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=ke.meshPerAttribute*ke.count)}else for(let rt=0;rt<re.locationSize;rt++)A(re.location+rt);a.bindBuffer(a.ARRAY_BUFFER,pe);for(let rt=0;rt<re.locationSize;rt++)G(re.location+rt,Xe/re.locationSize,Be,Pe,ye*We,(Bt+Xe/re.locationSize*rt)*We,it)}else{if(_e.isInstancedBufferAttribute){for(let ke=0;ke<re.locationSize;ke++)w(re.location+ke,_e.meshPerAttribute);K.isInstancedMesh!==!0&&ae._maxInstanceCount===void 0&&(ae._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<re.locationSize;ke++)A(re.location+ke);a.bindBuffer(a.ARRAY_BUFFER,pe);for(let ke=0;ke<re.locationSize;ke++)G(re.location+ke,Xe/re.locationSize,Be,Pe,Xe*We,Xe/re.locationSize*ke*We,it)}}else if(ie!==void 0){let Pe=ie[Se];if(Pe!==void 0)switch(Pe.length){case 2:a.vertexAttrib2fv(re.location,Pe);break;case 3:a.vertexAttrib3fv(re.location,Pe);break;case 4:a.vertexAttrib4fv(re.location,Pe);break;default:a.vertexAttrib1fv(re.location,Pe)}}}}B()}function W(){Q();for(let K in s){let ce=s[K];for(let J in ce){let ae=ce[J];for(let oe in ae){let xe=ae[oe];for(let ie in xe)v(xe[ie].object),delete xe[ie];delete ae[oe]}}delete s[K]}}function k(K){if(s[K.id]===void 0)return;let ce=s[K.id];for(let J in ce){let ae=ce[J];for(let oe in ae){let xe=ae[oe];for(let ie in xe)v(xe[ie].object),delete xe[ie];delete ae[oe]}}delete s[K.id]}function E(K){for(let ce in s){let J=s[ce];for(let ae in J){let oe=J[ae];if(oe[K.id]===void 0)continue;let xe=oe[K.id];for(let ie in xe)v(xe[ie].object),delete xe[ie];delete oe[K.id]}}}function O(K){for(let ce in s){let J=s[ce],ae=K.isInstancedMesh===!0?K.id:0,oe=J[ae];if(oe!==void 0){for(let xe in oe){let ie=oe[xe];for(let Se in ie)v(ie[Se].object),delete ie[Se];delete oe[xe]}delete J[ae],Object.keys(J).length===0&&delete s[ce]}}}function Q(){H(),f=!0,u!==l&&(u=l,x(u.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:p,reset:Q,resetDefaultState:H,dispose:W,releaseStatesOfGeometry:k,releaseStatesOfObject:O,releaseStatesOfProgram:E,initAttributes:L,enableAttribute:A,disableUnusedAttributes:B}}function S1(a,e,t){let s;function l(m){s=m}function u(m,x){a.drawArrays(s,m,x),t.update(x,s,1)}function f(m,x,v){v!==0&&(a.drawArraysInstanced(s,m,x,v),t.update(x,s,v))}function p(m,x,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,x,0,v);let S=0;for(let T=0;T<v;T++)S+=x[T];t.update(S,s,1)}this.setMode=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function b1(a,e,t,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");l=a.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function f(E){return!(E!==xi&&s.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function p(E){let O=E===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Un&&E!==qn&&!O&&s.convert(E)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE))}function m(E){if(E==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let x=t.precision!==void 0?t.precision:"highp",v=m(x);v!==x&&(ut("WebGLRenderer:",x,"not supported, using",v,"instead."),x=v);let M=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=t.logarithmicDepthBuffer===!0&&M===!1;t.reversedDepthBuffer===!0&&M===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&M===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let T=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),C=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=a.getParameter(a.MAX_TEXTURE_SIZE),A=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),w=a.getParameter(a.MAX_VERTEX_ATTRIBS),B=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),G=a.getParameter(a.MAX_VARYING_VECTORS),N=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),W=a.getParameter(a.MAX_SAMPLES),k=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:f,textureTypeReadable:p,precision:x,logarithmicDepthBuffer:S,reversedDepthBuffer:M,maxTextures:T,maxVertexTextures:C,maxTextureSize:L,maxCubemapSize:A,maxAttributes:w,maxVertexUniforms:B,maxVaryings:G,maxFragmentUniforms:N,maxSamples:W,samples:k}}function M1(a){let e=this,t=null,s=0,l=!1,u=!1,f=new pi,p=new pt,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(M,S){let T=M.length!==0||S||s!==0||l;return l=S,s=M.length,T},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(M,S){t=v(M,S,0)},this.setState=function(M,S,T){let C=M.clippingPlanes,L=M.clipIntersection,A=M.clipShadows,w=a.get(M);if(!l||C===null||C.length===0||u&&!A)u?v(null):x();else{let B=u?0:s,G=B*4,N=w.clippingState||null;m.value=N,N=v(C,S,G,T);for(let W=0;W!==G;++W)N[W]=t[W];w.clippingState=N,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=B}};function x(){m.value!==t&&(m.value=t,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(M,S,T,C){let L=M!==null?M.length:0,A=null;if(L!==0){if(A=m.value,C!==!0||A===null){let w=T+L*4,B=S.matrixWorldInverse;p.getNormalMatrix(B),(A===null||A.length<w)&&(A=new Float32Array(w));for(let G=0,N=T;G!==L;++G,N+=4)f.copy(M[G]).applyMatrix4(B,p),f.normal.toArray(A,N),A[N+3]=f.constant}m.value=A,m.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,A}}var Rp=256,T1=3,E1=20,$p=256,Jp=16,A1=3,w1=new j,C1=new xt,Rr=class a{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,l=100,u={}){let{size:f=256,position:p=w1}=u,m=this._renderer;this._setSize(f);let x=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);let M=m.autoClear,S=m.autoClearColor,T=m.autoClearDepth,C=m.autoClearStencil,L=e.background;m.autoClear=!0,m.autoClearColor=!0,m.autoClearDepth=!0,m.autoClearStencil=!0,L===null&&(e.background=m.getClearColor(C1));let A=new Mr(s,l,v);return A.position.copy(p),A.update(m,e),m.autoClear=M,m.autoClearColor=S,m.autoClearDepth=T,m.autoClearStencil=C,e.background=L,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(x,t)),this._applyPMREM(x),x}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rp,pc(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===xs?this._setSize(e.image.length===0?Rp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let s=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){let e=this._cubeSize,t=yc(e,!1,!1),s=Math.log2(e)-T1;for(let l=0;l<=s;l++)t.texture.mipmaps.push({width:e>>l,height:e>>l});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=yc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=I1());let t=this._cubeSize,s=e.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;let u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(t/Jp);for(let f=0;f<=s;f++){let p=a.lodToRoughness(f,s);if(f>s-A1)u.roughness.value=p,this._cubeMapGenerator.render(e,f,this._integrationMaterial);else{let m=p>0?Math.log2(t)+.5*Math.log2(6/($p*Math.pow(p,4)))+.5:0;l.roughness.value=p,l.lodBias.value=m,this._cubeMapGenerator.render(e,f,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=L1());let s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._cubeMapGenerator.render(e,0,s),l.envMap.value=e.texture,this._cubeMapGenerator.render(u,0,s)}};function R1(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$p}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I1(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L1(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function P1(a){let e=new WeakMap,t=new WeakMap,s=null;function l(S,T=!1){return S==null?null:T?f(S):u(S)}function u(S){if(S&&S.isTexture){let T=S.mapping;if(T===Na||T===Fa)if(e.has(S)){let C=e.get(S).texture;return p(C,S.mapping)}else{let C=S.image;if(C&&C.height>0){let L=new Ya(C.height);return L.fromEquirectangularTexture(a,S),e.set(S,L),S.addEventListener("dispose",x),p(L.texture,S.mapping)}else return null}}return S}function f(S){if(S&&S.isTexture&&S.isPMREMTexture!==!0){let T=S.mapping,C=T===Na||T===Fa,L=T===Ki||T===xs;if(C||L){let A=t.get(S),w=A!==void 0?A.texture.pmremVersion:0;if(S.isRenderTargetTexture&&S.pmremVersion!==w)return s===null&&(s=new Rr(a)),A=C?s.fromEquirectangular(S,A):s.fromCubemap(S,A),A.texture.pmremVersion=S.pmremVersion,t.set(S,A),A.texture;if(A!==void 0)return A.texture;{let B=S.image;return C&&B&&B.height>0||L&&B&&m(B)?(s===null&&(s=new Rr(a)),A=C?s.fromEquirectangular(S):s.fromCubemap(S),A.texture.pmremVersion=S.pmremVersion,t.set(S,A),S.addEventListener("dispose",v),A.texture):null}}}return S}function p(S,T){return T===Na?S.mapping=Ki:T===Fa&&(S.mapping=xs),S}function m(S){let T=0,C=6;for(let L=0;L<C;L++)S[L]!==void 0&&T++;return T===C}function x(S){let T=S.target;T.removeEventListener("dispose",x);let C=e.get(T);C!==void 0&&(e.delete(T),C.dispose())}function v(S){let T=S.target;T.removeEventListener("dispose",v);let C=t.get(T);C!==void 0&&(t.delete(T),C.dispose())}function M(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:M}}function D1(a){let e={};function t(s){if(e[s]!==void 0)return e[s];let l=a.getExtension(s);return e[s]=l,l}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){let l=t(s);return l===null&&ei("WebGLRenderer: "+s+" extension not supported."),l}}}function U1(a,e,t,s){let l={},u=new WeakMap,f=new FinalizationRegistry(C=>delete l[C]);function p(C){m(C.target)}function m(C){C.index!==null&&e.remove(C.index);for(let A in C.attributes)e.remove(C.attributes[A]);C.removeEventListener("dispose",p),delete l[C.id],f.unregister(C);let L=u.get(C);L&&(e.remove(L),u.delete(C)),s.releaseStatesOfGeometry(C),C.isInstancedBufferGeometry===!0&&delete C._maxInstanceCount,t.memory.geometries--}function x(C,L){return l[L.id]!==void 0||(L.addEventListener("dispose",p),l[L.id]=new WeakRef(L),f.register(L,L.id,L),t.memory.geometries++),L}function v(C){let L=C.attributes;for(let A in L)e.update(L[A],a.ARRAY_BUFFER)}function M(C){let L=C.index,A=C.attributes.position,w=0;if(A===void 0)return;let B=L!==null?L.count:A.count-1,G=A.count>=65535?la:oa,N=new G(Math.ceil(B/3)*6,1),W=N.array;if(L!==null){let E=L.array;w=L.version;for(let O=0,Q=0;O<B;O+=3){let H=E[O+0],K=E[O+1],ce=E[O+2];W[Q++]=H,W[Q++]=K,W[Q++]=K,W[Q++]=ce,W[Q++]=ce,W[Q++]=H}}else{w=A.version;for(let E=0,O=0;E<B;E+=3){let Q=E+0,H=E+1,K=E+2;W[O++]=Q,W[O++]=H,W[O++]=H,W[O++]=K,W[O++]=K,W[O++]=Q}}N.version=w;let k=u.get(C);k&&e.remove(k),u.set(C,N)}function S(C){let L=u.get(C);if(L){let A=C.index;A!==null&&L.version<A.version&&M(C)}else M(C);return u.get(C)}function T(){for(let C in l){let L=l[C].deref();L!==void 0&&m(L)}}return{get:x,update:v,getWireframeAttribute:S,dispose:T}}function O1(a,e,t){let s;function l(M){s=M}let u,f;function p(M){u=M.type,f=M.bytesPerElement}function m(M,S){a.drawElements(s,S,u,M*f),t.update(S,s,1)}function x(M,S,T){T!==0&&(a.drawElementsInstanced(s,S,u,M*f,T),t.update(S,s,T))}function v(M,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,M,0,T);let L=0;for(let A=0;A<T;A++)L+=S[A];t.update(L,s,1)}this.setMode=l,this.setIndex=p,this.render=m,this.renderInstances=x,this.renderMultiDraw=v}function N1(a){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,f,p){switch(t.calls++,f){case a.TRIANGLES:t.triangles+=p*(u/3);break;case a.LINES:t.lines+=p*(u/2);break;case a.LINE_STRIP:t.lines+=p*(u-1);break;case a.LINE_LOOP:t.lines+=p*u;break;case a.POINTS:t.points+=p*u;break;default:ct("WebGLInfo: Unknown draw mode:",f);break}}function l(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:l,update:s}}function F1(a,e,t){let s=new WeakMap,l=new qt;function u(f,p,m){let x=f.morphTargetInfluences,v=p.morphAttributes.position||p.morphAttributes.normal||p.morphAttributes.color,M=v!==void 0?v.length:0,S=s.get(p);if(S===void 0||S.count!==M){let Q=function(){E.dispose(),s.delete(p),p.removeEventListener("dispose",Q)};S!==void 0&&S.texture.dispose();let T=p.morphAttributes.position!==void 0,C=p.morphAttributes.normal!==void 0,L=p.morphAttributes.color!==void 0,A=p.morphAttributes.position||[],w=p.morphAttributes.normal||[],B=p.morphAttributes.color||[],G=0;T===!0&&(G=1),C===!0&&(G=2),L===!0&&(G=3);let N=p.attributes.position.count*G,W=1;N>e.maxTextureSize&&(W=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);let k=new Float32Array(N*W*4*M),E=new sa(k,N,W,M);E.type=qn,E.needsUpdate=!0;let O=G*4;for(let H=0;H<M;H++){let K=A[H],ce=w[H],J=B[H],ae=N*W*4*H;for(let oe=0;oe<K.count;oe++){let xe=oe*O;T===!0&&(l.fromBufferAttribute(K,oe),k[ae+xe+0]=l.x,k[ae+xe+1]=l.y,k[ae+xe+2]=l.z,k[ae+xe+3]=0),C===!0&&(l.fromBufferAttribute(ce,oe),k[ae+xe+4]=l.x,k[ae+xe+5]=l.y,k[ae+xe+6]=l.z,k[ae+xe+7]=0),L===!0&&(l.fromBufferAttribute(J,oe),k[ae+xe+8]=l.x,k[ae+xe+9]=l.y,k[ae+xe+10]=l.z,k[ae+xe+11]=J.itemSize===4?l.w:1)}}S={count:M,texture:E,size:new Re(N,W)},s.set(p,S),p.addEventListener("dispose",Q)}if(f.isInstancedMesh===!0&&f.morphTexture!==null)m.getUniforms().setValue(a,"morphTexture",f.morphTexture,t);else{let T=0;for(let L=0;L<x.length;L++)T+=x[L];let C=p.morphTargetsRelative?1:1-T;m.getUniforms().setValue(a,"morphTargetBaseInfluence",C),m.getUniforms().setValue(a,"morphTargetInfluences",x)}m.getUniforms().setValue(a,"morphTargetsTexture",S.texture,t),m.getUniforms().setValue(a,"morphTargetsTextureSize",S.size)}return{update:u}}function k1(a,e,t,s,l){let u=new WeakMap;function f(x){let v=l.render.frame,M=x.geometry,S=e.get(x,M);if(u.get(S)!==v&&(e.update(S),u.set(S,v)),x.isInstancedMesh&&(x.hasEventListener("dispose",m)===!1&&x.addEventListener("dispose",m),u.get(x)!==v&&(t.update(x.instanceMatrix,a.ARRAY_BUFFER),x.instanceColor!==null&&t.update(x.instanceColor,a.ARRAY_BUFFER),u.set(x,v))),x.isSkinnedMesh){let T=x.skeleton;u.get(T)!==v&&(T.update(),u.set(T,v))}return S}function p(){u=new WeakMap}function m(x){let v=x.target;v.removeEventListener("dispose",m),s.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:f,dispose:p}}var B1={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Oa]:"ACES_FILMIC_TONE_MAPPING",[$u]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[Zu]:"CUSTOM_TONE_MAPPING"};function z1(a,e,t,s,l,u){let f=new Hn(e,t,{type:a,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),p=null,m=null,x=null,v=new qi;v.setAttribute("position",new Dn([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new Dn([0,2,0,0,2,0],2));let M=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),S=new tn(v,M),T=new Ia(-1,1,1,-1,0,1),C=null,L=null,A=!1,w,B=null,G=[],N=!1,W=performance.now();this.setSize=function(k,E){f.setSize(k,E),p!==null&&p.setSize(k,E),m!==null&&m.setSize(k,E);for(let O=0;O<G.length;O++){let Q=G[O];Q.setSize&&Q.setSize(k,E)}},this.setEffects=function(k){G=k,N=G.length>0&&G[0].isRenderPass===!0;let E=f.width,O=f.height;G.length>0&&p===null&&(p=new Hn(E,O,{type:gi,depthBuffer:!1,stencilBuffer:!1}),m=new Hn(E,O,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let Q=l===!0&&G.some(H=>H.needsDepthTexture===!0);Q!==(f.depthTexture!==null)&&(Q===!0&&x===null&&(x=new Zi(E,O),u===!0&&(x.format=Di,x.type=zs)),f.dispose(),f.depthTexture=Q?x:null,f.resolveDepthBuffer=Q,f.storeMultisampledDepthBuffer=Q);for(let H=0;H<G.length;H++){let K=G[H];K.setSize&&K.setSize(E,O),Q&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(x)}},this.begin=function(k,E){if(A||k.toneMapping===ni&&G.length===0)return!1;if(B=E,E!==null){let O=E.width,Q=E.height;(f.width!==O||f.height!==Q)&&this.setSize(O,Q)}return N===!1&&k.setRenderTarget(f),w=k.toneMapping,k.toneMapping=ni,!0},this.hasRenderPass=function(){return N},this.end=function(k){k.toneMapping=w,A=!0;let E=performance.now(),O=(E-W)/1e3;W=E;let Q=f,H=p;for(let K=0;K<G.length;K++){let ce=G[K];ce.enabled!==!1&&(ce.render(k,H,Q,O),ce.needsSwap!==!1&&(Q=H,H=H===p?m:p))}if(C!==k.outputColorSpace||L!==k.toneMapping){C=k.outputColorSpace,L=k.toneMapping,M.defines={},It.getTransfer(C)===Nt&&(M.defines.SRGB_TRANSFER="");let K=B1[L];K&&(M.defines[K]=""),M.needsUpdate=!0}M.uniforms.tDiffuse.value=Q.texture,k.setRenderTarget(B),k.render(S,T),B=null,A=!1},this.isCompositing=function(){return A},this.dispose=function(){f.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),x!==null&&x.dispose(),v.dispose(),M.dispose()}}var Kp=new Rn,jp=new Zi(1,1),Qp=new pa(1),em=new sa,tm=new sl,nm=new fa,Ip=[],Lp=[],Pp=new Float32Array(16),Dp=new Float32Array(9),Up=new Float32Array(4);function Lr(a,e,t){let s=a[0];if(s<=0||s>0)return a;let l=e*t,u=Ip[l];if(u===void 0&&(u=new Float32Array(l),Ip[l]=u),e!==0){s.toArray(u,0);for(let f=1,p=0;f!==e;++f)p+=t,a[f].toArray(u,p)}return u}function on(a,e){if(a.length!==e.length)return!1;for(let t=0,s=a.length;t<s;t++)if(a[t]!==e[t])return!1;return!0}function ln(a,e){for(let t=0,s=e.length;t<s;t++)a[t]=e[t]}function _c(a,e){let t=Lp[e];t===void 0&&(t=new Int32Array(e),Lp[e]=t);for(let s=0;s!==e;++s)t[s]=a.allocateTextureUnit();return t}function G1(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function V1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;a.uniform2fv(this.addr,e),ln(t,e)}}function H1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;a.uniform3fv(this.addr,e),ln(t,e)}}function W1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;a.uniform4fv(this.addr,e),ln(t,e)}}function X1(a,e){let t=this.cache,s=e.elements;if(s===void 0){if(on(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,s))return;Up.set(s),a.uniformMatrix2fv(this.addr,!1,Up),ln(t,s)}}function q1(a,e){let t=this.cache,s=e.elements;if(s===void 0){if(on(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,s))return;Dp.set(s),a.uniformMatrix3fv(this.addr,!1,Dp),ln(t,s)}}function Y1(a,e){let t=this.cache,s=e.elements;if(s===void 0){if(on(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,s))return;Pp.set(s),a.uniformMatrix4fv(this.addr,!1,Pp),ln(t,s)}}function Z1(a,e){let t=this.cache;e=Number(e),t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function $1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;a.uniform2iv(this.addr,e),ln(t,e)}}function J1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;a.uniform3iv(this.addr,e),ln(t,e)}}function K1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;a.uniform4iv(this.addr,e),ln(t,e)}}function j1(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function Q1(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;a.uniform2uiv(this.addr,e),ln(t,e)}}function eM(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;a.uniform3uiv(this.addr,e),ln(t,e)}}function tM(a,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;a.uniform4uiv(this.addr,e),ln(t,e)}}function Sc(a){return a.version===0&&(a.compareFunction=oh,a.needsUpdate=!0),a}function nM(a,e,t){let s=this.cache,l=t.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let u;this.type===a.SAMPLER_2D_SHADOW?u=Sc(jp):u=Kp,t.setTexture2D(e||u,l)}function iM(a,e,t){let s=this.cache,l=t.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),t.setTexture3D(e||tm,l)}function sM(a,e,t){let s=this.cache,l=t.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l);let u;this.type===a.SAMPLER_CUBE_SHADOW?u=Sc(Qp):u=nm,t.setTextureCube(e||u,l)}function rM(a,e,t){let s=this.cache,l=t.allocateTextureUnit();s[0]!==l&&(a.uniform1i(this.addr,l),s[0]=l),t.setTexture2DArray(e||em,l)}function aM(a){switch(a){case 5126:return G1;case 35664:return V1;case 35665:return H1;case 35666:return W1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return $1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return j1;case 36294:return Q1;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function oM(a,e){a.uniform1fv(this.addr,e)}function lM(a,e){let t=Lr(e,this.size,2);a.uniform2fv(this.addr,t)}function cM(a,e){let t=Lr(e,this.size,3);a.uniform3fv(this.addr,t)}function uM(a,e){let t=Lr(e,this.size,4);a.uniform4fv(this.addr,t)}function hM(a,e){let t=Lr(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function fM(a,e){let t=Lr(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function dM(a,e){let t=Lr(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function pM(a,e){a.uniform1iv(this.addr,e)}function mM(a,e){a.uniform2iv(this.addr,e)}function gM(a,e){a.uniform3iv(this.addr,e)}function xM(a,e){a.uniform4iv(this.addr,e)}function yM(a,e){a.uniform1uiv(this.addr,e)}function vM(a,e){a.uniform2uiv(this.addr,e)}function _M(a,e){a.uniform3uiv(this.addr,e)}function SM(a,e){a.uniform4uiv(this.addr,e)}function bM(a,e,t){let s=this.cache,l=e.length,u=_c(t,l);on(s,u)||(a.uniform1iv(this.addr,u),ln(s,u));let f;this.type===a.SAMPLER_2D_SHADOW?f=Sc(jp):f=Kp;for(let p=0;p!==l;++p)t.setTexture2D(e[p]||f,u[p])}function MM(a,e,t){let s=this.cache,l=e.length,u=_c(t,l);on(s,u)||(a.uniform1iv(this.addr,u),ln(s,u));for(let f=0;f!==l;++f)t.setTexture3D(e[f]||tm,u[f])}function TM(a,e,t){let s=this.cache,l=e.length,u=_c(t,l);on(s,u)||(a.uniform1iv(this.addr,u),ln(s,u));let f;this.type===a.SAMPLER_CUBE_SHADOW?f=Sc(Qp):f=nm;for(let p=0;p!==l;++p)t.setTextureCube(e[p]||f,u[p])}function EM(a,e,t){let s=this.cache,l=e.length,u=_c(t,l);on(s,u)||(a.uniform1iv(this.addr,u),ln(s,u));for(let f=0;f!==l;++f)t.setTexture2DArray(e[f]||em,u[f])}function AM(a){switch(a){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return hM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return yM;case 36294:return vM;case 36295:return _M;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return EM}}var vh=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=aM(t.type)}},_h=class{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AM(t.type)}},Sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){let l=this.seq;for(let u=0,f=l.length;u!==f;++u){let p=l[u];p.setValue(e,t[p.id],s)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Op(a,e){a.seq.push(e),a.map[e.id]=e}function wM(a,e,t){let s=a.name,l=s.length;for(gh.lastIndex=0;;){let u=gh.exec(s),f=gh.lastIndex,p=u[1],m=u[2]==="]",x=u[3];if(m&&(p=p|0),x===void 0||x==="["&&f+2===l){Op(t,x===void 0?new vh(p,a,e):new _h(p,a,e));break}else{let M=t.map[p];M===void 0&&(M=new Sh(p),Op(t,M)),t=M}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let f=0;f<s;++f){let p=e.getActiveUniform(t,f),m=e.getUniformLocation(t,p.name);wM(p,m,this)}let l=[],u=[];for(let f of this.seq)f.type===e.SAMPLER_2D_SHADOW||f.type===e.SAMPLER_CUBE_SHADOW||f.type===e.SAMPLER_2D_ARRAY_SHADOW?l.push(f):u.push(f);l.length>0&&(this.seq=l.concat(u))}setValue(e,t,s,l){let u=this.map[t];u!==void 0&&u.setValue(e,s,l)}setOptional(e,t,s){let l=t[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,t,s,l){for(let u=0,f=t.length;u!==f;++u){let p=t[u],m=s[p.id];m.needsUpdate!==!1&&p.setValue(e,m.value,l)}}static seqWithValue(e,t){let s=[];for(let l=0,u=e.length;l!==u;++l){let f=e[l];f.id in t&&s.push(f)}return s}};function Np(a,e,t){let s=a.createShader(e);return a.shaderSource(s,t),a.compileShader(s),s}var CM=37297,RM=0;function IM(a,e){let t=a.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,t.length);for(let f=l;f<u;f++){let p=f+1;s.push(`${p===e?">":" "} ${p}: ${t[f]}`)}return s.join(`
`)}var Fp=new pt;function LM(a){It._getMatrix(Fp,It.workingColorSpace,a);let e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(a)){case na:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function kp(a,e,t){let s=a.getShaderParameter(e,a.COMPILE_STATUS),u=(a.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";let f=/ERROR: 0:(\d+)/.exec(u);if(f){let p=parseInt(f[1]);return t.toUpperCase()+`

`+u+`

`+IM(a.getShaderSource(e),p)}else return u}function PM(a,e){let t=LM(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DM={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[Oa]:"ACESFilmic",[$u]:"AgX",[Ju]:"Neutral",[Zu]:"Custom"};function UM(a,e){let t=DM[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new j;function OM(){It.getLuminanceCoefficients(gc);let a=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function FM(a){let e=[];for(let t in a){let s=a[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function kM(a,e){let t={},s=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){let u=a.getActiveAttrib(e,l),f=u.name,p=1;u.type===a.FLOAT_MAT2&&(p=2),u.type===a.FLOAT_MAT3&&(p=3),u.type===a.FLOAT_MAT4&&(p=4),t[f]={type:u.type,location:a.getAttribLocation(e,f),locationSize:p}}return t}function qa(a){return a!==""}function Bp(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zp(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var BM=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(a){return a.replace(BM,zM)}function zM(a,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bh(t)}var GM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(a){return a.replace(GM,VM)}function VM(a,e,t,s){let l="";for(let u=parseInt(e);u<parseInt(t);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Vp(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var HM={[Ua]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function WM(a){return HM[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XM={[xs]:"ENVMAP_MODE_REFRACTION"};function qM(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":XM[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YM={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[np]:"ENVMAP_BLENDING_MIX",[ip]:"ENVMAP_BLENDING_ADD"};function ZM(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":YM[a.combine]||"ENVMAP_BLENDING_NONE"}function $M(a,e,t,s){let l=a.getContext(),u=t.defines,f=t.vertexShader,p=t.fragmentShader,m=WM(t),x=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=qM(t),M=ZM(t),S=NM(t),T=FM(u),C=l.createProgram(),L,A,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(L=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(qa).join(`
`),L.length>0&&(L+=`
`),A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(qa).join(`
`),A.length>0&&(A+=`
`)):(L=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),A=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.envMap?"#define "+v:"",t.envMap?"#define "+M:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+m:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?At.tonemapping_pars_fragment:"",t.toneMapping!==ni?UM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,PM("linearToOutputTexel",t.outputColorSpace),OM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),f=bh(f),f=Bp(f,t),f=zp(f,t),p=bh(p),p=Bp(p,t),p=zp(p,t),f=Gp(f),p=Gp(p),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,L=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,A=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let B=w+L+f,G=w+A+p,N=Np(l,l.VERTEX_SHADER,B),W=Np(l,l.FRAGMENT_SHADER,G);l.attachShader(C,N),l.attachShader(C,W),t.index0AttributeName!==void 0?l.bindAttribLocation(C,0,t.index0AttributeName):t.hasPositionAttribute===!0&&l.bindAttribLocation(C,0,"position"),l.linkProgram(C);function k(H){if(a.debug.checkShaderErrors){let K=l.getProgramInfoLog(C)||"",ce=l.getShaderInfoLog(N)||"",J=l.getShaderInfoLog(W)||"",ae=K.trim(),oe=ce.trim(),xe=J.trim(),ie=!0,Se=!0;if(l.getProgramParameter(C,l.LINK_STATUS)===!1)if(ie=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(l,C,N,W);else{let re=kp(l,N,"vertex"),_e=kp(l,W,"fragment");ct("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(C,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ae+`
`+re+`
`+_e)}else ae!==""?ut("WebGLProgram: Program Info Log:",ae):(oe===""||xe==="")&&(Se=!1);Se&&(H.diagnostics={runnable:ie,programLog:ae,vertexShader:{log:oe,prefix:L},fragmentShader:{log:xe,prefix:A}})}l.deleteShader(N),l.deleteShader(W),E=new Cr(l,C),O=kM(l,C)}let E;this.getUniforms=function(){return E===void 0&&k(this),E};let O;this.getAttributes=function(){return O===void 0&&k(this),O};let Q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=l.getProgramParameter(C,CM)),Q},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RM++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=N,this.fragmentShader=W,this}var JM=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){let l=this._getShaderCacheForMaterial(e);return l.has(t)===!1&&(l.add(t),t.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){let t=this.shaderCache,s=t.get(e);return s===void 0&&(s=new Th(e),t.set(e,s)),s}},Th=class{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}};function KM(a){return a===ys||a===Va||a===Ha}function jM(a,e,t,s,l,u){let f=new ra,p=new Mh,m=new Set,x=[],v=new Map,M=s.logarithmicDepthBuffer,S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(E){return m.add(E),E===0?"uv":`uv${E}`}function C(E,O,Q,H,K,ce){let J=H.fog,ae=K.geometry,oe=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,xe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,ie=e.get(E.envMap||oe,xe),Se=S[E.type],re=s.precision;E.precision!==null&&(re=s.getMaxPrecision(E.precision),re!==E.precision&&ut("WebGLProgram.getParameters:",E.precision,"not supported, using",re,"instead."));let _e=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Pe=_e!==void 0?_e.length:0,Xe=0;ae.morphAttributes.position!==void 0&&(Xe=1),ae.morphAttributes.normal!==void 0&&(Xe=2),ae.morphAttributes.color!==void 0&&(Xe=3);let dt,pe,Be,We;if(Se){let Ne=Oi[Se];dt=Ne.vertexShader,pe=Ne.fragmentShader}else{dt=E.vertexShader,pe=E.fragmentShader;let Ne=p.getVertexShaderStage(E),vt=p.getFragmentShaderStage(E);p.update(E,Ne,vt),Be=Ne.id,We=vt.id}let it=a.getRenderTarget(),ke=a.state.buffers.depth.getReversed(),ye=K.isInstancedMesh===!0,Bt=K.isBatchedMesh===!0,rt=!!E.map,_t=!!E.matcap,Rt=!!ie,ve=Rt&&ie.isPMREMTexture===!0,ne=!!E.aoMap,he=!!E.lightMap,ze=!!E.bumpMap&&E.wireframe===!1,Le=!!E.normalMap,ht=!!E.displacementMap,et=!!E.emissiveMap,Tt=!!E.metalnessMap,Et=!!E.roughnessMap,Lt=E.anisotropy>0,Z=E.clearcoat>0,jt=E.diffuseRoughness>0,yt=E.dispersion>0,ft=E.retroreflectivity>0,Ee=E.iridescence>0,Xt=E.sheen>0,nt=E.transmission>0,ot=Lt&&!!E.anisotropyMap,U=Z&&!!E.clearcoatMap,R=Z&&!!E.clearcoatNormalMap,ee=Z&&!!E.clearcoatRoughnessMap,be=jt&&!!E.diffuseRoughnessMap,X=Ee&&!!E.iridescenceMap,we=Ee&&!!E.iridescenceThicknessMap,Ie=Xt&&!!E.sheenColorMap,me=Xt&&!!E.sheenRoughnessMap,ge=!!E.specularMap,Ce=!!E.specularColorMap,$e=!!E.specularIntensityMap,V=nt&&!!E.transmissionMap,de=nt&&!!E.thicknessMap,Me=!!E.gradientMap,Ae=!!E.alphaMap,Oe=E.alphaTest>0,Ge=!!E.alphaHash,Je=!!E.extensions,F=ni;E.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(F=a.toneMapping);let gt=ve?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,fe={shaderID:Se,shaderType:E.type,shaderName:E.name,vertexShader:dt,fragmentShader:pe,defines:E.defines,customVertexShaderID:Be,customFragmentShaderID:We,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:re,batching:Bt,batchingColor:Bt&&K._colorsTexture!==null,instancing:ye,instancingColor:ye&&K.instanceColor!==null,instancingMorph:ye&&K.morphTexture!==null,outputColorSpace:it===null?a.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:rt,matcap:_t,envMap:Rt,envMapMode:Rt&&ie.mapping,envMapPMREM:ve,envMapMaxLod:ve?gt.length-1:null,envMapSize:ve?gt[0].width:null,aoMap:ne,lightMap:he,bumpMap:ze,normalMap:Le,displacementMap:ht,emissiveMap:et,normalMapObjectSpace:Le&&E.normalMapType===ap,normalMapTangentSpace:Le&&E.normalMapType===Wa,packedNormalMap:Le&&E.normalMapType===Wa&&KM(E.normalMap.format),metalnessMap:Tt,roughnessMap:Et,anisotropy:Lt,anisotropyMap:ot,clearcoat:Z,clearcoatMap:U,clearcoatNormalMap:R,clearcoatRoughnessMap:ee,diffuseRoughness:jt,diffuseRoughnessMap:be,dispersion:yt,retroreflection:ft,iridescence:Ee,iridescenceMap:X,iridescenceThicknessMap:we,sheen:Xt,sheenColorMap:Ie,sheenRoughnessMap:me,specularMap:ge,specularColorMap:Ce,specularIntensityMap:$e,transmission:nt,transmissionMap:V,thicknessMap:de,gradientMap:Me,opaque:E.transparent===!1&&E.blending===Er&&E.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Oe,alphaHash:Ge,combine:E.combine,mapUv:rt&&T(E.map.channel),aoMapUv:ne&&T(E.aoMap.channel),lightMapUv:he&&T(E.lightMap.channel),bumpMapUv:ze&&T(E.bumpMap.channel),normalMapUv:Le&&T(E.normalMap.channel),displacementMapUv:ht&&T(E.displacementMap.channel),emissiveMapUv:et&&T(E.emissiveMap.channel),metalnessMapUv:Tt&&T(E.metalnessMap.channel),roughnessMapUv:Et&&T(E.roughnessMap.channel),anisotropyMapUv:ot&&T(E.anisotropyMap.channel),clearcoatMapUv:U&&T(E.clearcoatMap.channel),clearcoatNormalMapUv:R&&T(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&T(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&T(E.diffuseRoughnessMap.channel),iridescenceMapUv:X&&T(E.iridescenceMap.channel),iridescenceThicknessMapUv:we&&T(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&T(E.sheenColorMap.channel),sheenRoughnessMapUv:me&&T(E.sheenRoughnessMap.channel),specularMapUv:ge&&T(E.specularMap.channel),specularColorMapUv:Ce&&T(E.specularColorMap.channel),specularIntensityMapUv:$e&&T(E.specularIntensityMap.channel),transmissionMapUv:V&&T(E.transmissionMap.channel),thicknessMapUv:de&&T(E.thicknessMap.channel),alphaMapUv:Ae&&T(E.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Le||Lt),vertexNormals:!!ae.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ae.attributes.uv&&(rt||Ae),fog:!!J,useFog:E.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||ae.attributes.normal===void 0&&Le===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:ke,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:ae.attributes.position!==void 0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:Pe,morphTextureStride:Xe,numSunLights:O.sun.length,numDirLights:O.directional.length,numPointLights:O.point.length,numSpotLights:O.spot.length,numSpotLightMaps:O.spotLightMap.length,numRectAreaLights:O.rectArea.length,numHemiLights:O.hemi.length,numSunLightShadows:O.sunShadowMap.length,numDirLightShadows:O.directionalShadowMap.length,numPointLightShadows:O.pointShadowMap.length,numSpotLightShadows:O.spotShadowMap.length,numSpotLightShadowsWithMaps:O.numSpotLightShadowsWithMaps,numLightProbeGrids:ce.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:E.dithering,shadowMapEnabled:a.shadowMap.enabled&&Q.length>0,shadowMapType:a.shadowMap.type,toneMapping:F,decodeVideoTexture:rt&&E.map.isVideoTexture===!0&&It.getTransfer(E.map.colorSpace)===Nt,decodeVideoTextureEmissive:et&&E.emissiveMap.isVideoTexture===!0&&It.getTransfer(E.emissiveMap.colorSpace)===Nt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Pi,flipSided:E.side===dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Je&&E.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&E.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return fe.vertexUv1s=m.has(1),fe.vertexUv2s=m.has(2),fe.vertexUv3s=m.has(3),m.clear(),fe}function L(E){let O=[];if(E.shaderID?O.push(E.shaderID):(O.push(E.customVertexShaderID),O.push(E.customFragmentShaderID)),E.defines!==void 0)for(let Q in E.defines)O.push(Q),O.push(E.defines[Q]);return E.isRawShaderMaterial===!1&&(A(O,E),w(O,E)),O.push(E.customProgramCacheKey),O.join()}function A(E,O){E.push(O.precision),E.push(O.outputColorSpace),E.push(O.envMapMode),E.push(O.envMapPMREM),E.push(O.envMapMaxLod),E.push(O.envMapSize),E.push(O.mapUv),E.push(O.alphaMapUv),E.push(O.lightMapUv),E.push(O.aoMapUv),E.push(O.bumpMapUv),E.push(O.normalMapUv),E.push(O.displacementMapUv),E.push(O.emissiveMapUv),E.push(O.metalnessMapUv),E.push(O.roughnessMapUv),E.push(O.anisotropyMapUv),E.push(O.clearcoatMapUv),E.push(O.clearcoatNormalMapUv),E.push(O.clearcoatRoughnessMapUv),E.push(O.diffuseRoughnessMapUv),E.push(O.iridescenceMapUv),E.push(O.iridescenceThicknessMapUv),E.push(O.sheenColorMapUv),E.push(O.sheenRoughnessMapUv),E.push(O.specularMapUv),E.push(O.specularColorMapUv),E.push(O.specularIntensityMapUv),E.push(O.transmissionMapUv),E.push(O.thicknessMapUv),E.push(O.combine),E.push(O.fogExp2),E.push(O.sizeAttenuation),E.push(O.morphTargetsCount),E.push(O.numSunLights),E.push(O.numDirLights),E.push(O.numPointLights),E.push(O.numSpotLights),E.push(O.numSpotLightMaps),E.push(O.numHemiLights),E.push(O.numRectAreaLights),E.push(O.numSunLightShadows),E.push(O.numDirLightShadows),E.push(O.numPointLightShadows),E.push(O.numSpotLightShadows),E.push(O.numSpotLightShadowsWithMaps),E.push(O.numLightProbeGrids),E.push(O.shadowMapType),E.push(O.toneMapping),E.push(O.numClippingPlanes),E.push(O.numClipIntersection),E.push(O.depthPacking)}function w(E,O){f.disableAll(),O.instancing&&f.enable(0),O.instancingColor&&f.enable(1),O.instancingMorph&&f.enable(2),O.matcap&&f.enable(3),O.envMap&&f.enable(4),O.normalMapObjectSpace&&f.enable(5),O.normalMapTangentSpace&&f.enable(6),O.clearcoat&&f.enable(7),O.iridescence&&f.enable(8),O.alphaTest&&f.enable(9),O.vertexColors&&f.enable(10),O.vertexAlphas&&f.enable(11),O.vertexUv1s&&f.enable(12),O.vertexUv2s&&f.enable(13),O.vertexUv3s&&f.enable(14),O.vertexTangents&&f.enable(15),O.anisotropy&&f.enable(16),O.alphaHash&&f.enable(17),O.batching&&f.enable(18),O.dispersion&&f.enable(19),O.retroreflection&&f.enable(24),O.diffuseRoughness&&f.enable(25),O.batchingColor&&f.enable(20),O.gradientMap&&f.enable(21),O.packedNormalMap&&f.enable(22),O.vertexNormals&&f.enable(23),E.push(f.mask),f.disableAll(),O.fog&&f.enable(0),O.useFog&&f.enable(1),O.flatShading&&f.enable(2),O.logarithmicDepthBuffer&&f.enable(3),O.reversedDepthBuffer&&f.enable(4),O.skinning&&f.enable(5),O.morphTargets&&f.enable(6),O.morphNormals&&f.enable(7),O.morphColors&&f.enable(8),O.premultipliedAlpha&&f.enable(9),O.shadowMapEnabled&&f.enable(10),O.doubleSided&&f.enable(11),O.flipSided&&f.enable(12),O.useDepthPacking&&f.enable(13),O.dithering&&f.enable(14),O.transmission&&f.enable(15),O.sheen&&f.enable(16),O.opaque&&f.enable(17),O.pointsUvs&&f.enable(18),O.decodeVideoTexture&&f.enable(19),O.decodeVideoTextureEmissive&&f.enable(20),O.alphaToCoverage&&f.enable(21),O.numLightProbeGrids>0&&f.enable(22),O.hasPositionAttribute&&f.enable(23),E.push(f.mask)}function B(E){let O=S[E.type],Q;if(O){let H=Oi[O];Q=Mp.clone(H.uniforms)}else Q=E.uniforms;return Q}function G(E,O){let Q=v.get(O);return Q!==void 0?++Q.usedTimes:(Q=new $M(a,O,E,l),x.push(Q),v.set(O,Q)),Q}function N(E){if(--E.usedTimes===0){let O=x.indexOf(E);x[O]=x[x.length-1],x.pop(),v.delete(E.cacheKey),E.destroy()}}function W(E){p.remove(E)}function k(){p.dispose()}return{getParameters:C,getProgramCacheKey:L,getUniforms:B,acquireProgram:G,releaseProgram:N,releaseShaderCache:W,programs:x,dispose:k}}function QM(){let a=new WeakMap;function e(f){return a.has(f)}function t(f){let p=a.get(f);return p===void 0&&(p={},a.set(f,p)),p}function s(f){a.delete(f)}function l(f,p,m){a.get(f)[p]=m}function u(){a=new WeakMap}return{has:e,get:t,remove:s,update:l,dispose:u}}function eT(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function Hp(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function Wp(){let a=[],e=0,t=[],s=[],l=[];function u(){e=0,t.length=0,s.length=0,l.length=0}function f(S){let T=0;return S.isInstancedMesh&&(T+=2),S.isSkinnedMesh&&(T+=1),T}function p(S,T,C,L,A,w){let B=a[e];return B===void 0?(B={id:S.id,object:S,geometry:T,material:C,materialVariant:f(S),groupOrder:L,renderOrder:S.renderOrder,z:A,group:w},a[e]=B):(B.id=S.id,B.object=S,B.geometry=T,B.material=C,B.materialVariant=f(S),B.groupOrder=L,B.renderOrder=S.renderOrder,B.z=A,B.group=w),e++,B}function m(S,T,C,L,A,w,B){B.reversedDepth===!0&&(A=-A);let G=p(S,T,C,L,A,w);C.transmission>0?s.push(G):C.transparent===!0?l.push(G):t.push(G)}function x(S,T,C,L,A,w){let B=p(S,T,C,L,A,w);C.transmission>0?s.unshift(B):C.transparent===!0?l.unshift(B):t.unshift(B)}function v(S,T){t.length>1&&t.sort(S||eT),s.length>1&&s.sort(T||Hp),l.length>1&&l.sort(T||Hp)}function M(){for(let S=e,T=a.length;S<T;S++){let C=a[S];if(C.id===null)break;C.id=null,C.object=null,C.geometry=null,C.material=null,C.group=null}}return{opaque:t,transmissive:s,transparent:l,init:u,push:m,unshift:x,finish:M,sort:v}}function tT(){let a=new WeakMap;function e(s,l){let u=a.get(s),f;return u===void 0?(f=new Wp,a.set(s,[f])):l>=u.length?(f=new Wp,u.push(f)):f=u[l],f}function t(){a=new WeakMap}return{get:e,dispose:t}}function nT(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new xt};break;case"SpotLight":t={position:new j,direction:new j,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new j,halfWidth:new j,halfHeight:new j};break}return a[e.id]=t,t}}}function iT(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}var sT=0;function rT(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function aT(a){let e=new nT,t=iT(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},l=new j,u=new Ht,f=new Ht;function p(x){let v=0,M=0,S=0,T=0,C=0,L=0,A=0,w=0,B=0,G=0,N=0,W=0,k=0,E=0,O=0,Q=0;x.sort(rT);for(let K=0,ce=x.length;K<ce;K++){let J=x[K],ae=J.color,oe=J.intensity,xe=J.distance,ie=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===ys?ie=J.shadow.map.texture:ie=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)v+=ae.r*oe,M+=ae.g*oe,S+=ae.b*oe;else if(J.isSunLight){let Se=e.get(J);if(Se.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let re=J.shadow,_e=t.get(J);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),s.sunShadow[C]=_e,s.sunShadowMap[C]=ie;let Pe=re.getViewportCount();for(let Xe=0;Xe<Pe;Xe++)s.sunShadowMatrix[L+Xe]=re.getMatrix(Xe),s.sunShadowCascade[L+Xe]=re._cascadeData[Xe];L+=Pe,C++}s.sun[T]=Se,T++}else if(J.isDirectionalLight){let Se=e.get(J);if(Se.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let re=J.shadow,_e=t.get(J);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize=re.mapSize,s.directionalShadow[A]=_e,s.directionalShadowMap[A]=ie,s.directionalShadowMatrix[A]=J.shadow.matrix,W++}s.directional[A]=Se,A++}else if(J.isSpotLight){let Se=e.get(J);Se.position.setFromMatrixPosition(J.matrixWorld),Se.color.copy(ae).multiplyScalar(oe),Se.distance=xe,Se.coneCos=Math.cos(J.angle),Se.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),Se.decay=J.decay,s.spot[B]=Se;let re=J.shadow;if(J.map&&(s.spotLightMap[O]=J.map,O++,re.updateMatrices(J),J.castShadow&&Q++),s.spotLightMatrix[B]=re.matrix,J.castShadow){let _e=t.get(J);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize=re.mapSize,s.spotShadow[B]=_e,s.spotShadowMap[B]=ie,E++}B++}else if(J.isRectAreaLight){let Se=e.get(J);Se.color.copy(ae).multiplyScalar(oe),Se.halfWidth.set(J.width*.5,0,0),Se.halfHeight.set(0,J.height*.5,0),s.rectArea[G]=Se,G++}else if(J.isPointLight){let Se=e.get(J);if(Se.color.copy(J.color).multiplyScalar(J.intensity),Se.distance=J.distance,Se.decay=J.decay,J.castShadow){let re=J.shadow,_e=t.get(J);_e.shadowIntensity=re.intensity,_e.shadowBias=re.bias,_e.shadowNormalBias=re.normalBias,_e.shadowRadius=re.radius,_e.shadowMapSize=re.mapSize,_e.shadowCameraNear=re.camera.near,_e.shadowCameraFar=re.camera.far,s.pointShadow[w]=_e,s.pointShadowMap[w]=ie,s.pointShadowMatrix[w]=J.shadow.matrix,k++}s.point[w]=Se,w++}else if(J.isHemisphereLight){let Se=e.get(J);Se.skyColor.copy(J.color).multiplyScalar(oe),Se.groundColor.copy(J.groundColor).multiplyScalar(oe),s.hemi[N]=Se,N++}}G>0&&(a.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=He.LTC_FLOAT_1,s.rectAreaLTC2=He.LTC_FLOAT_2):(s.rectAreaLTC1=He.LTC_HALF_1,s.rectAreaLTC2=He.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=M,s.ambient[2]=S;let H=s.hash;(H.sunLength!==T||H.directionalLength!==A||H.pointLength!==w||H.spotLength!==B||H.rectAreaLength!==G||H.hemiLength!==N||H.numSunShadows!==C||H.numDirectionalShadows!==W||H.numPointShadows!==k||H.numSpotShadows!==E||H.numSpotMaps!==O)&&(s.sun.length=T,s.directional.length=A,s.spot.length=B,s.rectArea.length=G,s.point.length=w,s.hemi.length=N,s.sunShadow.length=C,s.sunShadowMap.length=C,s.sunShadowMatrix.length=L,s.sunShadowCascade.length=L,s.directionalShadow.length=W,s.directionalShadowMap.length=W,s.directionalShadowMatrix.length=W,s.pointShadow.length=k,s.pointShadowMap.length=k,s.pointShadowMatrix.length=k,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+O-Q,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=Q,H.sunLength=T,H.directionalLength=A,H.pointLength=w,H.spotLength=B,H.rectAreaLength=G,H.hemiLength=N,H.numSunShadows=C,H.numDirectionalShadows=W,H.numPointShadows=k,H.numSpotShadows=E,H.numSpotMaps=O,s.version=sT++)}function m(x,v){let M=0,S=0,T=0,C=0,L=0,A=0,w=v.matrixWorldInverse;for(let B=0,G=x.length;B<G;B++){let N=x[B];if(N.isSunLight){let W=s.sun[M];W.direction.setFromMatrixPosition(N.matrixWorld),W.direction.transformDirection(w),M++}else if(N.isDirectionalLight){let W=s.directional[S];W.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),W.direction.sub(l),W.direction.transformDirection(w),S++}else if(N.isSpotLight){let W=s.spot[C];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(w),W.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),W.direction.sub(l),W.direction.transformDirection(w),C++}else if(N.isRectAreaLight){let W=s.rectArea[L];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(w),f.identity(),u.copy(N.matrixWorld),u.premultiply(w),f.extractRotation(u),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),W.halfWidth.applyMatrix4(f),W.halfHeight.applyMatrix4(f),L++}else if(N.isPointLight){let W=s.point[T];W.position.setFromMatrixPosition(N.matrixWorld),W.position.applyMatrix4(w),T++}else if(N.isHemisphereLight){let W=s.hemi[A];W.direction.setFromMatrixPosition(N.matrixWorld),W.direction.transformDirection(w),A++}}}return{setup:p,setupView:m,state:s}}function Xp(a){let e=new aT(a),t=[],s=[],l=[];function u(M){v.camera=M,t.length=0,s.length=0,l.length=0}function f(M){M.isLightProbeGrid?l.push(M):t.push(M)}function p(M){s.push(M)}function m(){e.setup(t),l.sort((M,S)=>M.priority-S.priority||M.id-S.id)}function x(M){e.setupView(t,M)}let v={lightsArray:t,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:v,setupLights:m,setupLightsView:x,pushLight:f,pushShadow:p}}function oT(a){let e=new WeakMap;function t(l,u=0){let f=e.get(l),p;return f===void 0?(p=new Xp(a),e.set(l,[p])):u>=f.length?(p=new Xp(a),f.push(p)):p=f[u],p}function s(){e=new WeakMap}return{get:t,dispose:s}}var lT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uT=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],hT=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],qp=new Ht,Xa=new j,xh=new j;function fT(a,e,t){let s=new hs,l=new Re,u=new Re,f=new qt,p=new ml,m=new gl,x={},v=t.maxTextureSize,M={[gs]:dn,[dn]:gs,[Pi]:Pi},S=new Li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:lT,fragmentShader:cT}),T=S.clone();T.defines.HORIZONTAL_PASS=1;let C=new qi;C.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new tn(C,S),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let w=this.type;this.render=function(k,E,O){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||k.length===0)return;this.type===Fd&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ua);let Q=a.getRenderTarget(),H=a.getActiveCubeFace(),K=a.getActiveMipmapLevel(),ce=a.state;ce.setBlending(Fs),ce.buffers.depth.getReversed()===!0?ce.buffers.color.setClear(0,0,0,0):ce.buffers.color.setClear(1,1,1,1),ce.buffers.depth.setTest(!0),ce.setScissorTest(!1);let J=w!==this.type;J&&E.traverse(function(ae){ae.material&&(Array.isArray(ae.material)?ae.material.forEach(oe=>oe.needsUpdate=!0):ae.material.needsUpdate=!0)});for(let ae=0,oe=k.length;ae<oe;ae++){let xe=k[ae],ie=xe.shadow;if(ie===void 0){ut("WebGLShadowMap:",xe,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;l.copy(ie.mapSize);let Se=ie.getFrameExtents();l.multiply(Se),u.copy(ie.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/Se.x),l.x=u.x*Se.x,ie.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/Se.y),l.y=u.y*Se.y,ie.mapSize.y=u.y));let re=a.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=re,ie.map===null||J===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===Tr){if(xe.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new Hn(l.x,l.y,{format:ys,type:gi,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),ie.map.texture.name=xe.name+".shadowMap",ie.map.depthTexture=new Zi(l.x,l.y,qn),ie.map.depthTexture.name=xe.name+".shadowMapDepth",ie.map.depthTexture.format=wi,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Kt,ie.map.depthTexture.magFilter=Kt}else xe.isPointLight?(ie.map=new Ya(l.x),ie.map.depthTexture=new pa(l.x,mi)):(ie.map=new Hn(l.x,l.y),ie.map.depthTexture=new Zi(l.x,l.y,mi)),ie.map.depthTexture.name=xe.name+".shadowMap",ie.map.depthTexture.format=wi,this.type===Ua?(ie.map.depthTexture.compareFunction=re?ah:rh,ie.map.depthTexture.minFilter=Cn,ie.map.depthTexture.magFilter=Cn):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=Kt,ie.map.depthTexture.magFilter=Kt);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==l.x||ie.map.height!==l.y)&&ie.map.setSize(l.x,l.y);let _e=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();xe.isPointLight!==!0&&ie.updateMatrices(xe,O);let Pe=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:O.layers;for(let Xe=0;Xe<_e;Xe++){let dt=ie.getCamera(Xe);if(xe.isPointLight){let pe=ie.camera,Be=ie.matrix,We=xe.distance||pe.far;We!==pe.far&&(pe.far=We,pe.updateProjectionMatrix()),Xa.setFromMatrixPosition(xe.matrixWorld),pe.position.copy(Xa),xh.copy(pe.position),xh.add(uT[Xe]),pe.up.copy(hT[Xe]),pe.lookAt(xh),pe.updateMatrixWorld(),Be.makeTranslation(-Xa.x,-Xa.y,-Xa.z),qp.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(qp,pe.coordinateSystem,pe.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)a.setRenderTarget(ie.map,Xe),a.clear();else{Xe===0&&(a.setRenderTarget(ie.map),a.clear());let pe=ie.getViewport(Xe);f.set(u.x*pe.x,u.y*pe.y,u.x*pe.z,u.y*pe.w),ce.viewport(f)}s=ie.getFrustum(Xe),N(E,O,dt,xe,Pe,this.type)}ie.isPointLightShadow!==!0&&this.type===Tr&&B(ie,O),ie.needsUpdate=!1}w=this.type,A.needsUpdate=!1,a.setRenderTarget(Q,H,K)};function B(k,E){let O=e.update(L);S.defines.VSM_SAMPLES!==k.blurSamples&&(S.defines.VSM_SAMPLES=k.blurSamples,T.defines.VSM_SAMPLES=k.blurSamples,S.needsUpdate=!0,T.needsUpdate=!0),k.mapPass===null?k.mapPass=new Hn(l.x,l.y,{format:ys,type:gi}):(k.mapPass.width!==k.map.width||k.mapPass.height!==k.map.height)&&k.mapPass.setSize(k.map.width,k.map.height),S.uniforms.shadow_pass.value=k.map.depthTexture,S.uniforms.resolution.value.set(k.map.width,k.map.height),S.uniforms.radius.value=k.radius,a.setRenderTarget(k.mapPass),a.clear(),a.renderBufferDirect(E,null,O,S,L,null),T.uniforms.shadow_pass.value=k.mapPass.texture,T.uniforms.resolution.value.set(k.map.width,k.map.height),T.uniforms.radius.value=k.radius,a.setRenderTarget(k.map),a.clear(),a.renderBufferDirect(E,null,O,T,L,null)}function G(k,E,O,Q){let H=null,K=O.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(K!==void 0)H=K;else if(H=O.isPointLight===!0?m:p,a.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let ce=H.uuid,J=E.uuid,ae=x[ce];ae===void 0&&(ae={},x[ce]=ae);let oe=ae[J];oe===void 0&&(oe=H.clone(),ae[J]=oe,E.addEventListener("dispose",W)),H=oe}if(H.visible=E.visible,H.wireframe=E.wireframe,Q===Tr?H.side=E.shadowSide!==null?E.shadowSide:E.side:H.side=E.shadowSide!==null?E.shadowSide:M[E.side],H.alphaMap=E.alphaMap,H.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,H.map=E.map,H.clipShadows=E.clipShadows,H.clippingPlanes=E.clippingPlanes,H.clipIntersection=E.clipIntersection,H.displacementMap=E.displacementMap,H.displacementScale=E.displacementScale,H.displacementBias=E.displacementBias,H.wireframeLinewidth=E.wireframeLinewidth,H.linewidth=E.linewidth,O.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let ce=a.properties.get(H);ce.light=O}return H}function N(k,E,O,Q,H,K){if(k.visible===!1)return;if(k.layers.test(H)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&K===Tr)&&(!k.frustumCulled||k.intersectsFrustum(s))){k.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,k.matrixWorld);let ae=e.update(k),oe=k.material;if(Array.isArray(oe)){let xe=ae.groups;for(let ie=0,Se=xe.length;ie<Se;ie++){let re=xe[ie],_e=oe[re.materialIndex];if(_e&&_e.visible){let Pe=G(k,_e,Q,K);k.onBeforeShadow(a,k,E,O,ae,Pe,re),a.renderBufferDirect(O,null,ae,Pe,k,re),k.onAfterShadow(a,k,E,O,ae,Pe,re)}}}else if(oe.visible){let xe=G(k,oe,Q,K);k.onBeforeShadow(a,k,E,O,ae,xe,null),a.renderBufferDirect(O,null,ae,xe,k,null),k.onAfterShadow(a,k,E,O,ae,xe,null)}}let J=k.children;for(let ae=0,oe=J.length;ae<oe;ae++)N(J[ae],E,O,Q,H,K)}function W(k){k.target.removeEventListener("dispose",W);for(let O in x){let Q=x[O],H=k.target.uuid;H in Q&&(Q[H].dispose(),delete Q[H])}}}function dT(a,e){function t(){let V=!1,de=new qt,Me=null,Ae=new qt(0,0,0,0);return{setMask:function(Oe){Me!==Oe&&!V&&(a.colorMask(Oe,Oe,Oe,Oe),Me=Oe)},setLocked:function(Oe){V=Oe},setClear:function(Oe,Ge,Je,F,gt){gt===!0&&(Oe*=F,Ge*=F,Je*=F),de.set(Oe,Ge,Je,F),Ae.equals(de)===!1&&(a.clearColor(Oe,Ge,Je,F),Ae.copy(de))},reset:function(){V=!1,Me=null,Ae.set(-1,0,0,0)}}}function s(){let V=!1,de=!1,Me=null,Ae=null,Oe=null;return{setReversed:function(Ge){if(de!==Ge){let Je=e.get("EXT_clip_control");Ge?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),de=Ge;let F=Oe;Oe=null,this.setClear(F)}},getReversed:function(){return de},setTest:function(Ge){Ge?ke(a.DEPTH_TEST):ye(a.DEPTH_TEST)},setMask:function(Ge){Me!==Ge&&!V&&(a.depthMask(Ge),Me=Ge)},setFunc:function(Ge){if(de&&(Ge=xp[Ge]),Ae!==Ge){switch(Ge){case qo:a.depthFunc(a.NEVER);break;case Yo:a.depthFunc(a.ALWAYS);break;case Zo:a.depthFunc(a.LESS);break;case pr:a.depthFunc(a.LEQUAL);break;case $o:a.depthFunc(a.EQUAL);break;case Jo:a.depthFunc(a.GEQUAL);break;case Ko:a.depthFunc(a.GREATER);break;case jo:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}Ae=Ge}},setLocked:function(Ge){V=Ge},setClear:function(Ge){Oe!==Ge&&(Oe=Ge,de&&(Ge=1-Ge),a.clearDepth(Ge))},reset:function(){V=!1,Me=null,Ae=null,Oe=null,de=!1}}}function l(){let V=!1,de=null,Me=null,Ae=null,Oe=null,Ge=null,Je=null,F=null,gt=null;return{setTest:function(fe){V||(fe?ke(a.STENCIL_TEST):ye(a.STENCIL_TEST))},setMask:function(fe){de!==fe&&!V&&(a.stencilMask(fe),de=fe)},setFunc:function(fe,Ne,vt){(Me!==fe||Ae!==Ne||Oe!==vt)&&(a.stencilFunc(fe,Ne,vt),Me=fe,Ae=Ne,Oe=vt)},setOp:function(fe,Ne,vt){(Ge!==fe||Je!==Ne||F!==vt)&&(a.stencilOp(fe,Ne,vt),Ge=fe,Je=Ne,F=vt)},setLocked:function(fe){V=fe},setClear:function(fe){gt!==fe&&(a.clearStencil(fe),gt=fe)},reset:function(){V=!1,de=null,Me=null,Ae=null,Oe=null,Ge=null,Je=null,F=null,gt=null}}}let u=new t,f=new s,p=new l,m={},x=new WeakMap,v={},M={},S={},T=new WeakMap,C=[],L=null,A=!1,w=null,B=null,G=null,N=null,W=null,k=null,E=null,O=new xt(0,0,0),Q=0,H=!1,K=null,ce=null,J=null,ae=null,oe=null,xe=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,Se=0,re=a.getParameter(a.VERSION);re.indexOf("WebGL")!==-1?(Se=parseFloat(/^WebGL (\d)/.exec(re)[1]),ie=Se>=1):re.indexOf("OpenGL ES")!==-1&&(Se=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ie=Se>=2);let _e=null,Pe={},Xe=a.getParameter(a.SCISSOR_BOX),dt=a.getParameter(a.VIEWPORT),pe=new qt().fromArray(Xe),Be=new qt().fromArray(dt);function We(V,de,Me,Ae){let Oe=new Uint8Array(4),Ge=a.createTexture();a.bindTexture(V,Ge),a.texParameteri(V,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(V,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Je=0;Je<Me;Je++)V===a.TEXTURE_3D||V===a.TEXTURE_2D_ARRAY?a.texImage3D(de,0,a.RGBA,1,1,Ae,0,a.RGBA,a.UNSIGNED_BYTE,Oe):a.texImage2D(de+Je,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Oe);return Ge}let it={};it[a.TEXTURE_2D]=We(a.TEXTURE_2D,a.TEXTURE_2D,1),it[a.TEXTURE_CUBE_MAP]=We(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[a.TEXTURE_2D_ARRAY]=We(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),it[a.TEXTURE_3D]=We(a.TEXTURE_3D,a.TEXTURE_3D,1,1),u.setClear(0,0,0,1),f.setClear(1),p.setClear(0),ke(a.DEPTH_TEST),f.setFunc(pr),Le(!1),ht(Bu),ke(a.CULL_FACE),he(Fs);function ke(V){v[V]!==!0&&(a.enable(V),v[V]=!0)}function ye(V){v[V]!==!1&&(a.disable(V),v[V]=!1)}function Bt(V,de){return V===a.FRAMEBUFFER?S[a.DRAW_FRAMEBUFFER]===de&&S[a.READ_FRAMEBUFFER]===de?!1:(a.bindFramebuffer(a.FRAMEBUFFER,de),S[a.DRAW_FRAMEBUFFER]=de,S[a.READ_FRAMEBUFFER]=de,!0):S[V]===de?!1:(a.bindFramebuffer(V,de),S[V]=de,!0)}function rt(V){return V===a.FRAMEBUFFER&&(V=a.DRAW_FRAMEBUFFER),S[V]||null}function _t(V,de){let Me=C,Ae=!1;if(V){Me=T.get(de),Me===void 0&&(Me=[],T.set(de,Me));let Oe=V.textures;if(Me.length!==Oe.length||Me[0]!==a.COLOR_ATTACHMENT0){for(let Ge=0,Je=Oe.length;Ge<Je;Ge++)Me[Ge]=a.COLOR_ATTACHMENT0+Ge;Me.length=Oe.length,Ae=!0}}else Me[0]!==a.BACK&&(Me[0]=a.BACK,Ae=!0);Ae&&a.drawBuffers(Me)}function Rt(V){return L!==V?(a.useProgram(V),L=V,!0):!1}let ve={[ks]:a.FUNC_ADD,[Bd]:a.FUNC_SUBTRACT,[zd]:a.FUNC_REVERSE_SUBTRACT};ve[Gd]=a.MIN,ve[Vd]=a.MAX;let ne={[Hd]:a.ZERO,[Wd]:a.ONE,[Xd]:a.SRC_COLOR,[Hu]:a.SRC_ALPHA,[Kd]:a.SRC_ALPHA_SATURATE,[$d]:a.DST_COLOR,[Yd]:a.DST_ALPHA,[qd]:a.ONE_MINUS_SRC_COLOR,[Wu]:a.ONE_MINUS_SRC_ALPHA,[Jd]:a.ONE_MINUS_DST_COLOR,[Zd]:a.ONE_MINUS_DST_ALPHA,[jd]:a.CONSTANT_COLOR,[Qd]:a.ONE_MINUS_CONSTANT_COLOR,[ep]:a.CONSTANT_ALPHA,[tp]:a.ONE_MINUS_CONSTANT_ALPHA};function he(V,de,Me,Ae,Oe,Ge,Je,F,gt,fe){if(V===Fs){A===!0&&(ye(a.BLEND),A=!1);return}if(A===!1&&(ke(a.BLEND),A=!0),V!==kd){if(V!==w||fe!==H){if((B!==ks||W!==ks)&&(a.blendEquation(a.FUNC_ADD),B=ks,W=ks),fe)switch(V){case Er:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case zu:a.blendFunc(a.ONE,a.ONE);break;case Gu:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case Vu:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:ct("WebGLState: Invalid blending: ",V);break}else switch(V){case Er:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case zu:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case Gu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",V);break}G=null,N=null,k=null,E=null,O.set(0,0,0),Q=0,w=V,H=fe}return}Oe=Oe||de,Ge=Ge||Me,Je=Je||Ae,(de!==B||Oe!==W)&&(a.blendEquationSeparate(ve[de],ve[Oe]),B=de,W=Oe),(Me!==G||Ae!==N||Ge!==k||Je!==E)&&(a.blendFuncSeparate(ne[Me],ne[Ae],ne[Ge],ne[Je]),G=Me,N=Ae,k=Ge,E=Je),(F.equals(O)===!1||gt!==Q)&&(a.blendColor(F.r,F.g,F.b,gt),O.copy(F),Q=gt),w=V,H=!1}function ze(V,de){V.side===Pi?ye(a.CULL_FACE):ke(a.CULL_FACE);let Me=V.side===dn;de&&(Me=!Me),Le(Me),V.blending===Er&&V.transparent===!1?he(Fs):he(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),f.setFunc(V.depthFunc),f.setTest(V.depthTest),f.setMask(V.depthWrite),u.setMask(V.colorWrite);let Ae=V.stencilWrite;p.setTest(Ae),Ae&&(p.setMask(V.stencilWriteMask),p.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),p.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Tt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ke(a.SAMPLE_ALPHA_TO_COVERAGE):ye(a.SAMPLE_ALPHA_TO_COVERAGE)}function Le(V){K!==V&&(V?a.frontFace(a.CW):a.frontFace(a.CCW),K=V)}function ht(V){V!==Od?(ke(a.CULL_FACE),V!==ce&&(V===Bu?a.cullFace(a.BACK):V===Nd?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ye(a.CULL_FACE),ce=V}function et(V){V!==J&&(ie&&a.lineWidth(V),J=V)}function Tt(V,de,Me){V?(ke(a.POLYGON_OFFSET_FILL),(ae!==de||oe!==Me)&&(ae=de,oe=Me,f.getReversed()&&(de=-de,Me=-Me),a.polygonOffset(de,Me))):ye(a.POLYGON_OFFSET_FILL)}function Et(V){V?ke(a.SCISSOR_TEST):ye(a.SCISSOR_TEST)}function Lt(V){V===void 0&&(V=a.TEXTURE0+xe-1),_e!==V&&(a.activeTexture(V),_e=V)}function Z(V,de,Me){Me===void 0&&(_e===null?Me=a.TEXTURE0+xe-1:Me=_e);let Ae=Pe[Me];Ae===void 0&&(Ae={type:void 0,texture:void 0},Pe[Me]=Ae),(Ae.type!==V||Ae.texture!==de)&&(_e!==Me&&(a.activeTexture(Me),_e=Me),a.bindTexture(V,de||it[V]),Ae.type=V,Ae.texture=de)}function jt(){let V=Pe[_e];V!==void 0&&V.type!==void 0&&(a.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function yt(){try{a.compressedTexImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function ft(){try{a.compressedTexImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function Ee(){try{a.texSubImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function Xt(){try{a.texSubImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function nt(){try{a.compressedTexSubImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function ot(){try{a.compressedTexSubImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function U(){try{a.texStorage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function R(){try{a.texStorage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function ee(){try{a.texImage2D(...arguments)}catch(V){ct("WebGLState:",V)}}function be(){try{a.texImage3D(...arguments)}catch(V){ct("WebGLState:",V)}}function X(V){return M[V]!==void 0?M[V]:a.getParameter(V)}function we(V,de){M[V]!==de&&(a.pixelStorei(V,de),M[V]=de)}function Ie(V){pe.equals(V)===!1&&(a.scissor(V.x,V.y,V.z,V.w),pe.copy(V))}function me(V){Be.equals(V)===!1&&(a.viewport(V.x,V.y,V.z,V.w),Be.copy(V))}function ge(V,de){let Me=x.get(de);Me===void 0&&(Me=new WeakMap,x.set(de,Me));let Ae=Me.get(V);Ae===void 0&&(Ae=a.getUniformBlockIndex(de,V.name),a.uniformBlockBinding(de,Ae,Ae),Me.set(V,Ae))}function Ce(V,de,Me){let Oe=x.get(de).get(V);m[Oe]!==Me&&(a.bindBufferBase(a.UNIFORM_BUFFER,Oe,Me),m[Oe]=Me)}function $e(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),f.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),v={},M={},_e=null,Pe={},S={},m={},T=new WeakMap,C=[],L=null,A=!1,w=null,B=null,G=null,N=null,W=null,k=null,E=null,O=new xt(0,0,0),Q=0,H=!1,K=null,ce=null,J=null,ae=null,oe=null,pe.set(0,0,a.canvas.width,a.canvas.height),Be.set(0,0,a.canvas.width,a.canvas.height),u.reset(),f.reset(),p.reset()}return{buffers:{color:u,depth:f,stencil:p},enable:ke,disable:ye,bindFramebuffer:Bt,getBoundFramebuffer:rt,drawBuffers:_t,useProgram:Rt,setBlending:he,setMaterial:ze,setFlipSided:Le,setCullFace:ht,setLineWidth:et,setPolygonOffset:Tt,setScissorTest:Et,activeTexture:Lt,bindTexture:Z,unbindTexture:jt,compressedTexImage2D:yt,compressedTexImage3D:ft,texImage2D:ee,texImage3D:be,pixelStorei:we,getParameter:X,updateUBOMapping:ge,uniformBlockBinding:Ce,texStorage2D:U,texStorage3D:R,texSubImage2D:Ee,texSubImage3D:Xt,compressedTexSubImage2D:nt,compressedTexSubImage3D:ot,scissor:Ie,viewport:me,reset:$e}}function pT(a,e,t,s,l,u,f){let p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),x=new Re,v=new WeakMap,M=new Set,S,T=new WeakMap,C=new Set,L=new FinalizationRegistry(U=>C.delete(U)),A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(U,R){return A?new OffscreenCanvas(U,R):ia("canvas")}function B(U,R,ee){let be=1,X=ot(U);if((X.width>ee||X.height>ee)&&(be=ee/Math.max(X.width,X.height)),be<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let we=Math.floor(be*X.width),Ie=Math.floor(be*X.height);S===void 0&&(S=w(we,Ie));let me=R?w(we,Ie):S;return me.width=we,me.height=Ie,me.getContext("2d").drawImage(U,0,0,we,Ie),ut("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+we+"x"+Ie+")."),me}else return"data"in U&&ut("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),U;return U}function G(U){return U.type===qn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function N(U){a.generateMipmap(U)}function W(U){return U.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?a.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function k(U,R,ee,be,X,we=!1){if(U!==null){if(a[U]!==void 0)return a[U];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;be&&(Ie=e.get("EXT_texture_norm16"),Ie||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=R;if(R===a.RED&&(ee===a.FLOAT&&(me=a.R32F),ee===a.HALF_FLOAT&&(me=a.R16F),ee===a.UNSIGNED_BYTE&&(me=a.R8),ee===a.UNSIGNED_SHORT&&Ie&&(me=Ie.R16_EXT),ee===a.SHORT&&Ie&&(me=Ie.R16_SNORM_EXT)),R===a.RED_INTEGER&&(ee===a.UNSIGNED_BYTE&&(me=a.R8UI),ee===a.UNSIGNED_SHORT&&(me=a.R16UI),ee===a.UNSIGNED_INT&&(me=a.R32UI),ee===a.BYTE&&(me=a.R8I),ee===a.SHORT&&(me=a.R16I),ee===a.INT&&(me=a.R32I)),R===a.RG&&(ee===a.FLOAT&&(me=a.RG32F),ee===a.HALF_FLOAT&&(me=a.RG16F),ee===a.UNSIGNED_BYTE&&(me=a.RG8),ee===a.UNSIGNED_SHORT&&Ie&&(me=Ie.RG16_EXT),ee===a.SHORT&&Ie&&(me=Ie.RG16_SNORM_EXT)),R===a.RG_INTEGER&&(ee===a.UNSIGNED_BYTE&&(me=a.RG8UI),ee===a.UNSIGNED_SHORT&&(me=a.RG16UI),ee===a.UNSIGNED_INT&&(me=a.RG32UI),ee===a.BYTE&&(me=a.RG8I),ee===a.SHORT&&(me=a.RG16I),ee===a.INT&&(me=a.RG32I)),R===a.RGB_INTEGER&&(ee===a.UNSIGNED_BYTE&&(me=a.RGB8UI),ee===a.UNSIGNED_SHORT&&(me=a.RGB16UI),ee===a.UNSIGNED_INT&&(me=a.RGB32UI),ee===a.BYTE&&(me=a.RGB8I),ee===a.SHORT&&(me=a.RGB16I),ee===a.INT&&(me=a.RGB32I)),R===a.RGBA_INTEGER&&(ee===a.UNSIGNED_BYTE&&(me=a.RGBA8UI),ee===a.UNSIGNED_SHORT&&(me=a.RGBA16UI),ee===a.UNSIGNED_INT&&(me=a.RGBA32UI),ee===a.BYTE&&(me=a.RGBA8I),ee===a.SHORT&&(me=a.RGBA16I),ee===a.INT&&(me=a.RGBA32I)),R===a.RGB&&(ee===a.UNSIGNED_SHORT&&Ie&&(me=Ie.RGB16_EXT),ee===a.SHORT&&Ie&&(me=Ie.RGB16_SNORM_EXT),ee===a.UNSIGNED_INT_5_9_9_9_REV&&(me=a.RGB9_E5),ee===a.UNSIGNED_INT_10F_11F_11F_REV&&(me=a.R11F_G11F_B10F)),R===a.RGBA){let ge=we?na:It.getTransfer(X);ee===a.FLOAT&&(me=a.RGBA32F),ee===a.HALF_FLOAT&&(me=a.RGBA16F),ee===a.UNSIGNED_BYTE&&(me=ge===Nt?a.SRGB8_ALPHA8:a.RGBA8),ee===a.UNSIGNED_SHORT&&Ie&&(me=Ie.RGBA16_EXT),ee===a.SHORT&&Ie&&(me=Ie.RGBA16_SNORM_EXT),ee===a.UNSIGNED_SHORT_4_4_4_4&&(me=a.RGBA4),ee===a.UNSIGNED_SHORT_5_5_5_1&&(me=a.RGB5_A1)}return(me===a.R16F||me===a.R32F||me===a.RG16F||me===a.RG32F||me===a.RGBA16F||me===a.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function E(U,R){let ee;return U?R===null||R===mi||R===zs?ee=a.DEPTH24_STENCIL8:R===qn?ee=a.DEPTH32F_STENCIL8:R===Ar&&(ee=a.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===mi||R===zs?ee=a.DEPTH_COMPONENT24:R===qn?ee=a.DEPTH_COMPONENT32F:R===Ar&&(ee=a.DEPTH_COMPONENT16),ee}function O(U,R){return G(U)===!0||U.isFramebufferTexture&&U.minFilter!==Kt&&U.minFilter!==Cn?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function Q(U){let R=new WeakRef(U);s.get(U).__ref=R,C.add(R),L.register(U,R,R)}function H(U){let R=s.get(U).__ref;R!==void 0&&(C.delete(R),L.unregister(R))}function K(U){J(U.target)}function ce(U){ae(U.target)}function J(U){U.removeEventListener("dispose",K),H(U),xe(U),U.isVideoTexture&&v.delete(U),U.isHTMLTexture&&M.delete(U)}function ae(U){U.removeEventListener("dispose",ce),H(U),Se(U)}function oe(){for(let U of C){let R=U.deref();R!==void 0&&(R.isRenderTarget===!0?ae(R):J(R))}C.clear(),M.clear()}function xe(U){let R=s.get(U);if(R.__webglInit===void 0)return;let ee=U.source,be=T.get(ee);if(be){let X=be[R.__cacheKey];X.usedTimes--,X.usedTimes===0&&ie(U),Object.keys(be).length===0&&T.delete(ee)}s.remove(U)}function ie(U){let R=s.get(U);a.deleteTexture(R.__webglTexture);let ee=U.source,be=T.get(ee);delete be[R.__cacheKey],f.memory.textures--}function Se(U){let R=s.get(U);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ee=U.depthTexture;if(ee&&ee.renderTarget===U&&J(ee),U.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(R.__webglFramebuffer[X]))for(let we=0;we<R.__webglFramebuffer[X].length;we++)a.deleteFramebuffer(R.__webglFramebuffer[X][we]);else a.deleteFramebuffer(R.__webglFramebuffer[X]);R.__webglDepthbuffer&&a.deleteRenderbuffer(R.__webglDepthbuffer[X])}else{if(Array.isArray(R.__webglFramebuffer))for(let X=0;X<R.__webglFramebuffer.length;X++)a.deleteFramebuffer(R.__webglFramebuffer[X]);else a.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&a.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&a.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let X=0;X<R.__webglColorRenderbuffer.length;X++)R.__webglColorRenderbuffer[X]&&a.deleteRenderbuffer(R.__webglColorRenderbuffer[X]);R.__webglDepthRenderbuffer&&a.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let be=U.textures;for(let X=0,we=be.length;X<we;X++){let Ie=s.get(be[X]);Ie.__webglTexture&&(a.deleteTexture(Ie.__webglTexture),f.memory.textures--),s.remove(be[X])}s.remove(U)}let re=0;function _e(){re=0}function Pe(){return re}function Xe(U){re=U}function dt(){let U=re;return U>=l.maxTextures&&ut("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+l.maxTextures),re+=1,U}function pe(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.mipmapsAutoUpdate),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function Be(U,R){let ee=s.get(U);if(U.isVideoTexture&&Xt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ee.__version!==U.version){let be=U.image;if(be===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{he(ee,U,R);return}}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,ee.__webglTexture,a.TEXTURE0+R)}function We(U,R){let ee=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){he(ee,U,R);return}else U.isExternalTexture&&(ee.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,ee.__webglTexture,a.TEXTURE0+R)}function it(U,R){let ee=s.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){he(ee,U,R);return}t.bindTexture(a.TEXTURE_3D,ee.__webglTexture,a.TEXTURE0+R)}function ke(U,R){let ee=s.get(U);if(U.version>0&&ee.__version!==U.version){ze(ee,U,R);return}t.bindTexture(a.TEXTURE_CUBE_MAP,ee.__webglTexture,a.TEXTURE0+R)}let ye={[mr]:a.REPEAT,[Ei]:a.CLAMP_TO_EDGE,[Qo]:a.MIRRORED_REPEAT},Bt={[Kt]:a.NEAREST,[Il]:a.NEAREST_MIPMAP_NEAREST,[ju]:a.NEAREST_MIPMAP_LINEAR,[Cn]:a.LINEAR,[sp]:a.LINEAR_MIPMAP_NEAREST,[Bs]:a.LINEAR_MIPMAP_LINEAR},rt={[lp]:a.NEVER,[oh]:a.ALWAYS,[cp]:a.LESS,[rh]:a.LEQUAL,[up]:a.EQUAL,[ah]:a.GEQUAL,[hp]:a.GREATER,[fp]:a.NOTEQUAL};function _t(U,R){let ee=R.magFilter,be=R.minFilter;if(R.type===qn&&R.format!==wi&&R.format!==Di&&e.has("OES_texture_float_linear")===!1&&((ee!==Kt||be!==Kt&&be!==Il)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Kt,be=be!==Kt&&be!==Cn&&R.mipmaps.length>0?Il:Kt),a.texParameteri(U,a.TEXTURE_WRAP_S,ye[R.wrapS]),a.texParameteri(U,a.TEXTURE_WRAP_T,ye[R.wrapT]),(U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY)&&a.texParameteri(U,a.TEXTURE_WRAP_R,ye[R.wrapR]),a.texParameteri(U,a.TEXTURE_MAG_FILTER,Bt[ee]),a.texParameteri(U,a.TEXTURE_MIN_FILTER,Bt[be]),R.compareFunction&&(a.texParameteri(U,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(U,a.TEXTURE_COMPARE_FUNC,rt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Kt||R.minFilter!==ju&&R.minFilter!==Bs||R.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");a.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Rt(U,R){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",K),Q(R));let be=R.source,X=T.get(be);X===void 0&&(X={},T.set(be,X));let we=pe(R);if(we!==U.__cacheKey){X[we]===void 0&&(X[we]={texture:a.createTexture(),usedTimes:0},f.memory.textures++,ee=!0),X[we].usedTimes++;let Ie=X[U.__cacheKey];Ie!==void 0&&(X[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&ie(R)),U.__cacheKey=we,U.__webglTexture=X[we].texture}return ee}function ve(U,R,ee){return Math.floor(Math.floor(U/ee)/R)}function ne(U,R,ee,be){let we=U.updateRanges;if(we.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,R.width,R.height,ee,be,R.data);else{we.sort(($e,V)=>$e.start-V.start);let Ie=0;for(let $e=1;$e<we.length;$e++){let V=we[Ie],de=we[$e],Me=V.start+V.count,Ae=ve(de.start,R.width,4),Oe=ve(V.start,R.width,4);de.start<=Me+1&&Ae===Oe&&ve(de.start+de.count-1,R.width,4)===Ae?V.count=Math.max(V.count,de.start+de.count-V.start):(++Ie,we[Ie]=de)}we.length=Ie+1;let me=t.getParameter(a.UNPACK_ROW_LENGTH),ge=t.getParameter(a.UNPACK_SKIP_PIXELS),Ce=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,R.width);for(let $e=0,V=we.length;$e<V;$e++){let de=we[$e],Me=Math.floor(de.start/4),Ae=Math.ceil(de.count/4),Oe=Me%R.width,Ge=Math.floor(Me/R.width),Je=Ae,F=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(a.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(a.TEXTURE_2D,0,Oe,Ge,Je,F,ee,be,R.data)}U.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,me),t.pixelStorei(a.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(a.UNPACK_SKIP_ROWS,Ce)}}function he(U,R,ee){let be=a.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(be=a.TEXTURE_2D_ARRAY),R.isData3DTexture&&(be=a.TEXTURE_3D);let X=Rt(U,R),we=R.source;t.bindTexture(be,U.__webglTexture,a.TEXTURE0+ee);let Ie=s.get(we);if(we.version!==Ie.__version||X===!0){if(t.activeTexture(a.TEXTURE0+ee),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let F=It.getPrimaries(It.workingColorSpace),gt=R.colorSpace===ji?null:It.getPrimaries(R.colorSpace),fe=R.colorSpace===ji||F===gt?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(a.UNPACK_ALIGNMENT,R.unpackAlignment);let ge=B(R.image,!1,l.maxTextureSize);ge=nt(R,ge);let Ce=u.convert(R.format,R.colorSpace),$e=u.convert(R.type),V=k(R.internalFormat,Ce,$e,R.normalized,R.colorSpace,R.isVideoTexture);_t(be,R);let de,Me=R.mipmaps,Ae=R.isVideoTexture!==!0,Oe=Ie.__version===void 0||X===!0,Ge=we.dataReady,Je=O(R,ge);if(R.isDepthTexture)V=E(R.format===Di,R.type),Oe&&(Ae?t.texStorage2D(a.TEXTURE_2D,1,V,ge.width,ge.height):t.texImage2D(a.TEXTURE_2D,0,V,ge.width,ge.height,0,Ce,$e,null));else if(R.isDataTexture)if(Me.length>0){Ae&&Oe&&t.texStorage2D(a.TEXTURE_2D,Je,V,Me[0].width,Me[0].height);for(let F=0,gt=Me.length;F<gt;F++)de=Me[F],Ae?Ge&&t.texSubImage2D(a.TEXTURE_2D,F,0,0,de.width,de.height,Ce,$e,de.data):t.texImage2D(a.TEXTURE_2D,F,V,de.width,de.height,0,Ce,$e,de.data);R.generateMipmaps=!1}else Ae?(Oe&&t.texStorage2D(a.TEXTURE_2D,Je,V,ge.width,ge.height),Ge&&ne(R,ge,Ce,$e)):t.texImage2D(a.TEXTURE_2D,0,V,ge.width,ge.height,0,Ce,$e,ge.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ae&&Oe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Je,V,Me[0].width,Me[0].height,ge.depth);for(let F=0,gt=Me.length;F<gt;F++)if(de=Me[F],R.format!==xi)if(Ce!==null)if(Ae){if(Ge)if(R.layerUpdates.size>0){let fe=mh(de.width,de.height,R.format,R.type);for(let Ne of R.layerUpdates){let vt=de.data.subarray(Ne*fe/de.data.BYTES_PER_ELEMENT,(Ne+1)*fe/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,F,0,0,Ne,de.width,de.height,1,Ce,vt)}}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,F,0,0,0,de.width,de.height,ge.depth,Ce,de.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,F,V,de.width,de.height,ge.depth,0,de.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ge&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,F,0,0,0,de.width,de.height,ge.depth,Ce,$e,de.data):t.texImage3D(a.TEXTURE_2D_ARRAY,F,V,de.width,de.height,ge.depth,0,Ce,$e,de.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ae&&Oe&&t.texStorage2D(a.TEXTURE_2D,Je,V,Me[0].width,Me[0].height);for(let F=0,gt=Me.length;F<gt;F++)de=Me[F],R.format!==xi?Ce!==null?Ae?Ge&&t.compressedTexSubImage2D(a.TEXTURE_2D,F,0,0,de.width,de.height,Ce,de.data):t.compressedTexImage2D(a.TEXTURE_2D,F,V,de.width,de.height,0,de.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ge&&t.texSubImage2D(a.TEXTURE_2D,F,0,0,de.width,de.height,Ce,$e,de.data):t.texImage2D(a.TEXTURE_2D,F,V,de.width,de.height,0,Ce,$e,de.data)}else if(R.isDataArrayTexture)if(Ae){if(Oe&&t.texStorage3D(a.TEXTURE_2D_ARRAY,Je,V,ge.width,ge.height,ge.depth),Ge)if(R.layerUpdates.size>0){let F=mh(ge.width,ge.height,R.format,R.type);for(let gt of R.layerUpdates){let fe=ge.data.subarray(gt*F/ge.data.BYTES_PER_ELEMENT,(gt+1)*F/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,gt,ge.width,ge.height,1,Ce,$e,fe)}R.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Ce,$e,ge.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,V,ge.width,ge.height,ge.depth,0,Ce,$e,ge.data);else if(R.isData3DTexture)Ae?(Oe&&t.texStorage3D(a.TEXTURE_3D,Je,V,ge.width,ge.height,ge.depth),Ge&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Ce,$e,ge.data)):t.texImage3D(a.TEXTURE_3D,0,V,ge.width,ge.height,ge.depth,0,Ce,$e,ge.data);else if(R.isFramebufferTexture){if(Oe)if(Ae)t.texStorage2D(a.TEXTURE_2D,Je,V,ge.width,ge.height);else{let F=ge.width,gt=ge.height;for(let fe=0;fe<Je;fe++)t.texImage2D(a.TEXTURE_2D,fe,V,F,gt,0,Ce,$e,null),F>>=1,gt>>=1}}else if(R.isHTMLTexture){if(typeof a.texElementSubImage2D=="function"){let F=a.canvas;if(F.getAttribute("content")!=="drawable"&&F.setAttribute("content","drawable"),ge.hasAttribute("drawable")||ge.setAttribute("drawable",""),ge.parentNode!==F){F.appendChild(ge),M.add(R),F.onpaint=vt=>{let Qt=vt.changedElements;for(let Ln of M)Qt.includes(Ln.image)&&(Ln.needsUpdate=!0)},F.requestPaint();return}let gt;try{gt=F.getElementImageDefaultSize(ge)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;F.requestPaint();return}let fe=Math.ceil(gt.width),Ne=Math.ceil(gt.height);if(fe===0||Ne===0)return;(Oe||U.__width!==fe||U.__height!==Ne)&&(t.texImage2D(a.TEXTURE_2D,0,a.RGBA8,fe,Ne,0,a.RGBA,a.UNSIGNED_BYTE,null),U.__width=fe,U.__height=Ne),a.texElementSubImage2D(a.TEXTURE_2D,0,0,0,ge,{width:fe,height:Ne}),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ae&&Oe){let F=ot(Me[0]);t.texStorage2D(a.TEXTURE_2D,Je,V,F.width,F.height)}for(let F=0,gt=Me.length;F<gt;F++)de=Me[F],Ae?Ge&&t.texSubImage2D(a.TEXTURE_2D,F,0,0,Ce,$e,de):t.texImage2D(a.TEXTURE_2D,F,V,Ce,$e,de);R.generateMipmaps=!1}else if(Ae){if(Oe){let F=ot(ge);t.texStorage2D(a.TEXTURE_2D,Je,V,F.width,F.height)}Ge&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Ce,$e,ge)}else t.texImage2D(a.TEXTURE_2D,0,V,Ce,$e,ge);G(R)&&R.mipmapsAutoUpdate===!0&&N(be),Ie.__version=we.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function ze(U,R,ee){if(R.image.length!==6)return;let be=Rt(U,R),X=R.source;t.bindTexture(a.TEXTURE_CUBE_MAP,U.__webglTexture,a.TEXTURE0+ee);let we=s.get(X);if(X.version!==we.__version||be===!0){t.activeTexture(a.TEXTURE0+ee);let Ie=It.getPrimaries(It.workingColorSpace),me=R.colorSpace===ji?null:It.getPrimaries(R.colorSpace),ge=R.colorSpace===ji||Ie===me?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,$e=R.image[0]&&R.image[0].isDataTexture,V=[];for(let Ne=0;Ne<6;Ne++)!Ce&&!$e?V[Ne]=B(R.image[Ne],!0,l.maxCubemapSize):V[Ne]=$e?R.image[Ne].image:R.image[Ne],V[Ne]=nt(R,V[Ne]);let de=V[0],Me=u.convert(R.format,R.colorSpace),Ae=u.convert(R.type),Oe=k(R.internalFormat,Me,Ae,R.normalized,R.colorSpace),Ge=R.isVideoTexture!==!0,Je=we.__version===void 0||be===!0,F=X.dataReady,gt=O(R,de);_t(a.TEXTURE_CUBE_MAP,R);let fe;if(R.isDepthTexture){if(Oe=E(R.format===Di,R.type),Je)if(Ge)t.texStorage2D(a.TEXTURE_CUBE_MAP,1,Oe,de.width,de.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Oe,de.width,de.height,0,Me,Ae,null)}else if(Ce){Ge&&Je&&t.texStorage2D(a.TEXTURE_CUBE_MAP,gt,Oe,de.width,de.height);for(let Ne=0;Ne<6;Ne++){fe=V[Ne].mipmaps;for(let vt=0;vt<fe.length;vt++){let Qt=fe[vt];R.format!==xi?Me!==null?Ge?F&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt,0,0,Qt.width,Qt.height,Me,Qt.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt,Oe,Qt.width,Qt.height,0,Qt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt,0,0,Qt.width,Qt.height,Me,Ae,Qt.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt,Oe,Qt.width,Qt.height,0,Me,Ae,Qt.data)}}}else{if(fe=R.mipmaps,Ge&&Je){fe.length>0&&gt++;let Ne=ot(V[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,gt,Oe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if($e){Ge?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,V[Ne].width,V[Ne].height,Me,Ae,V[Ne].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Oe,V[Ne].width,V[Ne].height,0,Me,Ae,V[Ne].data);for(let vt=0;vt<fe.length;vt++){let Ln=fe[vt].image[Ne].image;Ge?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt+1,0,0,Ln.width,Ln.height,Me,Ae,Ln.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt+1,Oe,Ln.width,Ln.height,0,Me,Ae,Ln.data)}}else{Ge?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Me,Ae,V[Ne]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Oe,Me,Ae,V[Ne]);for(let vt=0;vt<fe.length;vt++){let Qt=fe[vt];Ge?F&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt+1,0,0,Me,Ae,Qt.image[Ne]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,vt+1,Oe,Me,Ae,Qt.image[Ne])}}}G(R)&&R.mipmapsAutoUpdate===!0&&N(a.TEXTURE_CUBE_MAP),we.__version=X.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Le(U,R,ee,be,X,we){let Ie=u.convert(ee.format,ee.colorSpace),me=u.convert(ee.type),ge=k(ee.internalFormat,Ie,me,ee.normalized,ee.colorSpace),Ce=s.get(R),$e=s.get(ee);if($e.__renderTarget=R,!Ce.__hasExternalTextures){let V=Math.max(1,R.width>>we),de=Math.max(1,R.height>>we);X===a.TEXTURE_3D||X===a.TEXTURE_2D_ARRAY?t.texImage3D(X,we,ge,V,de,R.depth,0,Ie,me,null):t.texImage2D(X,we,ge,V,de,0,Ie,me,null)}t.bindFramebuffer(a.FRAMEBUFFER,U),Ee(R)?p.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,be,X,$e.__webglTexture,0,ft(R)):(X===a.TEXTURE_2D||X>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,be,X,$e.__webglTexture,we),t.bindFramebuffer(a.FRAMEBUFFER,null)}function ht(U,R,ee){if(a.bindRenderbuffer(a.RENDERBUFFER,U),R.depthBuffer){let be=R.depthTexture,X=be&&be.isDepthTexture?be.type:null,we=E(R.stencilBuffer,X),Ie=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;Ee(R)?p.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ft(R),we,R.width,R.height):ee?a.renderbufferStorageMultisample(a.RENDERBUFFER,ft(R),we,R.width,R.height):a.renderbufferStorage(a.RENDERBUFFER,we,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Ie,a.RENDERBUFFER,U)}else{let be=R.textures;for(let X=0;X<be.length;X++){let we=be[X],Ie=u.convert(we.format,we.colorSpace),me=u.convert(we.type),ge=k(we.internalFormat,Ie,me,we.normalized,we.colorSpace);Ee(R)?p.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ft(R),ge,R.width,R.height):ee?a.renderbufferStorageMultisample(a.RENDERBUFFER,ft(R),ge,R.width,R.height):a.renderbufferStorage(a.RENDERBUFFER,ge,R.width,R.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function et(U,R,ee){let be=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=s.get(R.depthTexture);X.__renderTarget=R;let we=be?R.depthTexture.image[0]:R.depthTexture.image;(!X.__webglTexture||we.width!==R.width||we.height!==R.height)&&(we.width=R.width,we.height=R.height,R.depthTexture.needsUpdate=!0),be?ke(R.depthTexture,0):Be(R.depthTexture,0);let Ie=X.__webglTexture,me=ft(R),ge=be?a.TEXTURE_CUBE_MAP_POSITIVE_X+ee:a.TEXTURE_2D,Ce=R.depthTexture.format===Di?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(R.depthTexture.format===wi)Ee(R)?p.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Ce,ge,Ie,0,me):a.framebufferTexture2D(a.FRAMEBUFFER,Ce,ge,Ie,0);else if(R.depthTexture.format===Di)Ee(R)?p.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,Ce,ge,Ie,0,me):a.framebufferTexture2D(a.FRAMEBUFFER,Ce,ge,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(U){let R=s.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let be=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),be){let X=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,be.removeEventListener("dispose",X)};be.addEventListener("dispose",X),R.__depthDisposeCallback=X}R.__boundDepthTexture=be}if(U.depthTexture&&!R.__autoAllocateDepthBuffer)if(ee)for(let be=0;be<6;be++)et(R.__webglFramebuffer[be],U,be);else U.texture.mipmaps.length>0?et(R.__webglFramebuffer[0],U,0):et(R.__webglFramebuffer,U,0);else if(ee){R.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(a.FRAMEBUFFER,R.__webglFramebuffer[be]),R.__webglDepthbuffer[be]===void 0)R.__webglDepthbuffer[be]=a.createRenderbuffer(),ht(R.__webglDepthbuffer[be],U,!1);else{let X=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer[be];a.bindRenderbuffer(a.RENDERBUFFER,we),a.framebufferRenderbuffer(a.FRAMEBUFFER,X,a.RENDERBUFFER,we)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(a.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=a.createRenderbuffer(),ht(R.__webglDepthbuffer,U,!1);else{let X=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,we),a.framebufferRenderbuffer(a.FRAMEBUFFER,X,a.RENDERBUFFER,we)}t.bindFramebuffer(a.FRAMEBUFFER,null)}function Et(U,R,ee){let be=s.get(U);R!==void 0&&Le(be.__webglFramebuffer,U,U.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),ee!==void 0&&Tt(U)}function Lt(U){let R=U.texture,ee=s.get(U),be=s.get(R);U.addEventListener("dispose",ce),Q(U);let X=U.textures,we=U.isWebGLCubeRenderTarget===!0,Ie=X.length>1;if(Ie||(be.__webglTexture===void 0&&(be.__webglTexture=a.createTexture()),be.__version=R.version,f.memory.textures++),we){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(R.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let ge=0;ge<R.mipmaps.length;ge++)ee.__webglFramebuffer[me][ge]=a.createFramebuffer()}else ee.__webglFramebuffer[me]=a.createFramebuffer()}else{if(R.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<R.mipmaps.length;me++)ee.__webglFramebuffer[me]=a.createFramebuffer()}else ee.__webglFramebuffer=a.createFramebuffer();if(Ie)for(let me=0,ge=X.length;me<ge;me++){let Ce=s.get(X[me]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=a.createTexture(),f.memory.textures++)}if(U.samples>0&&Ee(U)===!1){ee.__webglMultisampledFramebuffer=a.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<X.length;me++){let ge=X[me];ee.__webglColorRenderbuffer[me]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);let Ce=u.convert(ge.format,ge.colorSpace),$e=u.convert(ge.type),V=k(ge.internalFormat,Ce,$e,ge.normalized,ge.colorSpace,U.isXRRenderTarget===!0),de=ft(U);a.renderbufferStorageMultisample(a.RENDERBUFFER,de,V,U.width,U.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+me,a.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}a.bindRenderbuffer(a.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=a.createRenderbuffer(),ht(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(we){t.bindTexture(a.TEXTURE_CUBE_MAP,be.__webglTexture),_t(a.TEXTURE_CUBE_MAP,R);for(let me=0;me<6;me++)if(R.mipmaps.length>0)for(let ge=0;ge<R.mipmaps.length;ge++)Le(ee.__webglFramebuffer[me][ge],U,R,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+me,ge);else Le(ee.__webglFramebuffer[me],U,R,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);G(R)?N(a.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&a.texParameteri(a.TEXTURE_CUBE_MAP,a.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let me=0,ge=X.length;me<ge;me++){let Ce=X[me],$e=s.get(Ce),V=a.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(V,$e.__webglTexture),_t(V,Ce),Le(ee.__webglFramebuffer,U,Ce,a.COLOR_ATTACHMENT0+me,V,0),G(Ce)&&N(V)}t.unbindTexture()}else{let me=a.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(me=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(me,be.__webglTexture),_t(me,R),R.mipmaps.length>0)for(let ge=0;ge<R.mipmaps.length;ge++)Le(ee.__webglFramebuffer[ge],U,R,a.COLOR_ATTACHMENT0,me,ge);else Le(ee.__webglFramebuffer,U,R,a.COLOR_ATTACHMENT0,me,0);G(R)?N(me):R.mipmaps.length>0&&a.texParameteri(me,a.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Tt(U)}function Z(U){let R=U.textures;for(let ee=0,be=R.length;ee<be;ee++){let X=R[ee];if(G(X)&&X.mipmapsAutoUpdate===!0){let we=W(U),Ie=s.get(X).__webglTexture;t.bindTexture(we,Ie),N(we),t.unbindTexture()}}}let jt=[];function yt(U){if(U.samples>0){if(Ee(U)===!1){let R=U.textures,ee=U.width,be=U.height,X=a.COLOR_BUFFER_BIT,we=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Ie=s.get(U),me=R.length>1;if(me)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(a.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ce,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Ie.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ce,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(X|=a.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(X|=a.STENCIL_BUFFER_BIT)),me){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let $e=s.get(R[Ce]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,$e,0)}a.blitFramebuffer(0,0,ee,be,0,0,ee,be,X,a.NEAREST),m===!0&&(jt.length=0,jt.push(a.COLOR_ATTACHMENT0+Ce),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&jt.push(we),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),me)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(a.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ce,a.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let $e=s.get(R[Ce]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Ie.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Ce,a.TEXTURE_2D,$e,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&m){let R=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[R])}}}function ft(U){return Math.min(l.maxSamples,U.samples)}function Ee(U){let R=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Xt(U){let R=f.render.frame;v.get(U)!==R&&(v.set(U,R),U.update())}function nt(U,R){let ee=U.colorSpace,be=U.format,X=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==ta&&ee!==ji&&(It.getTransfer(ee)===Nt?(be!==xi||X!==Un)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",ee)),R}function ot(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(x.width=U.naturalWidth||U.width,x.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(x.width=U.displayWidth,x.height=U.displayHeight):(x.width=U.width,x.height=U.height),x}this.allocateTextureUnit=dt,this.resetTextureUnits=_e,this.getTextureUnits=Pe,this.setTextureUnits=Xe,this.setTexture2D=Be,this.setTexture2DArray=We,this.setTexture3D=it,this.setTextureCube=ke,this.rebindTextures=Et,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=Ee,this.dispose=oe}function mT(a,e){function t(s,l=ji){let u,f=It.getTransfer(l);if(s===Un)return a.UNSIGNED_BYTE;if(s===Pl)return a.UNSIGNED_SHORT_4_4_4_4;if(s===Dl)return a.UNSIGNED_SHORT_5_5_5_1;if(s===th)return a.UNSIGNED_INT_5_9_9_9_REV;if(s===nh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(s===Qu)return a.BYTE;if(s===eh)return a.SHORT;if(s===Ar)return a.UNSIGNED_SHORT;if(s===Ll)return a.INT;if(s===mi)return a.UNSIGNED_INT;if(s===qn)return a.FLOAT;if(s===gi)return a.HALF_FLOAT;if(s===ih)return a.ALPHA;if(s===sh)return a.RGB;if(s===xi)return a.RGBA;if(s===wi)return a.DEPTH_COMPONENT;if(s===Di)return a.DEPTH_STENCIL;if(s===Ul)return a.RED;if(s===Ol)return a.RED_INTEGER;if(s===ys)return a.RG;if(s===Nl)return a.RG_INTEGER;if(s===Fl)return a.RGBA_INTEGER;if(s===ka||s===Ba||s===za||s===Ga)if(f===Nt)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===ka)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ba)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===za)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Ga)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===ka)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ba)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===za)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Ga)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kl||s===Bl||s===zl||s===Gl)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===kl)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Bl)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===zl)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Gl)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Vl||s===Hl||s===Wl||s===Xl||s===ql||s===Va||s===Yl)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Vl||s===Hl)return f===Nt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Wl)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===Xl)return u.COMPRESSED_R11_EAC;if(s===ql)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Va)return u.COMPRESSED_RG11_EAC;if(s===Yl)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Zl||s===$l||s===Jl||s===Kl||s===jl||s===Ql||s===ec||s===tc||s===nc||s===ic||s===sc||s===rc||s===ac||s===oc)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Zl)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===$l)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jl)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Kl)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===jl)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ql)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===ec)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===tc)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===nc)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ic)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sc)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===rc)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ac)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===oc)return f===Nt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===lc||s===cc||s===uc)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===lc)return f===Nt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===cc)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===uc)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===hc||s===fc||s===Ha||s===dc)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===hc)return u.COMPRESSED_RED_RGTC1_EXT;if(s===fc)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ha)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===dc)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===zs?a.UNSIGNED_INT_24_8:a[s]!==void 0?a[s]:null}return{convert:t}}var gT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let s=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,s=new Li({vertexShader:gT,fragmentShader:xT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new Ta(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Ci{constructor(e,t){super();let s=this,l=null,u=1,f=null,p="local-floor",m=1,x=null,v=null,M=null,S=null,T=null,C=null,L=typeof XRWebGLBinding<"u",A=new Eh,w={},B=t.getContextAttributes(),G=null,N=null,W=[],k=[],E=new Re,O=null,Q=null,H=new vn;H.viewport=new qt;let K=new vn;K.viewport=new qt;let ce=[H,K],J=new wl,ae=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Be=W[pe];return Be===void 0&&(Be=new vr,W[pe]=Be),Be.getTargetRaySpace()},this.getControllerGrip=function(pe){let Be=W[pe];return Be===void 0&&(Be=new vr,W[pe]=Be),Be.getGripSpace()},this.getHand=function(pe){let Be=W[pe];return Be===void 0&&(Be=new vr,W[pe]=Be),Be.getHandSpace()};function xe(pe){let Be=k.indexOf(pe.inputSource);if(Be===-1)return;let We=W[Be];We!==void 0&&(We.update(pe.inputSource,pe.frame,x||f),We.dispatchEvent({type:pe.type,data:pe.inputSource}))}function ie(){l.removeEventListener("select",xe),l.removeEventListener("selectstart",xe),l.removeEventListener("selectend",xe),l.removeEventListener("squeeze",xe),l.removeEventListener("squeezestart",xe),l.removeEventListener("squeezeend",xe),l.removeEventListener("end",ie),l.removeEventListener("inputsourceschange",Se);for(let pe=0;pe<W.length;pe++){let Be=k[pe];Be!==null&&(k[pe]=null,W[pe].disconnect(Be))}ae=null,oe=null,A.reset();for(let pe in w)delete w[pe];if(e.setRenderTarget(G),T=null,S=null,M=null,l=null,N=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(O),e.setSize(E.width,E.height,!1),Q!==null){let pe=Q.camera;pe.fov=Q.fov,pe.zoom=Q.zoom,pe.updateProjectionMatrix(),Q=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){u=pe,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){p=pe,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return x||f},this.setReferenceSpace=function(pe){x=pe},this.getBaseLayer=function(){return S!==null?S:T},this.getBinding=function(){return M===null&&L&&(M=new XRWebGLBinding(l,t)),M},this.getFrame=function(){return C},this.getSession=function(){return l},this.setSession=async function(pe){if(l=pe,l!==null){if(G=e.getRenderTarget(),l.addEventListener("select",xe),l.addEventListener("selectstart",xe),l.addEventListener("selectend",xe),l.addEventListener("squeeze",xe),l.addEventListener("squeezestart",xe),l.addEventListener("squeezeend",xe),l.addEventListener("end",ie),l.addEventListener("inputsourceschange",Se),B.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(E),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let We=null,it=null,ke=null;B.depth&&(ke=B.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,We=B.stencil?Di:wi,it=B.stencil?zs:mi);let ye={colorFormat:t.RGBA8,depthFormat:ke,scaleFactor:u};M=this.getBinding(),S=M.createProjectionLayer(ye),l.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),N=new Hn(S.textureWidth,S.textureHeight,{format:xi,type:Un,depthTexture:new Zi(S.textureWidth,S.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,We),stencilBuffer:B.stencil,colorSpace:e.outputColorSpace,samples:B.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}else{let We={antialias:B.antialias,alpha:!0,depth:B.depth,stencil:B.stencil,framebufferScaleFactor:u};T=new XRWebGLLayer(l,t,We),l.updateRenderState({baseLayer:T}),e.setPixelRatio(1),e.setSize(T.framebufferWidth,T.framebufferHeight,!1),N=new Hn(T.framebufferWidth,T.framebufferHeight,{format:xi,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:B.stencil,resolveDepthBuffer:T.ignoreDepthValues===!1,resolveStencilBuffer:T.ignoreDepthValues===!1,storeMultisampledDepthBuffer:T.ignoreDepthValues===!1,storeMultisampledStencilBuffer:T.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(m),x=null,f=await l.requestReferenceSpace(p),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Se(pe){for(let Be=0;Be<pe.removed.length;Be++){let We=pe.removed[Be],it=k.indexOf(We);it>=0&&(k[it]=null,W[it].disconnect(We))}for(let Be=0;Be<pe.added.length;Be++){let We=pe.added[Be],it=k.indexOf(We);if(it===-1){for(let ye=0;ye<W.length;ye++)if(ye>=k.length){k.push(We),it=ye;break}else if(k[ye]===null){k[ye]=We,it=ye;break}if(it===-1)break}let ke=W[it];ke&&ke.connect(We)}}function re(pe,Be){Be===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Be.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(l===null)return;let Be=pe.near,We=pe.far;A.texture!==null&&(A.depthNear>0&&(Be=A.depthNear),A.depthFar>0&&(We=A.depthFar)),J.near=K.near=H.near=Be,J.far=K.far=H.far=We,(ae!==J.near||oe!==J.far)&&(l.updateRenderState({depthNear:J.near,depthFar:J.far}),ae=J.near,oe=J.far),J.layers.mask=pe.layers.mask|6,H.layers.mask=J.layers.mask&-5,K.layers.mask=J.layers.mask&-3;let it=pe.parent,ke=J.cameras;re(J,it);for(let ye=0;ye<ke.length;ye++)re(ke[ye],it);J.projectionMatrix.copy(H.projectionMatrix),J.projectionMatrixInverse.copy(H.projectionMatrixInverse),Q===null&&pe.isPerspectiveCamera&&(Q={camera:pe,fov:pe.fov,zoom:pe.zoom}),_e(pe,J,it)};function _e(pe,Be,We){We===null?pe.matrix.copy(Be.matrixWorld):(pe.matrix.copy(We.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Be.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Be.projectionMatrix),pe.projectionMatrixInverse.copy(Be.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=tl*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(S===null&&T===null))return m},this.setFoveation=function(pe){m=pe,S!==null&&(S.fixedFoveation=pe),T!==null&&T.fixedFoveation!==void 0&&(T.fixedFoveation=pe)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(J)},this.getCameraTexture=function(pe){return w[pe]};let Pe=null;function Xe(pe,Be){if(v=Be.getViewerPose(x||f),C=Be,v!==null){let We=v.views;T!==null&&(e.setRenderTargetFramebuffer(N,T.framebuffer),e.setRenderTarget(N));let it=!1;We.length!==J.cameras.length&&(J.cameras.length=0,it=!0);for(let rt=0;rt<We.length;rt++){let _t=We[rt],Rt=null;if(T!==null)Rt=T.getViewport(_t);else{let ne=M.getViewSubImage(S,_t);Rt=ne.viewport,rt===0&&(e.setRenderTargetTextures(N,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(N))}let ve=ce[rt];ve===void 0&&(ve=new vn,ve.layers.enable(rt),ve.viewport=new qt,ce[rt]=ve),ve.matrix.fromArray(_t.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(_t.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),rt===0&&(J.matrix.copy(ve.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),it===!0&&J.cameras.push(ve)}let ke=l.enabledFeatures;if(ke&&ke.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&L){M=s.getBinding();let rt=M.getDepthInformation(We[0]);rt&&rt.isValid&&rt.texture&&A.init(rt,l.renderState)}if(ke&&ke.includes("camera-access")&&L){e.state.unbindTexture(),M=s.getBinding();for(let rt=0;rt<We.length;rt++){let _t=We[rt].camera;if(_t){let Rt=w[_t];Rt||(Rt=new ma,w[_t]=Rt);let ve=M.getCameraImage(_t);Rt.sourceTexture=ve}}}}for(let We=0;We<W.length;We++){let it=k[We],ke=W[We];it!==null&&ke!==void 0&&ke.update(it,Be,x||f)}Pe&&Pe(pe,Be),Be.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Be}),C=null}let dt=new Yp;dt.setAnimationLoop(Xe),this.setAnimationLoop=function(pe){Pe=pe},this.dispose=function(){}}},yT=new Ht,im=new pt;im.set(-1,0,0,0,1,0,0,0,1);function vT(a,e){function t(A,w){A.matrixAutoUpdate===!0&&A.updateMatrix(),w.value.copy(A.matrix)}function s(A,w){w.color.getRGB(A.fogColor.value,fh(a)),w.isFog?(A.fogNear.value=w.near,A.fogFar.value=w.far):w.isFogExp2&&(A.fogDensity.value=w.density)}function l(A,w,B,G,N){w.isNodeMaterial?w.uniformsNeedUpdate=!1:w.isMeshBasicMaterial?u(A,w):w.isMeshLambertMaterial?(u(A,w),w.envMap&&(A.envMapIntensity.value=w.envMapIntensity)):w.isMeshToonMaterial?(u(A,w),M(A,w)):w.isMeshPhongMaterial?(u(A,w),v(A,w),w.envMap&&(A.envMapIntensity.value=w.envMapIntensity)):w.isMeshStandardMaterial?(u(A,w),S(A,w),w.isMeshPhysicalMaterial&&T(A,w,N)):w.isMeshMatcapMaterial?(u(A,w),C(A,w)):w.isMeshDepthMaterial?u(A,w):w.isMeshDistanceMaterial?(u(A,w),L(A,w)):w.isMeshNormalMaterial?u(A,w):w.isLineBasicMaterial?(f(A,w),w.isLineDashedMaterial&&p(A,w)):w.isPointsMaterial?m(A,w,B,G):w.isSpriteMaterial?x(A,w):w.isShadowMaterial?(A.color.value.copy(w.color),A.opacity.value=w.opacity):w.isShaderMaterial&&(w.uniformsNeedUpdate=!1)}function u(A,w){A.opacity.value=w.opacity,w.color&&A.diffuse.value.copy(w.color),w.emissive&&A.emissive.value.copy(w.emissive).multiplyScalar(w.emissiveIntensity),w.map&&(A.map.value=w.map,t(w.map,A.mapTransform)),w.alphaMap&&(A.alphaMap.value=w.alphaMap,t(w.alphaMap,A.alphaMapTransform)),w.bumpMap&&(A.bumpMap.value=w.bumpMap,t(w.bumpMap,A.bumpMapTransform),A.bumpScale.value=w.bumpScale,w.side===dn&&(A.bumpScale.value*=-1)),w.normalMap&&(A.normalMap.value=w.normalMap,t(w.normalMap,A.normalMapTransform),A.normalScale.value.copy(w.normalScale),w.side===dn&&A.normalScale.value.negate()),w.displacementMap&&(A.displacementMap.value=w.displacementMap,t(w.displacementMap,A.displacementMapTransform),A.displacementScale.value=w.displacementScale,A.displacementBias.value=w.displacementBias),w.emissiveMap&&(A.emissiveMap.value=w.emissiveMap,t(w.emissiveMap,A.emissiveMapTransform)),w.specularMap&&(A.specularMap.value=w.specularMap,t(w.specularMap,A.specularMapTransform)),w.alphaTest>0&&(A.alphaTest.value=w.alphaTest);let B=e.get(w),G=B.envMap,N=B.envMapRotation;G&&(A.envMap.value=G,A.envMapRotation.value.setFromMatrix4(yT.makeRotationFromEuler(N)).transpose(),G.isCubeTexture&&G.isRenderTargetTexture===!1&&A.envMapRotation.value.premultiply(im),A.reflectivity.value=w.reflectivity,A.ior.value=w.ior,A.refractionRatio.value=w.refractionRatio),w.lightMap&&(A.lightMap.value=w.lightMap,A.lightMapIntensity.value=w.lightMapIntensity,t(w.lightMap,A.lightMapTransform)),w.aoMap&&(A.aoMap.value=w.aoMap,A.aoMapIntensity.value=w.aoMapIntensity,t(w.aoMap,A.aoMapTransform))}function f(A,w){A.diffuse.value.copy(w.color),A.opacity.value=w.opacity,w.map&&(A.map.value=w.map,t(w.map,A.mapTransform))}function p(A,w){A.dashSize.value=w.dashSize,A.totalSize.value=w.dashSize+w.gapSize,A.scale.value=w.scale}function m(A,w,B,G){A.diffuse.value.copy(w.color),A.opacity.value=w.opacity,A.size.value=w.size*B,A.scale.value=G*.5,w.map&&(A.map.value=w.map,t(w.map,A.uvTransform)),w.alphaMap&&(A.alphaMap.value=w.alphaMap,t(w.alphaMap,A.alphaMapTransform)),w.alphaTest>0&&(A.alphaTest.value=w.alphaTest)}function x(A,w){A.diffuse.value.copy(w.color),A.opacity.value=w.opacity,A.rotation.value=w.rotation,w.map&&(A.map.value=w.map,t(w.map,A.mapTransform)),w.alphaMap&&(A.alphaMap.value=w.alphaMap,t(w.alphaMap,A.alphaMapTransform)),w.alphaTest>0&&(A.alphaTest.value=w.alphaTest)}function v(A,w){A.specular.value.copy(w.specular),A.shininess.value=Math.max(w.shininess,1e-4)}function M(A,w){w.gradientMap&&(A.gradientMap.value=w.gradientMap)}function S(A,w){A.metalness.value=w.metalness,w.metalnessMap&&(A.metalnessMap.value=w.metalnessMap,t(w.metalnessMap,A.metalnessMapTransform)),A.roughness.value=w.roughness,w.roughnessMap&&(A.roughnessMap.value=w.roughnessMap,t(w.roughnessMap,A.roughnessMapTransform)),w.envMap&&(A.envMapIntensity.value=w.envMapIntensity)}function T(A,w,B){A.ior.value=w.ior,w.diffuseRoughness>0&&(A.diffuseRoughness.value=w.diffuseRoughness,w.diffuseRoughnessMap&&(A.diffuseRoughnessMap.value=w.diffuseRoughnessMap,t(w.diffuseRoughnessMap,A.diffuseRoughnessMapTransform))),w.sheen>0&&(A.sheenColor.value.copy(w.sheenColor).multiplyScalar(w.sheen),A.sheenRoughness.value=w.sheenRoughness,w.sheenColorMap&&(A.sheenColorMap.value=w.sheenColorMap,t(w.sheenColorMap,A.sheenColorMapTransform)),w.sheenRoughnessMap&&(A.sheenRoughnessMap.value=w.sheenRoughnessMap,t(w.sheenRoughnessMap,A.sheenRoughnessMapTransform))),w.clearcoat>0&&(A.clearcoat.value=w.clearcoat,A.clearcoatRoughness.value=w.clearcoatRoughness,w.clearcoatMap&&(A.clearcoatMap.value=w.clearcoatMap,t(w.clearcoatMap,A.clearcoatMapTransform)),w.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=w.clearcoatRoughnessMap,t(w.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),w.clearcoatNormalMap&&(A.clearcoatNormalMap.value=w.clearcoatNormalMap,t(w.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(w.clearcoatNormalScale),w.side===dn&&A.clearcoatNormalScale.value.negate())),w.dispersion>0&&(A.dispersion.value=w.dispersion),w.retroreflectivity>0&&(A.retroreflectivity.value=w.retroreflectivity),w.iridescence>0&&(A.iridescence.value=w.iridescence,A.iridescenceIOR.value=w.iridescenceIOR,A.iridescenceThicknessMinimum.value=w.iridescenceThicknessMinimum,A.iridescenceThicknessMaximum.value=w.iridescenceThicknessMaximum,w.iridescenceMap&&(A.iridescenceMap.value=w.iridescenceMap,t(w.iridescenceMap,A.iridescenceMapTransform)),w.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=w.iridescenceThicknessMap,t(w.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),w.transmission>0&&(A.transmission.value=w.transmission,A.transmissionSamplerMap.value=B.texture,A.transmissionSamplerSize.value.set(B.width,B.height),w.transmissionMap&&(A.transmissionMap.value=w.transmissionMap,t(w.transmissionMap,A.transmissionMapTransform)),A.thickness.value=w.thickness,w.thicknessMap&&(A.thicknessMap.value=w.thicknessMap,t(w.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=w.attenuationDistance,A.attenuationColor.value.copy(w.attenuationColor)),w.anisotropy>0&&(A.anisotropyVector.value.set(w.anisotropy*Math.cos(w.anisotropyRotation),w.anisotropy*Math.sin(w.anisotropyRotation)),w.anisotropyMap&&(A.anisotropyMap.value=w.anisotropyMap,t(w.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=w.specularIntensity,A.specularColor.value.copy(w.specularColor),w.specularColorMap&&(A.specularColorMap.value=w.specularColorMap,t(w.specularColorMap,A.specularColorMapTransform)),w.specularIntensityMap&&(A.specularIntensityMap.value=w.specularIntensityMap,t(w.specularIntensityMap,A.specularIntensityMapTransform))}function C(A,w){w.matcap&&(A.matcap.value=w.matcap)}function L(A,w){let B=e.get(w).light;A.referencePosition.value.setFromMatrixPosition(B.matrixWorld),A.nearDistance.value=B.shadow.camera.near,A.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function _T(a,e,t,s){let l={},u={};function f(B,G){let N=G.program;s.uniformBlockBinding(B,N,l[B.id])}function p(B,G){let N=l[B.id];N===void 0&&(C(B),N=m(B),l[B.id]=N,B.addEventListener("dispose",A));let W=G.program;s.updateUBOMapping(B,W);let k=e.render.frame;u[B.id]!==k&&(x(B),u[B.id]=k)}function m(B){let G=a.createBuffer(),N=B.__size,W=B.usage;return a.bindBuffer(a.UNIFORM_BUFFER,G),a.bufferData(a.UNIFORM_BUFFER,N,W),a.bindBuffer(a.UNIFORM_BUFFER,null),G}function x(B){let G=l[B.id],N=B.uniforms,W=B.__cache;a.bindBuffer(a.UNIFORM_BUFFER,G);for(let k=0,E=N.length;k<E;k++){let O=N[k];if(Array.isArray(O))for(let Q=0,H=O.length;Q<H;Q++)v(O[Q],k,Q,W);else v(O,k,0,W)}a.bindBuffer(a.UNIFORM_BUFFER,null)}function v(B,G,N,W){if(S(B,G,N,W)===!0){let k=B.__offset,E=B.value;if(Array.isArray(E)){let O=0;for(let Q=0;Q<E.length;Q++){let H=E[Q],K=L(H,!0);M(H,B.__data,O),O+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else M(E,B.__data,0);a.bufferSubData(a.UNIFORM_BUFFER,k,B.__data)}}function M(B,G,N){typeof B=="number"||typeof B=="boolean"?G[N]=B:B.isMatrix3?(G[N]=B.elements[0],G[N+1]=B.elements[1],G[N+2]=B.elements[2],G[N+3]=0,G[N+4]=B.elements[3],G[N+5]=B.elements[4],G[N+6]=B.elements[5],G[N+7]=0,G[N+8]=B.elements[6],G[N+9]=B.elements[7],G[N+10]=B.elements[8],G[N+11]=0):ArrayBuffer.isView(B)?G.set(B.subarray(0,G.length-N),N):B.toArray(G,N)}function S(B,G,N,W){let k=B.value,E=G+"_"+N;if(Array.isArray(k)){W[E]===void 0&&(W[E]=[]);let O=W[E],Q=!1;for(let H=0;H<k.length;H++)T(k[H],O,H)===!0&&(Q=!0);return Q}return T(k,W,E)}function T(B,G,N){if(G[N]===void 0)return typeof B=="number"||typeof B=="boolean"?G[N]=B:ArrayBuffer.isView(B)?G[N]=B.slice():G[N]=B.clone(),!0;{let W=G[N];if(typeof B=="number"||typeof B=="boolean"){if(W!==B)return G[N]=B,!0}else{if(ArrayBuffer.isView(B))return!0;if(W.equals(B)===!1)return W.copy(B),!0}}return!1}function C(B){let G=B.uniforms,N=0,W=16;for(let E=0,O=G.length;E<O;E++){let Q=Array.isArray(G[E])?G[E]:[G[E]];for(let H=0,K=Q.length;H<K;H++){let ce=Q[H],J=Array.isArray(ce.value)?ce.value:[ce.value],ae=Array.isArray(G[E])||Array.isArray(ce.value),oe=N;for(let ie=0,Se=J.length;ie<Se;ie++){let re=J[ie],_e=L(re,ae),Pe=N%W,Xe=Pe%_e.boundary,dt=Pe+Xe;N+=Xe,dt!==0&&W-dt<_e.storage&&(N+=W-dt),ie===0&&(oe=N),N+=_e.storage}let xe=ce.type==="int"?Int32Array:ce.type==="uint"?Uint32Array:Float32Array;ce.__data=new xe((N-oe)/Float32Array.BYTES_PER_ELEMENT),ce.__offset=oe}}let k=N%W;return k>0&&(N+=W-k),B.__size=N,B.__cache={},this}function L(B,G){let N={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(N.boundary=4,N.storage=4):B.isVector2?(N.boundary=8,N.storage=8):B.isVector3||B.isColor?(N.boundary=16,N.storage=12):B.isVector4?(N.boundary=16,N.storage=16):B.isMatrix3?(N.boundary=16,N.storage=48):B.isMatrix4?(N.boundary=16,N.storage=64):B.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(B)?(N.boundary=16,N.storage=B.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",B),G===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function A(B){let G=B.target;G.removeEventListener("dispose",A),a.deleteBuffer(l[G.id]),delete l[G.id],delete u[G.id]}function w(){for(let B in l)a.deleteBuffer(l[B]);l={},u={}}return{bind:f,update:p,dispose:w}}var ST=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function bT(){return Ui===null&&(Ui=new ca(ST,16,16,ys,gi),Ui.name="DFG_LUT",Ui.minFilter=Cn,Ui.magFilter=Cn,Ui.wrapS=Ei,Ui.wrapT=Ei,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var vc=class{constructor(e={}){let{canvas:t=pp(),context:s=null,depth:l=!0,stencil:u=!1,alpha:f=!1,antialias:p=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:x=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:S=!1,outputBufferType:T=Un}=e;this.isWebGLRenderer=!0;let C;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");C=s.getContextAttributes().alpha}else C=f;let L=T,A=new Set([Fl,Nl,Ol]),w=new Set([Un,mi,Ar,zs,Pl,Dl]),B=new Uint32Array(4),G=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[],intensity:[]},W=null,k=null,E=[],O=[],Q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let H=this,K=!1,ce=null,J=null,ae=null,oe=null;this._outputColorSpace=wn;let xe=0,ie=0,Se=null,re=-1,_e=null,Pe=new qt,Xe=new qt,dt=null,pe=new xt(0),Be=0,We=t.width,it=t.height,ke=1,ye=null,Bt=null,rt=new qt(0,0,We,it),_t=new qt(0,0,We,it),Rt=!1,ve=new hs,ne=new ol,he=!1,ze=!1,Le=new Ht,ht=new j,et=new qt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function Lt(){return Se===null?ke:1}let Z=s;function jt(I,Y){return t.getContext(I,Y)}let yt,ft,Ee,Xt,nt,ot,U,R,ee,be,X,we,Ie,me,ge,Ce,$e,V,de,Me,Ae,Oe,Ge;try{let I={alpha:!0,depth:l,stencil:u,antialias:p,premultipliedAlpha:m,preserveDrawingBuffer:x,powerPreference:v,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",gt,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),Z===null){let Y="webgl2";if(Z=jt(Y,I),Z===null)throw jt(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(I){throw t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),ct("WebGLRenderer: "+I.message),I}function Je(){yt=new D1(Z),yt.init(),Ae=new mT(Z,yt),ft=new b1(Z,yt,e,Ae),Ee=new dT(Z,yt),ft.reversedDepthBuffer&&S&&Ee.buffers.depth.setReversed(!0),J=Z.createFramebuffer(),ae=Z.createFramebuffer(),oe=Z.createFramebuffer(),Xt=new N1(Z),nt=new QM,ot=new pT(Z,yt,Ee,nt,ft,Ae,Xt),U=new P1(H),R=new O_(Z),Oe=new _1(Z,R),ee=new U1(Z,R,Xt,Oe),be=new k1(Z,ee,R,Oe,Xt),V=new F1(Z,ft,ot),ge=new M1(nt),X=new jM(H,U,yt,ft,Oe,ge),we=new vT(H,nt),Ie=new tT,me=new oT(yt),$e=new v1(H,U,Ee,be,C,m),Ce=new fT(H,be,ft),Ge=new _T(Z,Xt,ft,Ee),de=new S1(Z,yt,Xt),Me=new O1(Z,yt,Xt),Xt.programs=X.programs,H.capabilities=ft,H.extensions=yt,H.properties=nt,H.renderLists=Ie,H.shadowMap=Ce,H.state=Ee,H.info=Xt}L!==Un&&(Q=new z1(L,t.width,t.height,p,l,u));let F=new Ah(H,Z);this.xr=F,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let I=yt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=yt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ke},this.setPixelRatio=function(I){I===void 0||I===ke||(ke=I,this.setSize(We,it,!1))},this.getSize=function(I){return I.set(We,it)},this.setSize=function(I,Y,le=!0){if(F.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}We=I,it=Y,t.width=Math.floor(I*ke),t.height=Math.floor(Y*ke),le===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(We*ke,it*ke).floor()},this.setDrawingBufferSize=function(I,Y,le){We=I,it=Y,ke=le,t.width=Math.floor(I*le),t.height=Math.floor(Y*le),Q!==null&&Q.setSize(t.width,t.height),this.setViewport(0,0,I,Y)},this.setEffects=function(I){if(L===Un){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Y=0;Y<I.length;Y++)if(I[Y].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Pe)},this.getViewport=function(I){return I.copy(rt)},this.setViewport=function(I,Y,le,te){I.isVector4?rt.set(I.x,I.y,I.z,I.w):rt.set(I,Y,le,te),Ee.viewport(Pe.copy(rt).multiplyScalar(Lt()).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,Y,le,te){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,Y,le,te),Ee.scissor(Xe.copy(_t).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(I){Ee.setScissorTest(Rt=I)},this.setOpaqueSort=function(I){ye=I},this.setTransparentSort=function(I){Bt=I},this.getClearColor=function(I){return I.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,le=!0){let te=0;if(I){let se=!1;if(Se!==null){let De=Se.texture.format;se=A.has(De)}if(se){let De=Se.texture.type,qe=w.has(De),Ue=$e.getClearColor(),Ve=$e.getClearAlpha(),st=Ue.r,lt=Ue.g,Ct=Ue.b;qe?(B[0]=st,B[1]=lt,B[2]=Ct,B[3]=Ve,Z.clearBufferuiv(Z.COLOR,0,B)):(G[0]=st,G[1]=lt,G[2]=Ct,G[3]=Ve,Z.clearBufferiv(Z.COLOR,0,G))}else te|=Z.COLOR_BUFFER_BIT}Y&&(te|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(te|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&Z.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),ce=I},this.dispose=function(){t.removeEventListener("webglcontextlost",gt,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),Q!==null&&Q.dispose(),$e.dispose(),Ie.dispose(),me.dispose(),ot.dispose(),nt.dispose(),U.dispose(),be.dispose(),ee.dispose(),Oe.dispose(),Ge.dispose(),X.dispose(),F.dispose(),F.removeEventListener("sessionstart",$a),F.removeEventListener("sessionend",Vs),yi.stop()};function gt(I){I.preventDefault(),ch("WebGLRenderer: Context Lost."),K=!0}function fe(){ch("WebGLRenderer: Context Restored."),K=!1;let I=Xt.autoReset,Y=Ce.enabled,le=Ce.autoUpdate,te=Ce.needsUpdate,se=Ce.type;Je(),Xt.autoReset=I,Ce.enabled=Y,Ce.autoUpdate=le,Ce.needsUpdate=te,Ce.type=se}function Ne(I){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function vt(I){let Y=I.target;Y.removeEventListener("dispose",vt),Qt(Y)}function Qt(I){Ln(I),nt.remove(I)}function Ln(I){let Y=nt.get(I).programs;Y!==void 0&&(Y.forEach(function(le){X.releaseProgram(le)}),(I.isShaderMaterial||I.isNodeMaterial)&&X.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,le,te,se,De){Y===null&&(Y=Tt);let qe=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ue=Ec(I,Y,le,te,se);Ee.setMaterial(te,qe);let Ve=le.index,st=1;if(te.wireframe===!0){if(Ve=ee.getWireframeAttribute(le),Ve===void 0)return;st=2}let lt=le.drawRange,Ct=le.attributes.position,Ye=lt.start*st,St=(lt.start+lt.count)*st;De!==null&&(Ye=Math.max(Ye,De.start*st),St=Math.min(St,(De.start+De.count)*st)),Ve!==null?(Ye=Math.max(Ye,0),St=Math.min(St,Ve.count)):Ct!=null&&(Ye=Math.max(Ye,0),St=Math.min(St,Ct.count));let Yt=St-Ye;if(Yt<0||Yt===1/0)return;Oe.setup(se,te,Ue,le,Ve);let Ft,Dt=de;if(Ve!==null&&(Ft=R.get(Ve),Dt=Me,Dt.setIndex(Ft)),se.isMesh)te.wireframe===!0?(Ee.setLineWidth(te.wireframeLinewidth*Lt()),Dt.setMode(Z.LINES)):Dt.setMode(Z.TRIANGLES);else if(se.isLine){let cn=te.linewidth;cn===void 0&&(cn=1),Ee.setLineWidth(cn*Lt()),se.isLineSegments?Dt.setMode(Z.LINES):se.isLineLoop?Dt.setMode(Z.LINE_LOOP):Dt.setMode(Z.LINE_STRIP)}else se.isPoints?Dt.setMode(Z.POINTS):se.isSprite&&Dt.setMode(Z.TRIANGLES);if(se.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let cn=se._multiDrawStarts,je=se._multiDrawCounts,hn=se._multiDrawCount,Pt=Ve?R.get(Ve).bytesPerElement:1,Sn=nt.get(te).currentProgram.getUniforms();for(let un=0;un<hn;un++)Sn.setValue(Z,"_gl_DrawID",un),Dt.render(cn[un]/Pt,je[un])}else if(se.isInstancedMesh)Dt.renderInstances(Ye,Yt,se.count);else if(le.isInstancedBufferGeometry){let cn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,je=Math.min(le.instanceCount,cn);Dt.renderInstances(Ye,Yt,je)}else Dt.render(Ye,Yt)};function Za(I,Y,le,te){ce!==null&&I.isNodeMaterial&&ce.setObject(te,I),he===!0&&ge.setState(I,le,!1),I.transparent===!0&&I.side===Pi&&I.forceSinglePass===!1?(I.side=dn,I.needsUpdate=!0,bs(I,Y,te),I.side=gs,I.needsUpdate=!0,bs(I,Y,te),I.side=Pi):bs(I,Y,te)}this.compile=function(I,Y,le=null){le===null&&(le=I),ce!==null&&ce.renderStart(I,Y,le),k=me.get(le),k.init(Y),O.push(k),le.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(k.pushLight(se),se.castShadow&&k.pushShadow(se))}),I!==le&&I.traverseVisible(function(se){se.isLight&&se.layers.test(Y.layers)&&(k.pushLight(se),se.castShadow&&k.pushShadow(se))}),k.setupLights(),ce!==null&&ce.updateLights(k.state.lightsArray),ze=this.localClippingEnabled,he=ge.init(this.clippingPlanes,ze),he===!0&&ge.setGlobalState(this.clippingPlanes,Y),ce!==null&&Ce.render(k.state.shadowsArray,le,Y);let te=new Set;return I.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let De=se.material;if(De)if(Array.isArray(De))for(let qe=0;qe<De.length;qe++){let Ue=De[qe];Za(Ue,le,Y,se),te.add(Ue)}else Za(De,le,Y,se),te.add(De)}),k=O.pop(),ce!==null&&ce.renderEnd(),te},this.compileAsync=function(I,Y,le=null){let te=this.compile(I,Y,le);return new Promise(se=>{function De(){if(te.forEach(function(qe){let Ve=nt.get(qe).currentProgram;(Ve===void 0||Ve.isReady())&&te.delete(qe)}),te.size===0){se(I);return}setTimeout(De,10)}yt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let vs=null;function Tc(I){vs&&vs(I)}function $a(){yi.stop()}function Vs(){yi.start()}let yi=new Yp;yi.setAnimationLoop(Tc),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(I){vs=I,F.setAnimationLoop(I),I===null?yi.stop():yi.start()},F.addEventListener("sessionstart",$a),F.addEventListener("sessionend",Vs),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;ce!==null&&ce.renderStart(I,Y);let le=F.enabled===!0&&F.isPresenting===!0,te=Q!==null&&(Se===null||le)&&Q.begin(H,Se);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(F.cameraAutoUpdate===!0&&F.updateCamera(Y),Y=F.getCamera()),I.isScene===!0&&I.onBeforeRender(H,I,Y,Se),k=me.get(I,O.length),k.init(Y),k.state.textureUnits=ot.getTextureUnits(),O.push(k),Le.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?ne.setFromArrayCamera(Y):ve.setFromProjectionMatrix(Le,Qn,Y.reversedDepth),ze=this.localClippingEnabled,he=ge.init(this.clippingPlanes,ze),W=Ie.get(I,E.length),W.init(),E.push(W),this.info.render.frame++,F.enabled===!0&&F.isPresenting===!0){let qe=H.xr.getDepthSensingMesh();qe!==null&&Dr(qe,Y,-1/0,H.sortObjects)}Dr(I,Y,0,H.sortObjects),W.finish(),ce!==null&&ce.updateLights(k.state.lightsArray),H.sortObjects===!0&&W.sort(ye,Bt),Et=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,Et&&$e.addToRenderList(W,I),this.info.autoReset===!0&&this.info.reset(),he===!0&&ge.beginShadows();let se=k.state.shadowsArray;if(Ce.render(se,I,Y),he===!0&&ge.endShadows(),(te&&Q.hasRenderPass())===!1){let qe=W.opaque,Ue=W.transmissive;if(k.setupLights(),Y.isArrayCamera){let Ve=Y.cameras;if(Ue.length>0)for(let st=0,lt=Ve.length;st<lt;st++){let Ct=Ve[st];_s(qe,Ue,I,Ct)}Et&&$e.render(I);for(let st=0,lt=Ve.length;st<lt;st++){let Ct=Ve[st];Ja(W,I,Ct,Ct.viewport)}}else Ue.length>0&&_s(qe,Ue,I,Y),Et&&$e.render(I),Ja(W,I,Y)}Se!==null&&ie===0&&(ot.updateMultisampleRenderTarget(Se),ot.updateRenderTargetMipmap(Se)),te&&Q.end(H),I.isScene===!0&&I.onAfterRender(H,I,Y),Oe.resetDefaultState(),re=-1,_e=null,O.pop(),O.length>0?(k=O[O.length-1],ot.setTextureUnits(k.state.textureUnits),he===!0&&ge.setGlobalState(H.clippingPlanes,k.state.camera)):k=null,E.pop(),E.length>0?W=E[E.length-1]:W=null,ce!==null&&ce.renderEnd()};function Dr(I,Y,le,te){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)le=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)k.pushLight(I),I.castShadow&&k.pushShadow(I);else if(I.isSprite){let qe=Y.isArrayCamera?ne:ve;if(!I.frustumCulled||I.intersectsFrustum(qe)){te&&et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Le);let Ue=be.update(I),Ve=I.material;Ve.visible&&W.push(I,Ue,Ve,le,et.z,null,Y)}}else if(I.isMesh||I.isLine||I.isPoints){let qe=Y.isArrayCamera?ne:ve;if(!I.frustumCulled||I.intersectsFrustum(qe)){let Ue=be.update(I),Ve=I.material;if(te&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),et.copy(I.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),et.copy(Ue.boundingSphere.center)),et.applyMatrix4(I.matrixWorld).applyMatrix4(Le)),Array.isArray(Ve)){let st=Ue.groups;for(let lt=0,Ct=st.length;lt<Ct;lt++){let Ye=st[lt],St=Ve[Ye.materialIndex];St&&St.visible&&W.push(I,Ue,St,le,et.z,Ye,Y)}}else Ve.visible&&W.push(I,Ue,Ve,le,et.z,null,Y)}}}let De=I.children;for(let qe=0,Ue=De.length;qe<Ue;qe++)Dr(De[qe],Y,le,te)}function Ja(I,Y,le,te){let{opaque:se,transmissive:De,transparent:qe}=I;k.setupLightsView(le),he===!0&&ge.setGlobalState(H.clippingPlanes,le),te&&Ee.viewport(Pe.copy(te)),se.length>0&&Ss(se,Y,le),De.length>0&&Ss(De,Y,le),qe.length>0&&Ss(qe,Y,le),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function _s(I,Y,le,te){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[te.id]===void 0){let Ye=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");k.state.transmissionRenderTarget[te.id]=new Hn(1,1,{generateMipmaps:!0,type:Ye?gi:Un,minFilter:Bs,samples:Math.max(4,ft.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let De=k.state.transmissionRenderTarget[te.id],qe=te.viewport||Pe;De.setSize(qe.z*H.transmissionResolutionScale,qe.w*H.transmissionResolutionScale);let Ue=H.getRenderTarget(),Ve=H.getActiveCubeFace(),st=H.getActiveMipmapLevel();H.setRenderTarget(De),H.getClearColor(pe),Be=H.getClearAlpha(),Be<1&&H.setClearColor(16777215,.5),H.clear(),Et&&$e.render(le);let lt=H.toneMapping;H.toneMapping=ni;let Ct=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),k.setupLightsView(te),he===!0&&ge.setGlobalState(H.clippingPlanes,te),Ss(I,le,te),ot.updateMultisampleRenderTarget(De),ot.updateRenderTargetMipmap(De),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let St=0,Yt=Y.length;St<Yt;St++){let Ft=Y[St],{object:Dt,geometry:cn,material:je,group:hn}=Ft;if(je.side===Pi&&Dt.layers.test(te.layers)){let Pt=je.side;je.side=dn,je.needsUpdate=!0,Ka(Dt,le,te,cn,je,hn),je.side=Pt,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(ot.updateMultisampleRenderTarget(De),ot.updateRenderTargetMipmap(De))}H.setRenderTarget(Ue,Ve,st),H.setClearColor(pe,Be),Ct!==void 0&&(te.viewport=Ct),H.toneMapping=lt}function Ss(I,Y,le){let te=Y.isScene===!0?Y.overrideMaterial:null;for(let se=0,De=I.length;se<De;se++){let qe=I[se],{object:Ue,geometry:Ve,group:st}=qe,lt=qe.material;lt.allowOverride===!0&&te!==null&&(lt=te),Ue.layers.test(le.layers)&&Ka(Ue,Y,le,Ve,lt,st)}}function Ka(I,Y,le,te,se,De){ce!==null&&se.isNodeMaterial&&ce.setObject(I,se),I.onBeforeRender(H,Y,le,te,se,De),I.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),se.onBeforeRender(H,Y,le,te,I,De),se.transparent===!0&&se.side===Pi&&se.forceSinglePass===!1?(se.side=dn,se.needsUpdate=!0,H.renderBufferDirect(le,Y,te,se,I,De),se.side=gs,se.needsUpdate=!0,H.renderBufferDirect(le,Y,te,se,I,De),se.side=Pi):H.renderBufferDirect(le,Y,te,se,I,De),I.onAfterRender(H,Y,le,te,se,De)}function Ur(I){let Y=0;for(let le of I)le.texture!==null&&Y++;return Y}function bs(I,Y,le){Y.isScene!==!0&&(Y=Tt);let te=nt.get(I),se=k.state.lights,De=k.state.shadowsArray,qe=se.state.version,Ue=X.getParameters(I,se.state,De,Y,le,k.state.lightProbeGridArray),Ve=X.getProgramCacheKey(Ue),st=te.programs;te.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Y.environment:null,te.fog=Y.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;te.envMap=U.get(I.envMap||te.environment,lt),te.envMapRotation=te.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,st===void 0&&(I.addEventListener("dispose",vt),st=new Map,te.programs=st,te.programVariants=new Map);let Ct=st.get(Ve);if(Ct!==void 0){if(te.currentProgram===Ct&&te.lightsStateVersion===qe)return ja(I,Ue),Ct}else Ue.uniforms=X.getUniforms(I),ce!==null&&I.isNodeMaterial&&ce.build(I,le,Ue),I.onBeforeCompile(Ue,H),Ct=X.acquireProgram(Ue,Ve),st.set(Ve,Ct),te.uniforms=Ue.uniforms;let Ye=te.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ye.clippingPlanes=ge.uniform),ja(I,Ue),te.needsLights=wc(I),te.lightsStateVersion=qe,te.needsLights&&(Ye.ambientLightColor.value=se.state.ambient,Ye.sunLights.value=se.state.sun,Ye.sunLightShadows.value=se.state.sunShadow,Ye.directionalLights.value=se.state.directional,Ye.directionalLightShadows.value=se.state.directionalShadow,Ye.spotLights.value=se.state.spot,Ye.spotLightShadows.value=se.state.spotShadow,Ye.rectAreaLights.value=se.state.rectArea,Ye.ltc_1.value=se.state.rectAreaLTC1,Ye.ltc_2.value=se.state.rectAreaLTC2,Ye.pointLights.value=se.state.point,Ye.pointLightShadows.value=se.state.pointShadow,Ye.hemisphereLights.value=se.state.hemi,Ye.sunShadowMatrix.value=se.state.sunShadowMatrix,Ye.sunShadowCascade.value=se.state.sunShadowCascade,Ye.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ye.spotLightMatrix.value=se.state.spotLightMatrix,Ye.spotLightMap.value=se.state.spotLightMap,Ye.pointShadowMatrix.value=se.state.pointShadowMatrix),te.numLightProbeGrids=Ur(k.state.lightProbeGridArray),te.currentProgram=Ct,te.uniformsList=null,Ct}function Hs(I,Y,le,te,se){let De=nt.get(I),qe=De.currentProgram.id+","+te+","+se,Ue=De.programVariants.get(qe);return Ue===void 0?(Ue=bs(I,Y,le),De.programVariants.set(qe,Ue)):(De.currentProgram=Ue,De.uniformsList=null,De.outputColorSpace=te,De.toneMapping=se),Ue}function Or(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=Cr.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function ja(I,Y){let le=nt.get(I);le.outputColorSpace=Y.outputColorSpace,le.batching=Y.batching,le.batchingColor=Y.batchingColor,le.instancing=Y.instancing,le.instancingColor=Y.instancingColor,le.instancingMorph=Y.instancingMorph,le.skinning=Y.skinning,le.morphTargets=Y.morphTargets,le.morphNormals=Y.morphNormals,le.morphColors=Y.morphColors,le.morphTargetsCount=Y.morphTargetsCount,le.numClippingPlanes=Y.numClippingPlanes,le.numIntersection=Y.numClipIntersection,le.vertexAlphas=Y.vertexAlphas,le.vertexTangents=Y.vertexTangents,le.toneMapping=Y.toneMapping}function Ec(I,Y,le,te,se){Y.isScene!==!0&&(Y=Tt),ot.resetTextureUnits();let De=Y.fog,qe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?Y.environment:null,Ue=Se===null?H.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:It.workingColorSpace,Ve=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,st=U.get(te.envMap||qe,Ve),lt=te.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ct=!!le.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ye=!!le.morphAttributes.position,St=!!le.morphAttributes.normal,Yt=!!le.morphAttributes.color,Ft=ni;te.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(Ft=H.toneMapping);let Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,cn=Dt!==void 0?Dt.length:0,je=nt.get(te),hn=k.state.lights;if(he===!0&&(ze===!0||I!==_e)){let zt=I===_e&&te.id===re;ge.setState(te,I,zt)}let Pt=!1,Sn=!1;te.version===je.__version?je.needsLights&&je.lightsStateVersion!==hn.state.version||se.isBatchedMesh&&je.batching===!1||!se.isBatchedMesh&&je.batching===!0||se.isBatchedMesh&&je.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&je.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&je.instancing===!1||!se.isInstancedMesh&&je.instancing===!0||se.isSkinnedMesh&&je.skinning===!1||!se.isSkinnedMesh&&je.skinning===!0||se.isInstancedMesh&&je.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&je.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&je.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&je.instancingMorph===!1&&se.morphTexture!==null||je.envMap!==st||te.fog===!0&&je.fog!==De||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ge.numPlanes||je.numIntersection!==ge.numIntersection)||je.vertexAlphas!==lt||je.vertexTangents!==Ct||je.morphTargets!==Ye||je.morphNormals!==St||je.morphColors!==Yt||je.morphTargetsCount!==cn||je.numLightProbeGrids!==Ur(k.state.lightProbeGridArray)?Pt=!0:(je.outputColorSpace!==Ue||je.toneMapping!==Ft)&&(Sn=!0):(Pt=!0,je.__version=te.version);let un=je.currentProgram;(Pt===!0||Sn===!0)&&(un=Sn===!0?Hs(te,Y,se,Ue,Ft):bs(te,Y,se),ce&&te.isNodeMaterial&&ce.onUpdateProgram(te,un,je));let Ws=!1,ii=!1,si=!1,mt=un.getUniforms(),sn=je.uniforms;if(Ee.useProgram(un.program)&&(Ws=!0,ii=!0,si=!0),te.id!==re&&(re=te.id,ii=!0),Ws||_e!==I){Ee.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),mt.setValue(Z,"projectionMatrix",I.projectionMatrix),mt.setValue(Z,"viewMatrix",I.matrixWorldInverse);let $t=mt.map.cameraPosition;$t!==void 0&&$t.setValue(Z,ht.setFromMatrixPosition(I.matrixWorld)),ft.logarithmicDepthBuffer&&mt.setValue(Z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&mt.setValue(Z,"isOrthographic",I.isOrthographicCamera===!0),_e!==I&&(_e=I,ii=!0,si=!0)}if(je.needsLights&&(hn.state.sunShadowMap.length>0&&mt.setValue(Z,"sunShadowMap",hn.state.sunShadowMap,ot),hn.state.directionalShadowMap.length>0&&mt.setValue(Z,"directionalShadowMap",hn.state.directionalShadowMap,ot),hn.state.spotShadowMap.length>0&&mt.setValue(Z,"spotShadowMap",hn.state.spotShadowMap,ot),hn.state.pointShadowMap.length>0&&mt.setValue(Z,"pointShadowMap",hn.state.pointShadowMap,ot)),se.isSkinnedMesh){mt.setOptional(Z,se,"bindMatrix"),mt.setOptional(Z,se,"bindMatrixInverse");let zt=se.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),mt.setValue(Z,"boneTexture",zt.boneTexture,ot))}se.isBatchedMesh&&(mt.setOptional(Z,se,"batchingTexture"),mt.setValue(Z,"batchingTexture",se._matricesTexture,ot),mt.setOptional(Z,se,"batchingIdTexture"),mt.setValue(Z,"batchingIdTexture",se._indirectTexture,ot),mt.setOptional(Z,se,"batchingColorTexture"),se._colorsTexture!==null&&mt.setValue(Z,"batchingColorTexture",se._colorsTexture,ot));let On=le.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&V.update(se,le,un),(ii||je.receiveShadow!==se.receiveShadow)&&(je.receiveShadow=se.receiveShadow,mt.setValue(Z,"receiveShadow",se.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&Y.environment!==null&&(sn.envMapIntensity.value=Y.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=bT()),ii){if(mt.setValue(Z,"toneMappingExposure",H.toneMappingExposure),je.needsLights&&Ac(sn,si),De&&te.fog===!0&&we.refreshFogUniforms(sn,De),we.refreshMaterialUniforms(sn,te,ke,it,k.state.transmissionRenderTarget[I.id]),je.needsLights&&je.numLightProbeGrids>0){let zt=N,$t=0;for(let fn of k.state.lightProbeGridArray)fn.texture!==null&&(zt.textures[$t]=fn.texture,zt.min[$t]=fn.boundingBox.min,zt.max[$t]=fn.boundingBox.max,zt.resolution[$t]=fn.resolution,zt.intensity[$t]=fn.intensity,$t++);for(let fn in zt)zt[fn].length=$t;sn.probesSH.value=zt.textures,sn.probesMin.value=zt.min,sn.probesMax.value=zt.max,sn.probesResolution.value=zt.resolution,sn.probesIntensity.value=zt.intensity}Cr.upload(Z,Or(je),sn,ot)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Cr.upload(Z,Or(je),sn,ot),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&mt.setValue(Z,"center",se.center),mt.setValue(Z,"modelViewMatrix",se.modelViewMatrix),mt.setValue(Z,"normalMatrix",se.normalMatrix),mt.setValue(Z,"modelMatrix",se.matrixWorld),te.uniformsGroups!==void 0){let zt=te.uniformsGroups;for(let $t=0,fn=zt.length;$t<fn;$t++){let Nr=zt[$t];Ge.update(Nr,un),Ge.bind(Nr,un)}}return un}function Ac(I,Y){I.ambientLightColor.needsUpdate=Y,I.sunLights.needsUpdate=Y,I.sunLightShadows.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function wc(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return xe},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return Se},this.setRenderTargetTextures=function(I,Y,le){let te=nt.get(I);te.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),nt.get(I.texture).__webglTexture=Y,nt.get(I.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:le,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let le=nt.get(I);le.__webglFramebuffer=Y,le.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(I,Y=0,le=0){Se=I,xe=Y,ie=le;let te=null,se=!1,De=!1;if(I){let Ue=nt.get(I);if(Ue.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(Z.FRAMEBUFFER,Ue.__webglFramebuffer),Pe.copy(I.viewport),Xe.copy(I.scissor),dt=I.scissorTest,Ee.viewport(Pe),Ee.scissor(Xe),Ee.setScissorTest(dt),re=-1;return}else if(Ue.__webglFramebuffer===void 0)ot.setupRenderTarget(I);else if(Ue.__hasExternalTextures)ot.rebindTextures(I,nt.get(I.texture).__webglTexture,nt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(Ue.__boundDepthTexture!==lt){if(lt!==null&&nt.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(De=!0);let st=nt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(st[Y])?te=st[Y][le]:te=st[Y],se=!0):I.samples>0&&ot.useMultisampledRTT(I)===!1?te=nt.get(I).__webglMultisampledFramebuffer:Array.isArray(st)?te=st[le]:te=st,Pe.copy(I.viewport),Xe.copy(I.scissor),dt=I.scissorTest}else Pe.copy(rt).multiplyScalar(ke).round(),Xe.copy(_t).multiplyScalar(ke).round(),dt=Rt;if(le!==0&&(te=J),Ee.bindFramebuffer(Z.FRAMEBUFFER,te)&&Ee.drawBuffers(I,te),Ee.viewport(Pe),Ee.scissor(Xe),Ee.setScissorTest(dt),se){let Ue=nt.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,le)}else if(De){let Ue=Y;for(let Ve=0;Ve<I.textures.length;Ve++){let st=nt.get(I.textures[Ve]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Ve,st.__webglTexture,le,Ue)}}else if(I!==null&&le!==0){let Ue=nt.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ue.__webglTexture,le)}re=-1};function Qa(I){let Y=nt.get(I);return(Y.__readFormat!==I.format||Y.__readType!==I.type)&&(Y.__readFormat=I.format,Y.__readType=I.type,Y.__formatReadable=ft.textureFormatReadable(I.format),Y.__typeReadable=ft.textureTypeReadable(I.type)),Y}this.readRenderTargetPixels=function(I,Y,le,te,se,De,qe,Ue=0){if(!(I&&I.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let st=Ee.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,Ve);try{let lt=I.textures[Ue],Ct=lt.format,Ye=lt.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);let St=Qa(lt);if(St.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-te&&le>=0&&le<=I.height-se&&Z.readPixels(Y,le,te,se,Ae.convert(Ct),Ae.convert(Ye),De)}finally{Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(I,Y,le,te,se,De,qe,Ue=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=nt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&qe!==void 0&&(Ve=Ve[qe]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(Y>=0&&Y<=I.width-te&&le>=0&&le<=I.height-se){let st=Ee.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,Ve);let lt=I.textures[Ue],Ct=lt.format,Ye=lt.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Ue);let St=Qa(lt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Yt),Z.bufferData(Z.PIXEL_PACK_BUFFER,De.byteLength,Z.STREAM_READ),Z.readPixels(Y,le,te,se,Ae.convert(Ct),Ae.convert(Ye),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,st);let Ft=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await gp(Z,Ft,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Yt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,De),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Yt),Z.deleteSync(Ft),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,le=0){let te=Math.pow(2,-le),se=Math.floor(I.image.width*te),De=Math.floor(I.image.height*te),qe=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;ot.setTexture2D(I,0),Ee.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,le,0,0,qe,Ue,se,De),Ee.unbindTexture()},this.copyTextureToTexture=function(I,Y,le=null,te=null,se=0,De=0){let qe,Ue,Ve,st,lt,Ct,Ye,St,Yt,Ft=I.isCompressedTexture?I.mipmaps[De]:I.image;if(le!==null)qe=le.max.x-le.min.x,Ue=le.max.y-le.min.y,Ve=le.isBox3?le.max.z-le.min.z:1,st=le.min.x,lt=le.min.y,Ct=le.isBox3?le.min.z:0;else{let mt=Math.pow(2,-se);qe=Math.floor(I.width*mt),Ue=Math.floor(I.height*mt),I.isDataArrayTexture?Ve=Ft.depth:I.isData3DTexture?Ve=Math.floor(Ft.depth*mt):Ve=1,st=0,lt=0,Ct=0}te!==null?(Ye=te.x,St=te.y,Yt=te.z):(Ye=0,St=0,Yt=0);let Dt=Ae.convert(Y.format),cn=Ae.convert(Y.type),je;Y.isData3DTexture?(ot.setTexture3D(Y,0),je=Z.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ot.setTexture2DArray(Y,0),je=Z.TEXTURE_2D_ARRAY):(ot.setTexture2D(Y,0),je=Z.TEXTURE_2D),Ee.activeTexture(Z.TEXTURE0),Ee.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ee.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ee.pixelStorei(Z.UNPACK_ALIGNMENT,Y.unpackAlignment);let hn=Ee.getParameter(Z.UNPACK_ROW_LENGTH),Pt=Ee.getParameter(Z.UNPACK_IMAGE_HEIGHT),Sn=Ee.getParameter(Z.UNPACK_SKIP_PIXELS),un=Ee.getParameter(Z.UNPACK_SKIP_ROWS),Ws=Ee.getParameter(Z.UNPACK_SKIP_IMAGES);Ee.pixelStorei(Z.UNPACK_ROW_LENGTH,Ft.width),Ee.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ft.height),Ee.pixelStorei(Z.UNPACK_SKIP_PIXELS,st),Ee.pixelStorei(Z.UNPACK_SKIP_ROWS,lt),Ee.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ct);let ii=I.isDataArrayTexture||I.isData3DTexture,si=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let mt=nt.get(I),sn=nt.get(Y),On=nt.get(mt.__renderTarget),zt=nt.get(sn.__renderTarget);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,On.__webglFramebuffer),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let $t=0;$t<Ve;$t++)ii&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,nt.get(I).__webglTexture,se,Ct+$t),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,nt.get(Y).__webglTexture,De,Yt+$t)),Z.blitFramebuffer(st,lt,st+qe,lt+Ue,Ye,St,Ye+qe,St+Ue,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(se!==0||I.isRenderTargetTexture||nt.has(I)){let mt=nt.get(I),sn=nt.get(Y);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,ae),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,oe);for(let On=0;On<Ve;On++)ii?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,mt.__webglTexture,se,Ct+On):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,mt.__webglTexture,se),si?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,sn.__webglTexture,De,Yt+On):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,sn.__webglTexture,De),se!==0?Z.blitFramebuffer(st,lt,st+qe,lt+Ue,Ye,St,Ye+qe,St+Ue,Z.COLOR_BUFFER_BIT,Z.NEAREST):si?Z.copyTexSubImage3D(je,De,Ye,St,Yt+On,st,lt,qe,Ue):Z.copyTexSubImage2D(je,De,Ye,St,st,lt,qe,Ue);Ee.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else si?I.isDataTexture||I.isData3DTexture?Z.texSubImage3D(je,De,Ye,St,Yt,qe,Ue,Ve,Dt,cn,Ft.data):Y.isCompressedArrayTexture?Z.compressedTexSubImage3D(je,De,Ye,St,Yt,Ft.width,Ft.height,Ve,Dt,Ft.data):Z.texSubImage3D(je,De,Ye,St,Yt,qe,Ue,Ve,Dt,cn,Ft):I.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,De,Ye,St,qe,Ue,Dt,cn,Ft.data):I.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,De,Ye,St,Ft.width,Ft.height,Dt,Ft.data):Z.texSubImage2D(Z.TEXTURE_2D,De,Ye,St,qe,Ue,Dt,cn,Ft);Ee.pixelStorei(Z.UNPACK_ROW_LENGTH,hn),Ee.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Pt),Ee.pixelStorei(Z.UNPACK_SKIP_PIXELS,Sn),Ee.pixelStorei(Z.UNPACK_SKIP_ROWS,un),Ee.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ws),De===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Z.generateMipmap(je),Ee.unbindTexture()},this.initRenderTarget=function(I){nt.get(I).__webglFramebuffer===void 0&&ot.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ot.setTextureCube(I,0):I.isData3DTexture?ot.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ot.setTexture2DArray(I,0):ot.setTexture2D(I,0),Ee.unbindTexture()},this.resetState=function(){xe=0,ie=0,Se=null,Ee.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var bc=class extends Ds{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new fs;e.deleteAttribute("uv");let t=new Ji({side:dn}),s=new Ji,l=new Ns(16777215,900,28,2);l.position.set(.418,16.199,.3),this.add(l);let u=new tn(e,t);u.position.set(-.757,13.219,.717),u.scale.set(31.713,28.305,28.591),this.add(u);let f=new ha(e,s,6),p=new In;p.position.set(-10.906,2.009,1.846),p.rotation.set(0,-.195,0),p.scale.set(2.328,7.905,4.651),p.updateMatrix(),f.setMatrixAt(0,p.matrix),p.position.set(-5.607,-.754,-.758),p.rotation.set(0,.994,0),p.scale.set(1.97,1.534,3.955),p.updateMatrix(),f.setMatrixAt(1,p.matrix),p.position.set(6.167,.857,7.803),p.rotation.set(0,.561,0),p.scale.set(3.927,6.285,3.687),p.updateMatrix(),f.setMatrixAt(2,p.matrix),p.position.set(-2.017,.018,6.124),p.rotation.set(0,.333,0),p.scale.set(2.002,4.566,2.064),p.updateMatrix(),f.setMatrixAt(3,p.matrix),p.position.set(2.291,-.756,-2.621),p.rotation.set(0,-.286,0),p.scale.set(1.546,1.552,1.496),p.updateMatrix(),f.setMatrixAt(4,p.matrix),p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),p.updateMatrix(),f.setMatrixAt(5,p.matrix),this.add(f);let m=new tn(e,Pr(50));m.position.set(-16.116,14.37,8.208),m.scale.set(.1,2.428,2.739),this.add(m);let x=new tn(e,Pr(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let v=new tn(e,Pr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let M=new tn(e,Pr(43));M.position.set(-.462,8.89,14.52),M.scale.set(4.38,5.441,.088),this.add(M);let S=new tn(e,Pr(20));S.position.set(3.235,11.486,-12.541),S.scale.set(2.5,2,.1),this.add(S);let T=new tn(e,Pr(100));T.position.set(0,20,0),T.scale.set(1,.1,1),this.add(T)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Pr(a){return new Aa({color:0,emissive:16777215,emissiveIntensity:a})}var om=_v(am());return Sv(MT);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
