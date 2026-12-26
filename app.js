var Ud=Object.defineProperty;var hh=(n,t)=>{for(var e in t)Ud(n,e,{get:t[e],enumerable:!0})};var xn={highlights:[["8","","encoder ports"],["12","Mbps","per channel"]],specs:{Size:"85 \xD7 100 mm",Layers:"4",Channels:"16 RS-422 / RS-485","Port power":"24 V or 5.4 V",MCU:"STM32F411",FPGA:"MachXO2-640"},guide:[{title:"Card connector",text:"Plugs into the backplane. Brings in power, 16 signal lines, and a serial link to the microcontroller.",sheets:["FPGA Connector"],main:["J1"]},{title:"FPGA",text:"Joins the controller's 16 signal lines to 32 transceiver lines. Its firmware decides what goes where.",sheets:["FPGA MUX"],main:["U13"]},{title:"Transceivers",text:"Each port has two RS-422 / RS-485 channels. Either one can send or receive. Switchable bias resistors hold a quiet line steady.",sheets:["Transceiver pair*"],main:["U11","U66","D6"]},{title:"Encoder ports",text:"Eight RJ45 jacks. Each carries power, two data pairs, and two status lights.",sheets:["Transceivers"],parts:["J3","U52","U53"],main:["J3","U52"]},{title:"Port power",text:"Gives each port 24 V or 5.4 V, with adjustable current limits. Jumpers can swap in an outside supply through J5.",sheets:["Port Power","Port Vsense Mux*","Current Limit Mux*"],main:["U15","JP1","J5"]},{title:"5 V supplies",text:"Two converters step 24 V down: one for the logic, one for the ports.",sheets:["Port Power"],parts:["U65","U82","L1","L5"],main:["U82","U65"]},{title:"Microcontroller",text:"Loads the FPGA, sets the switches, and watches port voltage, current and faults.",sheets:["MCU"],main:["U1","D1"]},{title:"Settings",text:"15 shift registers hold up to 120 on/off settings: port power, current limits, line bias. The microcontroller sets them all over 5 wires.",sheets:["Config Registers"],main:["U54"]}],repo:"https://github.com/J-Mosco/serial-module-hardware-dev",view:"https://j-mosco.github.io/serial-module-hardware-dev/",name:"Serial module",what:"Plug-in card that connects 8 encoders to the open source robot controller.",prices_checked:"2026-12-24",kit:["Kits: planned for 2027","https://excessiveoverkill.com/pages/open-source-robot-controller"]};var Zn=[{refs:["U15","U19","U22","U23"],value:"TPS274160BRLHR",qty:4,mpn:"TPS274160BRLHR",lcsc:"C2797257",price:2.868},{refs:["U1"],value:"STM32F411RETx",qty:1,mpn:"STM32F411RET6",lcsc:"C94355",price:10.7965},{refs:["U13"],value:"LCMXO2-640HC-4TG100I",qty:1,mpn:"LCMXO2-640HC-4TG100I",lcsc:"C5680157",price:8.7463},{refs:["C11","C12","C46","C47","C48","C49","C115","C116","C136","C137","C140","C141","C142","C143","C144","C159","C166","C173"],value:"22uf",qty:18,mpn:"CC0805MKX5R8BB226",lcsc:"C784585",price:.3936},{refs:["U11","U12","U26","U27","U30","U31","U34","U35","U38","U39","U42","U43","U46","U47","U50","U61"],value:"THVD1420D",qty:16,mpn:"THVD1420DR",lcsc:"C3235215",price:.4232},{refs:["U9","U10","U16","U17","U28","U29","U32","U33","U36","U37","U40","U41","U44","U45","U48","U49","U88","U89","U90","U91","U92"],value:"SN74LVC1T45DCK",qty:21,mpn:"SN74LVC1T45DCKR",lcsc:"C9382",price:.2303},{refs:["J3"],value:"HC-RJ45-059D-2*4-2-04",qty:1,mpn:"HC-RJ45-059D-2*4-2-04",lcsc:"C46261621",price:3.9251},{refs:["C13","C24","C28","C35","C36","C110","C132"],value:"10uF",qty:7,mpn:"CC1210KKX7R9BB106",lcsc:"C596319",price:.4922},{refs:["U66","U67","U68","U69","U70","U71","U72","U73"],value:"74ACT125",qty:8,mpn:"SN74ACT125PWR",lcsc:"C52940839",price:.3818},{refs:["D56","D57","D58","D59","D60"],value:"TVS2700",qty:5,mpn:"TVS2700DRVR",lcsc:"C523797",price:.5841},{refs:["U65","U82"],value:"LMR51420YFDDCR",qty:2,mpn:"LMR51420YFDDCR",lcsc:"C7296200",price:1.1989},{refs:["U14","U18","U20","U21","U51","U52","U53","U54","U55","U56","U57","U58","U59","U60","U84"],value:"74HC595",qty:15,mpn:"74HC595BQ,115",lcsc:"C730243",price:.1494},{refs:["JP1","JP2","JP3","JP4"],value:"Jumper_3_Bridged12",qty:4,mpn:"TSW-101-22-G-T-RA",lcsc:"C6292018",price:.495},{refs:["X1"],value:"25Mhz",qty:1,mpn:"SX3V25.000B20100F30TNN",lcsc:"C5179998",price:1.5211},{refs:["U24","U25"],value:"74HCS596",qty:2,mpn:"SN74HCS596QPWRQ1",lcsc:"C2862662",price:.7561},{refs:["D6","D7","D36","D37","D38","D39","D40","D41","D42","D43","D44","D45","D46","D47","D48","D49"],value:"SM712_SOT23",qty:16,mpn:"SM712",lcsc:"C502564",price:.0722},{refs:["J5"],value:"Conn_02x04_Odd_Even",qty:1,mpn:"KF2EDGSR-3.5-2*4P",lcsc:"C2923262",price:1.0659},{refs:["J1"],value:"Conn_02x25_Odd_Even",qty:1,mpn:"X4621WR-2x25I-C40D28",lcsc:"C2883281",price:.7435},{refs:["C2","C4","C5","C6","C7","C8","C9","C10","C15","C16","C17","C18","C19","C25","C26","C27","C30","C31","C32","C33","C38","C42","C43","C52","C53","C60","C61","C62","C63","C64","C65","C66","C67","C69","C70","C71","C72","C73","C74","C75","C76","C77","C78","C79","C80","C81","C82","C83","C84","C85","C86","C87","C88","C96","C97","C98","C99","C100","C101","C102","C103","C104","C105","C106","C107","C108","C109","C111","C112","C113","C117","C118","C119","C120","C121","C122","C123","C124","C125","C126","C127","C128","C129","C130","C131","C133","C134","C138","C139","C145","C146","C147","C148","C149","C150","C151","C152","C157","C158","C160","C161","C162","C163","C164","C165","C167","C168","C169","C170","C171","C172","C174","C175","C176","C177","C178","C179","C180","C181","C182","C183","C184","C185","C186","C187","C188"],value:".1uf",qty:126,mpn:"CC0402KRX7R9BB104",lcsc:"C131394",price:.0043},{refs:["L1","L5"],value:"6.8uH",qty:2,mpn:"FXL0650-6R8-M",lcsc:"C475530",price:.2599},{refs:["D8","D9","D10","D11","D12","D13","D14","D15","D16","D17","D18","D19","D20","D21","D22","D23","D24","D25","D26","D27"],value:"D_Schottky",qty:20,mpn:"K24",lcsc:"C908664",price:.025},{refs:["C29","C34","C44","C45"],value:"100uF",qty:4,mpn:"JVJ50V100M6x8",lcsc:"C46550415",price:.0841},{refs:["U83","U85","U86","U87"],value:"74LVC1G3157",qty:4,mpn:"SN74LVC1G3157DCKR",lcsc:"C38663",price:.0692},{refs:["U2","U3","U4","U5","U6"],value:"D1213A-04S-7",qty:5,mpn:"D1213A-04S-7-ES",lcsc:"C41409235",price:.0478},{refs:["D3","D4","D28","D29","D30","D31","D32","D33","D34","D35","D50","D51","D52","D53","D54","D55"],value:"BAT54SLT1G",qty:16,mpn:"LBAT54SLT1G",lcsc:"C12765",price:.0129},{refs:["D1"],value:"22-23C",qty:1,mpn:"22-23C/R6GHBHW-C01/2C",lcsc:"C181865",price:.1571},{refs:["C1"],value:"4.7uf",qty:1,mpn:"CC0402MRX5R6BB475",lcsc:"C469468",price:.1217},{refs:["R3","R4","R5","R7","R24","R25","R26","R27","R28","R29","R31","R33","R35","R37","R39","R41","R43","R61","R62","R63","R160","R161","R243","R244","R247","R248","R353","R354","R355","R356","R357","R358","R359","R360","R361","R362","R363","R364","R365","R366","R367","R368","R369","R370","R371","R372","R373","R374","R375","R376","R377","R378","R379","R380","R381","R382","R383","R384","R385","R386","R387","R388","R389","R390","R391","R392","R393","R394","R395","R396","R397","R398","R399","R400","R401","R402","R403","R404","R405","R406","R407","R408","R409","R410","R411","R412","R413","R414","R415","R416","R417","R418","R419","R420","R421","R422","R423"],value:"10k",qty:97,mpn:"RC0402FR-0710KL",lcsc:"C60490",price:.0011},{refs:["R14","R15","R16","R17","R64","R65","R66","R67","R74","R75","R76","R77","R84","R85","R86","R87","R94","R95","R96","R97","R104","R105","R106","R107","R114","R115","R116","R117","R124","R125","R126","R127"],value:"470",qty:32,mpn:"0805W8F4700T5E",lcsc:"C17710",price:.0028},{refs:["U7","U8"],value:"74LVC1G126",qty:2,mpn:"74LVC1G126CT05ARCQ",lcsc:"C48391411",price:.04},{refs:["C3","C68"],value:"4.7uf",qty:2,mpn:"CC0603KRX5R7BB475",lcsc:"C277476",price:.0394},{refs:["C20","C21","C22","C23","C37","C39","C40","C41","C50","C51","C54","C55","C56","C57","C58","C59"],value:"22nf",qty:16,mpn:"CC0402KRX7R9BB223",lcsc:"C107026",price:.0032},{refs:["R18","R19","R20","R21","R68","R69","R70","R71","R78","R79","R80","R81","R88","R89","R90","R91","R98","R99","R100","R101","R108","R109","R110","R111","R118","R119","R120","R121","R128","R129","R130","R131"],value:"10",qty:32,mpn:"0603WAF100JT5E",lcsc:"C22859",price:.0013},{refs:["R22","R23","R72","R73","R82","R83","R92","R93","R102","R103","R112","R113","R122","R123","R132","R133"],value:"137",qty:16,mpn:"0603WAF1370T5E",lcsc:"C22873",price:.0018},{refs:["R253","R257","R262","R264","R271","R272","R275","R276"],value:"8.06k",qty:8,mpn:"RC0402FR-078K06L",lcsc:"C276278",price:.0034},{refs:["R45","R46","R47","R48","R49","R50","R51","R52","R53","R54","R55","R56","R57","R58","R59","R60"],value:"470",qty:16,mpn:"RC0402FR-07470RL",lcsc:"C114877",price:.0013},{refs:["R1","R2","R6","R8","R9","R30","R32","R34","R36","R38","R40","R42","R44","R256","R270","R287","R288"],value:"1k",qty:17,mpn:"RC0402FR-071KL",lcsc:"C106235",price:.0011},{refs:["C14"],value:"2.2uf",qty:1,mpn:"CC0402KRX5R6BB225",lcsc:"C326606",price:.0162},{refs:["C153","C154","C155","C156"],value:"10nf",qty:4,mpn:"CC0402KRX7R9BB103",lcsc:"C60133",price:.0022},{refs:["R249","R250","R251","R252"],value:"330",qty:4,mpn:"RC0402FR-07330RL",lcsc:"C105875",price:.0018},{refs:["R255","R268","R283","R284"],value:"2k",qty:4,mpn:"RC0402FR-072KL",lcsc:"C60488",price:.001},{refs:["R162","R245"],value:"100k",qty:2,mpn:"RC0402FR-07100KL",lcsc:"C60491",price:.0015},{refs:["R254","R266","R279","R280"],value:"4.02k",qty:4,mpn:"RC0402FR-074K02L",lcsc:"C137968",price:7e-4},{refs:["R163"],value:"12.4k",qty:1,mpn:"RC0402FR-0712K4L",lcsc:"C138060",price:.0012},{refs:["R246"],value:"13.3k",qty:1,mpn:"RC0402FR-0713K3L",lcsc:"C274352",price:.001}];var ke={ground:"GND",count:{label:"Ports in use",max:8,start:8},type:{label:"Connection",start:"biss",options:{rs485:{name:"RS-485",note:"2.5 Mbps, 5 V, 105 mA"},ssi:{name:"SSI",note:"1 MHz, 24 V, 50 mA"},endat:{name:"EnDat 2.2",note:"8 MHz, 5 V, 85 mA"},biss:{name:"BiSS-C",note:"10 MHz, 5 V, 115 mA"}}},supplies:{"+24V":24,"+5V":5,"+3.3V":3.3},watch:{"Logic supply":"+5V_LOGIC","Port supply":"+5V_PORT","Power at port 1":"PORT_1+","Port 1, pair 1":["PORT_1_DATA_1+","PORT_1_DATA_1-"],"Port 1, pair 2":["PORT_1_DATA_2+","PORT_1_DATA_2-"]},field:{always_name:"5 V supplies"}};var cn={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Tn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,uh=1,Bd=2;var wu=1,zd=2,zn=3,li=0,Xe=1,Hn=2,oi=0,bs=1,dh=2,fh=3,ph=4,fl=5,Ci=100,Hd=101,Vd=102,Gd=103,Wd=104,qd=200,pl=201,Xd=202,jd=203,Xo=204,ir=205,Kd=206,Yd=207,$d=208,Jd=209,Zd=210,Qd=211,tf=212,ef=213,nf=214,jo=0,Ko=1,Yo=2,Ms=3,$o=4,Jo=5,Zo=6,Qo=7,Eu=0,sf=1,rf=2,ci=0,af=1,of=2,cf=3,lf=4,hf=5,uf=6,df=7;var Tu=300,Ss=301,ws=302,tc=303,ec=304,za=306,nc=1e3,Ii=1001,ic=1002,Be=1003,ff=1004;var Rr=1005;var Je=1006,fo=1007;var Li=1008;var qn=1009,Au=1010,Ru=1011,sr=1012,ml=1013,Di=1014,dn=1015,Hi=1016,gl=1017,bl=1018,Es=1020,Cu=35902,Pu=1021,Iu=1022,Ze=1023,Lu=1024,Du=1025,xs=1026,Ts=1027,Is=1028,xl=1029,Uu=1030,_l=1031;var vl=1033,ra=33776,aa=33777,oa=33778,ca=33779,sc=35840,rc=35841,ac=35842,oc=35843,cc=36196,lc=37492,hc=37496,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,bc=37814,xc=37815,_c=37816,vc=37817,yc=37818,Mc=37819,Sc=37820,wc=37821,la=36492,Ec=36494,Tc=36495,Fu=36283,Ac=36284,Rc=36285,Cc=36286;var ha=2300,Pc=2301,po=2302,mh=2400,gh=2401,bh=2402;var pf=3200,mf=3201;var gf=0,bf=1,ri="",un="srgb",fi="srgb-linear",Ha="linear",me="srgb";var Qi=7680,Nu=7681;var ku=514;var Ou=517;var xh=519,xf=512,_f=513,vf=514,Bu=515,yf=516,Mf=517,Sf=518,wf=519,_h=35044;var vh="300 es",Gn=2e3,ua=2001,Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,_s=Math.PI/180,rr=180/Math.PI;function Vi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function Ce(n,t,e){return Math.max(t,Math.min(e,n))}function yl(n,t){return(n%t+t)%t}function Ef(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Tf(n,t,e){return n!==t?(e-n)/(t-n):0}function Qs(n,t,e){return(1-e)*n+e*t}function Af(n,t,e,i){return Qs(n,t,1-Math.exp(-e*i))}function Rf(n,t=1){return t-Math.abs(yl(n,t*2)-t)}function Cf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Pf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function If(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Lf(n,t){return n+Math.random()*(t-n)}function Df(n){return n*(.5-Math.random())}function Uf(n){n!==void 0&&(yh=n);let t=yh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ff(n){return n*_s}function Nf(n){return n*rr}function kf(n){return(n&n-1)===0&&n!==0}function Of(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Bf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zf(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),p=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*d,c*u,o*l);break;case"YZY":n.set(c*u,o*h,c*d,o*l);break;case"ZXZ":n.set(c*d,c*u,o*h,o*l);break;case"XZX":n.set(o*h,c*g,c*p,o*l);break;case"YXY":n.set(c*p,o*h,c*g,o*l);break;case"ZYZ":n.set(c*g,c*p,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ps(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ke(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var zu={DEG2RAD:_s,RAD2DEG:rr,generateUUID:Vi,clamp:Ce,euclideanModulo:yl,mapLinear:Ef,inverseLerp:Tf,lerp:Qs,damp:Af,pingpong:Rf,smoothstep:Cf,smootherstep:Pf,randInt:If,randFloat:Lf,randFloatSpread:Df,seededRandom:Uf,degToRad:Ff,radToDeg:Nf,isPowerOfTwo:kf,ceilPowerOfTwo:Of,floorPowerOfTwo:Bf,setQuaternionFromProperEuler:zf,normalize:Ke,denormalize:ps},Et=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ne=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],b=s[0],m=s[3],f=s[6],w=s[1],x=s[4],v=s[7],O=s[2],I=s[5],D=s[8];return r[0]=a*b+o*w+c*O,r[3]=a*m+o*x+c*I,r[6]=a*f+o*v+c*D,r[1]=l*b+h*w+d*O,r[4]=l*m+h*x+d*I,r[7]=l*f+h*v+d*D,r[2]=u*b+p*w+g*O,r[5]=u*m+p*x+g*I,r[8]=u*f+p*v+g*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,g=e*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=d*b,t[1]=(s*l-h*i)*b,t[2]=(o*i-s*a)*b,t[3]=u*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-o*e)*b,t[6]=p*b,t[7]=(i*c-l*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(mo.makeScale(t,e)),this}rotate(t){return this.premultiply(mo.makeRotation(-t)),this}translate(t,e){return this.premultiply(mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mo=new ne;function Hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Hf(){let n=da("canvas");return n.style.display="block",n}var Mh={};function Js(n){n in Mh||(Mh[n]=!0,console.warn(n))}function Vf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Gf(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Wf(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ue={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===me&&(n.r=Wn(n.r),n.g=Wn(n.g),n.b=Wn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===me&&(n.r=vs(n.r),n.g=vs(n.g),n.b=vs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ri?Ha:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Wn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Sh=[.64,.33,.3,.6,.15,.06],wh=[.2126,.7152,.0722],Eh=[.3127,.329],Th=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ue.define({[fi]:{primaries:Sh,whitePoint:Eh,transfer:Ha,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:wh,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:Sh,whitePoint:Eh,transfer:me,toXYZ:Th,fromXYZ:Ah,luminanceCoefficients:wh,outputColorSpaceConfig:{drawingBufferColorSpace:un}}});var ts,Ic=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=da("canvas")),ts.width=t.width,ts.height=t.height;let i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=da("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Wn(e[i]/255)*255):e[i]=Wn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qf=0,fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function go(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xf=0,tn=class n extends Xn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ii,s=Ii,r=Je,a=Li,o=Ze,c=qn,l=n.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Vi(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nc:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nc:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Tu;tn.DEFAULT_ANISOTROPY=1;var we=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],g=c[9],b=c[2],m=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(p+1)/2,O=(f+1)/2,I=(h+u)/4,D=(d+b)/4,z=(g+m)/4;return x>v&&x>O?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=I/i,r=D/i):v>O?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=I/s,r=z/s):O<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),i=D/r,s=z/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-b)/w,this.z=(u-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lc=class extends Xn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Lc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pa=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ar=class extends tn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],b=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=g,t[e+3]=b;return}if(d!==b||c!==u||l!==p||h!==g){let m=1-o,f=c*u+l*p+h*g+d*b,w=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let O=Math.sqrt(x),I=Math.atan2(O,f*w);m=Math.sin(m*I)/O,o=Math.sin(o*I)/O}let v=o*w;if(c=c*m+u*v,l=l*m+p*v,h=h*m+g*v,d=d*m+b*v,m===1-o){let O=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=O,l*=O,h*=O,d*=O}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*d+c*p-l*u,t[e+1]=c*g+h*u+l*d-o*p,t[e+2]=l*g+h*p+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d+u*p*g;break;case"YZX":this._x=u*h*d+l*p*g,this._y=l*p*d+u*h*g,this._z=l*h*g-u*p*d,this._w=l*h*d-u*p*g;break;case"XZY":this._x=u*h*d-l*p*g,this._y=l*p*d-u*h*g,this._z=l*h*g+u*p*d,this._w=l*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ce(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return bo.copy(this).projectOnVector(t),this.sub(bo)}reflect(t){return this.sub(bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bo=new B,Rh=new Sn,wn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cr.copy(i.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ws),Pr.subVectors(this.max,Ws),es.subVectors(t.a,Ws),ns.subVectors(t.b,Ws),is.subVectors(t.c,Ws),Qn.subVectors(ns,es),ti.subVectors(is,ns),Mi.subVectors(es,is);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-Mi.z,Mi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,Mi.z,0,-Mi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-Mi.y,Mi.x,0];return!xo(e,es,ns,is,Pr)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,es,ns,is,Pr))?!1:(Ir.crossVectors(Qn,ti),e=[Ir.x,Ir.y,Ir.z],xo(e,es,ns,is,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new B,new B,new B,new B,new B,new B,new B,new B],_n=new B,Cr=new wn,es=new B,ns=new B,is=new B,Qn=new B,ti=new B,Mi=new B,Ws=new B,Pr=new B,Ir=new B,Si=new B;function xo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Si.fromArray(n,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),c=t.dot(Si),l=e.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var jf=new wn,qs=new B,_o=new B,hi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(_o)),this.expandByPoint(qs.copy(t.center).sub(_o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new B,vo=new B,Lr=new B,ei=new B,yo=new B,Dr=new B,Mo=new B,Ui=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(vo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=ei.dot(this.direction),c=-ei.dot(Lr),l=ei.lengthSq(),h=Math.abs(1-a*a),d,u,p,g;if(h>0)if(d=a*c-o,u=a*o-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let b=1/h;d*=b,u*=b,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vo).addScaledVector(Lr,u),p}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let i=Nn.dot(this.direction),s=Nn.dot(Nn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,i,s,r){yo.subVectors(e,t),Dr.subVectors(i,t),Mo.crossVectors(yo,Dr);let a=this.direction.dot(Mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);let c=o*this.direction.dot(Dr.crossVectors(ei,Dr));if(c<0)return null;let l=o*this.direction.dot(yo.cross(ei));if(l<0||c+l>a)return null;let h=-o*ei.dot(Mo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,a,o,c,l,h,d,u,p,g,b,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,d,u,p,g,b,m)}set(t,e,i,s,r,a,o,c,l,h,d,u,p,g,b,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=b,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*d,g=o*h,b=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=u-b*l,e[9]=-o*c,e[2]=b-u*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*d,g=l*h,b=l*d;e[0]=u+b*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=b+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*d,g=l*h,b=l*d;e[0]=u-b*o,e[4]=-a*d,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=b-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*d,g=o*h,b=o*d;e[0]=c*h,e[4]=g*l-p,e[8]=u*l+b,e[1]=c*d,e[5]=b*l+u,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,g=o*c,b=o*l;e[0]=c*h,e[4]=b-u*d,e[8]=g*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+g,e[10]=u-b*d}else if(t.order==="XZY"){let u=a*c,p=a*l,g=o*c,b=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+b,e[5]=a*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=o*h,e[10]=b*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,Yf)}lookAt(t,e,i){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ni.crossVectors(i,an),ni.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ni.crossVectors(i,an)),ni.normalize(),Ur.crossVectors(an,ni),s[0]=ni.x,s[4]=Ur.x,s[8]=an.x,s[1]=ni.y,s[5]=Ur.y,s[9]=an.y,s[2]=ni.z,s[6]=Ur.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],b=i[6],m=i[10],f=i[14],w=i[3],x=i[7],v=i[11],O=i[15],I=s[0],D=s[4],z=s[8],E=s[12],S=s[1],F=s[5],J=s[9],X=s[13],Q=s[2],rt=s[6],Z=s[10],st=s[14],tt=s[3],Rt=s[7],Ut=s[11],kt=s[15];return r[0]=a*I+o*S+c*Q+l*tt,r[4]=a*D+o*F+c*rt+l*Rt,r[8]=a*z+o*J+c*Z+l*Ut,r[12]=a*E+o*X+c*st+l*kt,r[1]=h*I+d*S+u*Q+p*tt,r[5]=h*D+d*F+u*rt+p*Rt,r[9]=h*z+d*J+u*Z+p*Ut,r[13]=h*E+d*X+u*st+p*kt,r[2]=g*I+b*S+m*Q+f*tt,r[6]=g*D+b*F+m*rt+f*Rt,r[10]=g*z+b*J+m*Z+f*Ut,r[14]=g*E+b*X+m*st+f*kt,r[3]=w*I+x*S+v*Q+O*tt,r[7]=w*D+x*F+v*rt+O*Rt,r[11]=w*z+x*J+v*Z+O*Ut,r[15]=w*E+x*X+v*st+O*kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],b=t[7],m=t[11],f=t[15];return g*(+r*c*d-s*l*d-r*o*u+i*l*u+s*o*p-i*c*p)+b*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*d-e*o*p-r*a*d+i*a*p+r*o*h-i*l*h)+f*(-s*o*h-e*c*d+e*o*u+s*a*d-i*a*u+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],b=t[13],m=t[14],f=t[15],w=d*m*l-b*u*l+b*c*p-o*m*p-d*c*f+o*u*f,x=g*u*l-h*m*l-g*c*p+a*m*p+h*c*f-a*u*f,v=h*b*l-g*d*l+g*o*p-a*b*p-h*o*f+a*d*f,O=g*d*c-h*b*c-g*o*u+a*b*u+h*o*m-a*d*m,I=e*w+i*x+s*v+r*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/I;return t[0]=w*D,t[1]=(b*u*r-d*m*r-b*s*p+i*m*p+d*s*f-i*u*f)*D,t[2]=(o*m*r-b*c*r+b*s*l-i*m*l-o*s*f+i*c*f)*D,t[3]=(d*c*r-o*u*r-d*s*l+i*u*l+o*s*p-i*c*p)*D,t[4]=x*D,t[5]=(h*m*r-g*u*r+g*s*p-e*m*p-h*s*f+e*u*f)*D,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*D,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*D,t[8]=v*D,t[9]=(g*d*r-h*b*r-g*i*p+e*b*p+h*i*f-e*d*f)*D,t[10]=(a*b*r-g*o*r+g*i*l-e*b*l-a*i*f+e*o*f)*D,t[11]=(h*o*r-a*d*r-h*i*l+e*d*l+a*i*p-e*o*p)*D,t[12]=O*D,t[13]=(h*b*s-g*d*s+g*i*u-e*b*u-h*i*m+e*d*m)*D,t[14]=(g*o*s-a*b*s-g*i*c+e*b*c+a*i*m-e*o*m)*D,t[15]=(a*d*s-h*o*s+h*i*c-e*d*c-a*i*u+e*o*u)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,g=r*d,b=a*h,m=a*d,f=o*d,w=c*l,x=c*h,v=c*d,O=i.x,I=i.y,D=i.z;return s[0]=(1-(b+f))*O,s[1]=(p+v)*O,s[2]=(g-x)*O,s[3]=0,s[4]=(p-v)*I,s[5]=(1-(u+f))*I,s[6]=(m+w)*I,s[7]=0,s[8]=(g+x)*D,s[9]=(m-w)*D,s[10]=(1-(u+b))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);let l=1/r,h=1/a,d=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Gn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,g;if(o===Gn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ua)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Gn){let c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*l,p=(i+s)*h,g,b;if(o===Gn)g=(a+r)*d,b=-2*d;else if(o===ua)g=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ss=new B,vn=new ge,Kf=new B(0,0,0),Yf=new B(1,1,1),ni=new B,Ur=new B,an=new B,Ch=new ge,Ph=new Sn,jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ch,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,Ih=new B,rs=new Sn,kn=new ge,Fr=new B,Xs=new B,Jf=new B,Zf=new Sn,Lh=new B(1,0,0),Dh=new B(0,1,0),Uh=new B(0,0,1),Fh={type:"added"},Qf={type:"removed"},as={type:"childadded",child:null},So={type:"childremoved",child:null},pn=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new jn,i=new Sn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(Lh,t)}rotateY(t){return this.rotateOnAxis(Dh,t)}rotateZ(t){return this.rotateOnAxis(Uh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lh,t)}translateY(t){return this.translateOnAxis(Dh,t)}translateZ(t){return this.translateOnAxis(Uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fr.copy(t):Fr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Xs,Fr,this.up):kn.lookAt(Fr,Xs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(kn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fh),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fh),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new B(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new B,On=new B,wo=new B,Bn=new B,os=new B,cs=new B,Nh=new B,Eo=new B,To=new B,Ao=new B,Ro=new we,Co=new we,Po=new we,ai=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yn.subVectors(s,e),On.subVectors(i,e),wo.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(On),c=yn.dot(wo),l=On.dot(On),h=On.dot(wo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,g=(a*h-o*c)*u;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ro.setScalar(0),Co.setScalar(0),Po.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,i),Po.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Po,r.z),a}static isFrontFacing(t,e,i,s){return yn.subVectors(i,e),On.subVectors(t,e),yn.cross(On).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),yn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,i),cs.subVectors(r,i),Eo.subVectors(t,i);let c=os.dot(Eo),l=cs.dot(Eo);if(c<=0&&l<=0)return e.copy(i);To.subVectors(t,s);let h=os.dot(To),d=cs.dot(To);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(os,a);Ao.subVectors(t,r);let p=os.dot(Ao),g=cs.dot(Ao);if(g>=0&&p<=g)return e.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(cs,o);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Nh.subVectors(r,s),o=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Nh,o);let f=1/(m+b+u);return a=b*f,o=u*f,e.copy(i).addScaledVector(os,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Io(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ce=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=yl(t,1),e=Ce(e,0,1),i=Ce(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Io(a,r,t+1/3),this.g=Io(a,r,t),this.b=Io(a,r,t-1/3)}return ue.toWorkingColorSpace(this,s),this}setStyle(t,e=un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let i=Vu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return ue.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ce(qe.r*255,0,255))*65536+Math.round(Ce(qe.g*255,0,255))*256+Math.round(Ce(qe.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(qe.copy(this),e);let i=qe.r,s=qe.g,r=qe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=un){ue.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,s=qe.b;return t!==un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Nr);let i=Qs(ii.h,Nr.h,e),s=Qs(ii.s,Nr.s,e),r=Qs(ii.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new ce;ce.NAMES=Vu;var tp=0,Fi=class extends Xn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Vi(),this.name="",this.blending=bs,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xo,this.blendDst=ir,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xo&&(i.blendSrc=this.blendSrc),this.blendDst!==ir&&(i.blendDst=this.blendDst),this.blendEquation!==Ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ma=class extends Fi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Eu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vn=ep();function ep(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function np(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Ce(n,-65504,65504),Vn.floatView[0]=n;let t=Vn.uint32View[0],e=t>>23&511;return Vn.baseTable[e]+((t&8388607)>>Vn.shiftTable[e])}function ip(n){let t=n>>10;return Vn.uint32View[0]=Vn.mantissaTable[Vn.offsetTable[t]+(n&1023)]+Vn.exponentTable[t],Vn.floatView[0]}var Gu={toHalfFloat:np,fromHalfFloat:ip},Ae=new B,kr=new Et,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_h,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ps(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_h&&(t.usage=this.usage),t}};var ga=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},sp=0,hn=new ge,Lo=new pn,ls=new B,on=new wn,js=new wn,Ne=new B,ze=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hu(t)?ba:ga)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,i){return hn.makeTranslation(t,e,i),this.applyMatrix4(hn),this}scale(t,e,i){return hn.makeScale(t,e,i),this.applyMatrix4(hn),this}lookAt(t){return Lo.lookAt(t),Lo.updateMatrix(),this.applyMatrix4(Lo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Te(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(on.min,js.min),on.expandByPoint(Ne),Ne.addVectors(on.max,js.max),on.expandByPoint(Ne)):(on.expandByPoint(js.min),on.expandByPoint(js.max))}on.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ne.fromBufferAttribute(o,l),c&&(ls.fromBufferAttribute(t,l),Ne.add(ls)),s=Math.max(s,i.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let z=0;z<i.count;z++)o[z]=new B,c[z]=new B;let l=new B,h=new B,d=new B,u=new Et,p=new Et,g=new Et,b=new B,m=new B;function f(z,E,S){l.fromBufferAttribute(i,z),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,S),u.fromBufferAttribute(r,z),p.fromBufferAttribute(r,E),g.fromBufferAttribute(r,S),h.sub(l),d.sub(l),p.sub(u),g.sub(u);let F=1/(p.x*g.y-g.x*p.y);isFinite(F)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(F),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(F),o[z].add(b),o[E].add(b),o[S].add(b),c[z].add(m),c[E].add(m),c[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let z=0,E=w.length;z<E;++z){let S=w[z],F=S.start,J=S.count;for(let X=F,Q=F+J;X<Q;X+=3)f(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let x=new B,v=new B,O=new B,I=new B;function D(z){O.fromBufferAttribute(s,z),I.copy(O);let E=o[z];x.copy(E),x.sub(O.multiplyScalar(O.dot(E))).normalize(),v.crossVectors(I,E);let F=v.dot(c[z])<0?-1:1;a.setXYZW(z,x.x,x.y,x.z,F)}for(let z=0,E=w.length;z<E;++z){let S=w[z],F=S.start,J=S.count;for(let X=F,Q=F+J;X<Q;X+=3)D(t.getX(X+0)),D(t.getX(X+1)),D(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),b=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,g=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*h;for(let f=0;f<h;f++)u[g++]=l[p++]}return new ye(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kh=new ge,wi=new Ui,Or=new hi,Oh=new B,Br=new B,zr=new B,Hr=new B,Do=new B,Vr=new B,Bh=new B,Gr=new B,ve=class extends pn{constructor(t=new ze,e=new ma){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Do.fromBufferAttribute(d,t),a?Vr.addScaledVector(Do,h):Vr.addScaledVector(Do.sub(e),h))}e.add(Vr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(Or.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Or,Oh)===null||wi.origin.distanceToSquared(Oh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),wi.copy(t.ray).applyMatrix4(kh),!(i.boundingBox!==null&&wi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,O=x;v<O;v+=3){let I=o.getX(v),D=o.getX(v+1),z=o.getX(v+2);s=Wr(this,f,t,i,l,h,d,I,D,z),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let w=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=Wr(this,a,t,i,l,h,d,w,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,b=u.length;g<b;g++){let m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,O=x;v<O;v+=3){let I=v,D=v+1,z=v+2;s=Wr(this,f,t,i,l,h,d,I,D,z),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let m=g,f=b;m<f;m+=3){let w=m,x=m+1,v=m+2;s=Wr(this,a,t,i,l,h,d,w,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rp(n,t,e,i,s,r,a,o){let c;if(t.side===Xe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===li,o),c===null)return null;Gr.copy(o),Gr.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:n}}function Wr(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Br),n.getVertexPosition(c,zr),n.getVertexPosition(l,Hr);let h=rp(n,t,e,i,Br,zr,Hr,Bh);if(h){let d=new B;ai.getBarycoord(Bh,Br,zr,Hr,d),s&&(h.uv=ai.getInterpolatedAttribute(s,o,c,l,d,new Et)),r&&(h.uv1=ai.getInterpolatedAttribute(r,o,c,l,d,new Et)),a&&(h.normal=ai.getInterpolatedAttribute(a,o,c,l,d,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};ai.getNormal(Br,zr,Hr,u.normal),h.face=u,h.barycoord=d}return h}var ui=class n extends ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(d,2));function g(b,m,f,w,x,v,O,I,D,z,E){let S=v/D,F=O/z,J=v/2,X=O/2,Q=I/2,rt=D+1,Z=z+1,st=0,tt=0,Rt=new B;for(let Ut=0;Ut<Z;Ut++){let kt=Ut*F-X;for(let $t=0;$t<rt;$t++){let re=$t*S-J;Rt[b]=re*w,Rt[m]=kt*x,Rt[f]=Q,l.push(Rt.x,Rt.y,Rt.z),Rt[b]=0,Rt[m]=0,Rt[f]=I>0?1:-1,h.push(Rt.x,Rt.y,Rt.z),d.push($t/D),d.push(1-Ut/z),st+=1}}for(let Ut=0;Ut<z;Ut++)for(let kt=0;kt<D;kt++){let $t=u+kt+rt*Ut,re=u+kt+rt*(Ut+1),ct=u+(kt+1)+rt*(Ut+1),St=u+(kt+1)+rt*Ut;c.push($t,re,St),c.push(re,ct,St),tt+=6}o.addGroup(p,tt,E),p+=tt,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ye(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function ap(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var op={clone:As,merge:Ye},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Re=class extends Fi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xa=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new B,zh=new Et,Hh=new Et,$e=class extends xa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(_s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,zh,Hh),e.subVectors(Hh,zh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_s*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,Dc=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new $e(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new $e(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new $e(hs,us,t,e);o.layers=this.layers,this.add(o);let c=new $e(hs,us,t,e);c.layers=this.layers,this.add(c);let l=new $e(hs,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},_a=class extends tn{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new _a(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Je}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Re({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:oi});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=Je),new Dc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Uo=new B,hp=new B,up=new ne,Mn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Uo.subVectors(i,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Uo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||up.getNormalMatrix(t),s=this.coplanarPoint(Uo).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new hi,qr=new B,va=class{constructor(t=new Mn,e=new Mn,i=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],b=s[10],m=s[11],f=s[12],w=s[13],x=s[14],v=s[15];if(i[0].setComponents(c-r,u-l,m-p,v-f).normalize(),i[1].setComponents(c+r,u+l,m+p,v+f).normalize(),i[2].setComponents(c+a,u+h,m+g,v+w).normalize(),i[3].setComponents(c-a,u-h,m-g,v-w).normalize(),i[4].setComponents(c-o,u-d,m-b,v-x).normalize(),e===Gn)i[5].setComponents(c+o,u+d,m+b,v+x).normalize();else if(e===ua)i[5].setComponents(o,d,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dp(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],b=d[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++u,d[u]=b)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let b=d[p];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var di=class n extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,p=[],g=[],b=[],m=[];for(let f=0;f<h;f++){let w=f*u-a;for(let x=0;x<l;x++){let v=x*d-r;g.push(v,-w,0),b.push(0,0,1),m.push(x/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let x=w+l*f,v=w+l*(f+1),O=w+1+l*(f+1),I=w+1+l*f;p.push(x,v,I),p.push(v,O,I)}this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(b,3)),this.setAttribute("uv",new Te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pp=`#ifdef USE_ALPHAHASH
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
#endif`,mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tp=`#ifdef USE_IRIDESCENCE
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
#endif`,Ap=`#ifdef USE_BUMPMAP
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Np=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,kp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Op=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,rm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,um=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,km=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,$m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Jm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ng=`#define STANDARD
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
}`,kg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Og=`#define TOON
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
}`,Bg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zg=`uniform float size;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Gg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:fp,alphahash_pars_fragment:pp,alphamap_fragment:mp,alphamap_pars_fragment:gp,alphatest_fragment:bp,alphatest_pars_fragment:xp,aomap_fragment:_p,aomap_pars_fragment:vp,batching_pars_vertex:yp,batching_vertex:Mp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:Ep,iridescence_fragment:Tp,bumpmap_pars_fragment:Ap,clipping_planes_fragment:Rp,clipping_planes_pars_fragment:Cp,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Ip,color_fragment:Lp,color_pars_fragment:Dp,color_pars_vertex:Up,color_vertex:Fp,common:Np,cube_uv_reflection_fragment:kp,defaultnormal_vertex:Op,displacementmap_pars_vertex:Bp,displacementmap_vertex:zp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Vp,colorspace_fragment:Gp,colorspace_pars_fragment:Wp,envmap_fragment:qp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:jp,envmap_pars_vertex:Kp,envmap_physical_pars_fragment:rm,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Jp,fog_fragment:Zp,fog_pars_fragment:Qp,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:am,lights_toon_pars_fragment:om,lights_phong_fragment:cm,lights_phong_pars_fragment:lm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:dm,lights_fragment_maps:fm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:xm,map_fragment:_m,map_pars_fragment:vm,map_particle_fragment:ym,map_particle_pars_fragment:Mm,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Em,morphcolor_vertex:Tm,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Nm,clearcoat_normal_fragment_maps:km,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:Hm,premultiplied_alpha_fragment:Vm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:qm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:jm,shadowmap_pars_fragment:Km,shadowmap_pars_vertex:Ym,shadowmap_vertex:$m,shadowmask_pars_fragment:Jm,skinbase_vertex:Zm,skinning_pars_vertex:Qm,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:cg,uv_pars_vertex:lg,uv_vertex:hg,worldpos_vertex:ug,background_vert:dg,background_frag:fg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:bg,depth_vert:xg,depth_frag:_g,distanceRGBA_vert:vg,distanceRGBA_frag:yg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:wg,linedashed_frag:Eg,meshbasic_vert:Tg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Ng,meshphysical_frag:kg,meshtoon_vert:Og,meshtoon_frag:Bg,points_vert:zg,points_frag:Hg,shadow_vert:Vg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:qg},Pt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Cn={basic:{uniforms:Ye([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ye([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ye([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ye([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ye([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ce(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ye([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ye([Pt.points,Pt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ye([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ye([Pt.common,Pt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ye([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ye([Pt.sprite,Pt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ye([Pt.common,Pt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ye([Pt.lights,Pt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Cn.physical={uniforms:Ye([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Xr={r:0,b:0,g:0},Ti=new jn,Xg=new ge;function jg(n,t,e,i,s,r,a){let o=new ce(0),c=r===!0?0:1,l,h,d=null,u=0,p=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function b(w){let x=!1,v=g(w);v===null?f(o,c):v&&v.isColor&&(f(v,1),x=!0);let O=n.xr.getEnvironmentBlendMode();O==="additive"?i.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,x){let v=g(x);v&&(v.isCubeTexture||v.mapping===za)?(h===void 0&&(h=new ve(new ui(1,1,1),new Re({name:"BackgroundCubeMaterial",uniforms:As(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(x.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Ti)),h.material.toneMapped=ue.getTransfer(v.colorSpace)!==me,(d!==v||u!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,p=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ve(new di(2,2),new Re({name:"BackgroundMaterial",uniforms:As(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ue.getTransfer(v.colorSpace)!==me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,p=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,x){w.getRGB(Xr,Wu(n)),i.buffers.color.setClear(Xr.r,Xr.g,Xr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(w,x=1){o.set(w),c=x,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:b,addToRenderList:m}}function Kg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(S,F,J,X,Q){let rt=!1,Z=d(X,J,F);r!==Z&&(r=Z,l(r.object)),rt=p(S,X,J,Q),rt&&g(S,X,J,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,v(S,F,J,X),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function d(S,F,J){let X=J.wireframe===!0,Q=i[S.id];Q===void 0&&(Q={},i[S.id]=Q);let rt=Q[F.id];rt===void 0&&(rt={},Q[F.id]=rt);let Z=rt[X];return Z===void 0&&(Z=u(c()),rt[X]=Z),Z}function u(S){let F=[],J=[],X=[];for(let Q=0;Q<e;Q++)F[Q]=0,J[Q]=0,X[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:J,attributeDivisors:X,object:S,attributes:{},index:null}}function p(S,F,J,X){let Q=r.attributes,rt=F.attributes,Z=0,st=J.getAttributes();for(let tt in st)if(st[tt].location>=0){let Ut=Q[tt],kt=rt[tt];if(kt===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(kt=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(kt=S.instanceColor)),Ut===void 0||Ut.attribute!==kt||kt&&Ut.data!==kt.data)return!0;Z++}return r.attributesNum!==Z||r.index!==X}function g(S,F,J,X){let Q={},rt=F.attributes,Z=0,st=J.getAttributes();for(let tt in st)if(st[tt].location>=0){let Ut=rt[tt];Ut===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(Ut=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(Ut=S.instanceColor));let kt={};kt.attribute=Ut,Ut&&Ut.data&&(kt.data=Ut.data),Q[tt]=kt,Z++}r.attributes=Q,r.attributesNum=Z,r.index=X}function b(){let S=r.newAttributes;for(let F=0,J=S.length;F<J;F++)S[F]=0}function m(S){f(S,0)}function f(S,F){let J=r.newAttributes,X=r.enabledAttributes,Q=r.attributeDivisors;J[S]=1,X[S]===0&&(n.enableVertexAttribArray(S),X[S]=1),Q[S]!==F&&(n.vertexAttribDivisor(S,F),Q[S]=F)}function w(){let S=r.newAttributes,F=r.enabledAttributes;for(let J=0,X=F.length;J<X;J++)F[J]!==S[J]&&(n.disableVertexAttribArray(J),F[J]=0)}function x(S,F,J,X,Q,rt,Z){Z===!0?n.vertexAttribIPointer(S,F,J,Q,rt):n.vertexAttribPointer(S,F,J,X,Q,rt)}function v(S,F,J,X){b();let Q=X.attributes,rt=J.getAttributes(),Z=F.defaultAttributeValues;for(let st in rt){let tt=rt[st];if(tt.location>=0){let Rt=Q[st];if(Rt===void 0&&(st==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),st==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),Rt!==void 0){let Ut=Rt.normalized,kt=Rt.itemSize,$t=t.get(Rt);if($t===void 0)continue;let re=$t.buffer,ct=$t.type,St=$t.bytesPerElement,Ot=ct===n.INT||ct===n.UNSIGNED_INT||Rt.gpuType===ml;if(Rt.isInterleavedBufferAttribute){let yt=Rt.data,Nt=yt.stride,Kt=Rt.offset;if(yt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<tt.locationSize;Ht++)f(tt.location+Ht,yt.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Ht=0;Ht<tt.locationSize;Ht++)m(tt.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Ht=0;Ht<tt.locationSize;Ht++)x(tt.location+Ht,kt/tt.locationSize,ct,Ut,Nt*St,(Kt+kt/tt.locationSize*Ht)*St,Ot)}else{if(Rt.isInstancedBufferAttribute){for(let yt=0;yt<tt.locationSize;yt++)f(tt.location+yt,Rt.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let yt=0;yt<tt.locationSize;yt++)m(tt.location+yt);n.bindBuffer(n.ARRAY_BUFFER,re);for(let yt=0;yt<tt.locationSize;yt++)x(tt.location+yt,kt/tt.locationSize,ct,Ut,kt*St,kt/tt.locationSize*yt*St,Ot)}}else if(Z!==void 0){let Ut=Z[st];if(Ut!==void 0)switch(Ut.length){case 2:n.vertexAttrib2fv(tt.location,Ut);break;case 3:n.vertexAttrib3fv(tt.location,Ut);break;case 4:n.vertexAttrib4fv(tt.location,Ut);break;default:n.vertexAttrib1fv(tt.location,Ut)}}}}w()}function O(){z();for(let S in i){let F=i[S];for(let J in F){let X=F[J];for(let Q in X)h(X[Q].object),delete X[Q];delete F[J]}delete i[S]}}function I(S){if(i[S.id]===void 0)return;let F=i[S.id];for(let J in F){let X=F[J];for(let Q in X)h(X[Q].object),delete X[Q];delete F[J]}delete i[S.id]}function D(S){for(let F in i){let J=i[F];if(J[S.id]===void 0)continue;let X=J[S.id];for(let Q in X)h(X[Q].object),delete X[Q];delete J[S.id]}}function z(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:m,disableUnusedAttributes:w}}function Yg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,i,1)}function c(l,h,d,u){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let g=0;for(let b=0;b<d;b++)g+=h[b]*u[b];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function $g(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==Ze&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let z=D===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==qn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==dn&&!z)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:O,maxSamples:I}}function Jg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Mn,o=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:i,x=w*4,v=f.clippingState||null;c.value=v,v=h(g,u,x,p);for(let O=0;O!==x;++O)v[O]=e[O];f.clippingState=v,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=c.value,g!==!0||m===null){let f=p+b*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==b;++x,v+=4)a.copy(d[x]).applyMatrix4(w,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}function Zg(n){let t=new WeakMap;function e(a,o){return o===tc?a.mapping=Ss:o===ec&&(a.mapping=ws),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===tc||o===ec)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Uc(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var cr=class extends xa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,Vh=[.125,.215,.35,.446,.526,.582],Pi=20,Fo=new cr,Gh=new ce,No=null,ko=0,Oo=0,Bo=!1,Ri=(1+Math.sqrt(5))/2,ds=1/Ri,Wh=[new B(-Ri,ds,0),new B(Ri,ds,0),new B(-ds,0,Ri),new B(ds,0,Ri),new B(0,Ri,-ds),new B(0,Ri,ds),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],ya=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){No=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(No,ko,Oo),this._renderer.xr.enabled=Bo,t.scissorTest=!1,jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),No=this._renderer.getRenderTarget(),ko=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Je,minFilter:Je,generateMipmaps:!1,type:Hi,format:Ze,colorSpace:fi,depthBuffer:!1},s=qh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=tb(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Fo)}_sceneToCubeUV(t,e,i,s){let o=new $e(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Gh),h.toneMapping=ci,h.autoClear=!1;let p=new ma({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new ve(new ui,p),b=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,b=!0):(p.color.copy(Gh),b=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let x=this._cubeSize;jr(s,w*x,f>2?x:0,x,x),h.setRenderTarget(s),b&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;jr(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Fo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wh[(s-r-1)%Wh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ve(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),b=r/g,m=isFinite(r)?1+Math.floor(h*b):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let f=[],w=0;for(let D=0;D<Pi;++D){let z=D/b,E=Math.exp(-z*z/2);f.push(E),D===0?w+=E:D<m&&(w+=2*E)}for(let D=0;D<f.length;D++)f[D]=f[D]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;let v=this._sizeLods[s],O=3*v*(s>x-ms?s-x+ms:0),I=4*(this._cubeSize-v);jr(e,O,I,3*v,2*v),c.setRenderTarget(e),c.render(d,Fo)}};function Qg(n){let t=[],e=[],i=[],s=n,r=n-ms+1+Vh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-ms?c=Vh[a-n+ms-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,b=3,m=2,f=1,w=new Float32Array(b*g*p),x=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let I=0;I<p;I++){let D=I%3*2/3-1,z=I>2?0:-1,E=[D,z,0,D+2/3,z,0,D+2/3,z+1,0,D,z,0,D+2/3,z+1,0,D,z+1,0];w.set(E,b*g*I),x.set(u,m*g*I);let S=[I,I,I,I,I,I];v.set(S,f*g*I)}let O=new ze;O.setAttribute("position",new ye(w,b)),O.setAttribute("uv",new ye(x,m)),O.setAttribute("faceIndex",new ye(v,f)),t.push(O),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qh(n,t,e){let i=new fn(n,t,e);return i.texture.mapping=za,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function tb(n,t,e){let i=new Float32Array(Pi),s=new B(0,1,0);return new Re({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Xh(){return new Re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function jh(){return new Re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ml(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eb(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===tc||c===ec,h=c===Ss||c===ws;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ya(n)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ya(n)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function nb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ib(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let b=u.morphAttributes[g];for(let m=0,f=b.length;m<f;m++)t.remove(b[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let b=p[g];for(let m=0,f=b.length;m<f;m++)t.update(b[m],n.ARRAY_BUFFER)}}function l(d){let u=[],p=d.index,g=d.attributes.position,b=0;if(p!==null){let w=p.array;b=p.version;for(let x=0,v=w.length;x<v;x+=3){let O=w[x+0],I=w[x+1],D=w[x+2];u.push(O,I,I,D,D,O)}}else if(g!==void 0){let w=g.array;b=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){let O=x+0,I=x+1,D=x+2;u.push(O,I,I,D,D,O)}}else return;let m=new(Hu(u)?ba:ga)(u,1);m.version=b;let f=r.get(d);f&&t.remove(f),r.set(d,m)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function sb(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){n.drawElements(i,p,r,u*a),e.update(p,i,1)}function l(u,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,u*a,g),e.update(p,i,g))}function h(u,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,i,1)}function d(u,p,g,b){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)l(u[f]/a,p[f],b[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,b,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*b[w];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function rb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ab(n,t,e){let i=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let E=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),b===!0&&(x=3);let v=o.attributes.position.count*x,O=1;v>t.maxTextureSize&&(O=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let I=new Float32Array(v*O*4*d),D=new pa(I,v,O,d);D.type=dn,D.needsUpdate=!0;let z=x*4;for(let S=0;S<d;S++){let F=m[S],J=f[S],X=w[S],Q=v*O*4*S;for(let rt=0;rt<F.count;rt++){let Z=rt*z;p===!0&&(s.fromBufferAttribute(F,rt),I[Q+Z+0]=s.x,I[Q+Z+1]=s.y,I[Q+Z+2]=s.z,I[Q+Z+3]=0),g===!0&&(s.fromBufferAttribute(J,rt),I[Q+Z+4]=s.x,I[Q+Z+5]=s.y,I[Q+Z+6]=s.z,I[Q+Z+7]=0),b===!0&&(s.fromBufferAttribute(X,rt),I[Q+Z+8]=s.x,I[Q+Z+9]=s.y,I[Q+Z+10]=s.z,I[Q+Z+11]=X.itemSize===4?s.w:1)}}u={count:d,texture:D,size:new Et(v,O)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function ob(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ma=class extends tn{constructor(t,e,i,s,r,a,o,c,l,h=xs){if(h!==xs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===xs&&(i=Di),i===void 0&&h===Ts&&(i=Es),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Be,this.minFilter=c!==void 0?c:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xu=new tn,Kh=new Ma(1,1),ju=new pa,Ku=new ar,Yu=new _a,Yh=[],$h=[],Jh=new Float32Array(16),Zh=new Float32Array(9),Qh=new Float32Array(4);function Ls(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Yh[s];if(r===void 0&&(r=new Float32Array(s),Yh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ie(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Va(n,t){let e=$h[t];e===void 0&&(e=new Int32Array(t),$h[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Ie(e,t)}}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Ie(e,t)}}function ub(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Ie(e,t)}}function db(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;Qh.set(i),n.uniformMatrix2fv(this.addr,!1,Qh),Ie(e,i)}}function fb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;Zh.set(i),n.uniformMatrix3fv(this.addr,!1,Zh),Ie(e,i)}}function pb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,i))return;Jh.set(i),n.uniformMatrix4fv(this.addr,!1,Jh),Ie(e,i)}}function mb(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function gb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Ie(e,t)}}function bb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Ie(e,t)}}function xb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Ie(e,t)}}function _b(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Ie(e,t)}}function yb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Ie(e,t)}}function Mb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Ie(e,t)}}function Sb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Kh.compareFunction=Bu,r=Kh):r=Xu,e.setTexture2D(t||r,s)}function wb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ku,s)}function Eb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Yu,s)}function Tb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ju,s)}function Ab(n){switch(n){case 5126:return cb;case 35664:return lb;case 35665:return hb;case 35666:return ub;case 35674:return db;case 35675:return fb;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return bb;case 35669:case 35673:return xb;case 5125:return _b;case 36294:return vb;case 36295:return yb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Tb}}function Rb(n,t){n.uniform1fv(this.addr,t)}function Cb(n,t){let e=Ls(t,this.size,2);n.uniform2fv(this.addr,e)}function Pb(n,t){let e=Ls(t,this.size,3);n.uniform3fv(this.addr,e)}function Ib(n,t){let e=Ls(t,this.size,4);n.uniform4fv(this.addr,e)}function Lb(n,t){let e=Ls(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Db(n,t){let e=Ls(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ub(n,t){let e=Ls(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fb(n,t){n.uniform1iv(this.addr,t)}function Nb(n,t){n.uniform2iv(this.addr,t)}function kb(n,t){n.uniform3iv(this.addr,t)}function Ob(n,t){n.uniform4iv(this.addr,t)}function Bb(n,t){n.uniform1uiv(this.addr,t)}function zb(n,t){n.uniform2uiv(this.addr,t)}function Hb(n,t){n.uniform3uiv(this.addr,t)}function Vb(n,t){n.uniform4uiv(this.addr,t)}function Gb(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Xu,r[a])}function Wb(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ku,r[a])}function qb(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Yu,r[a])}function Xb(n,t,e){let i=this.cache,s=t.length,r=Va(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ju,r[a])}function jb(n){switch(n){case 5126:return Rb;case 35664:return Cb;case 35665:return Pb;case 35666:return Ib;case 35674:return Lb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return Fb;case 35667:case 35671:return Nb;case 35668:case 35672:return kb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return zb;case 36295:return Hb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Xb}}var Fc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ab(e.type)}},Nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jb(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},zo=/(\w+)(\])?(\[|\.)?/g;function tu(n,t){n.seq.push(t),n.map[t.id]=t}function Kb(n,t,e){let i=n.name,s=i.length;for(zo.lastIndex=0;;){let r=zo.exec(i),a=zo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){tu(e,l===void 0?new Fc(o,n,t):new Nc(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new kc(o),tu(e,d)),e=d}}}var ys=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Kb(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function eu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yb=37297,$b=0;function Jb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nu=new ne;function Zb(n){ue._getMatrix(nu,ue.workingColorSpace,n);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Ha:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function iu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jb(n.getShaderSource(t),a)}else return s}function Qb(n,t){let e=Zb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t0(n,t){let e;switch(t){case af:e="Linear";break;case of:e="Reinhard";break;case cf:e="Cineon";break;case lf:e="ACESFilmic";break;case uf:e="AgX";break;case df:e="Neutral";break;case hf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kr=new B;function e0(){ue.getLuminanceCoefficients(Kr);let n=Kr.x.toFixed(4),t=Kr.y.toFixed(4),e=Kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function i0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Zs(n){return n!==""}function su(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(r0,o0)}var a0=new Map;function o0(n,t){let e=ie[t];if(e===void 0){let i=a0.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}var c0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function au(n){return n.replace(c0,l0)}function l0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ou(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===zd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function f0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eu:t="ENVMAP_BLENDING_MULTIPLY";break;case sf:t="ENVMAP_BLENDING_MIX";break;case rf:t="ENVMAP_BLENDING_ADD";break}return t}function p0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function m0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=h0(e),l=u0(e),h=d0(e),d=f0(e),u=p0(e),p=n0(e),g=i0(r),b=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),f.length>0&&(f+=`
`)):(m=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),f=[ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?ie.tonemapping_pars_fragment:"",e.toneMapping!==ci?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Qb("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),a=Oc(a),a=su(a,e),a=ru(a,e),o=Oc(o),o=su(o,e),o=ru(o,e),a=au(a),o=au(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=w+m+a,v=w+f+o,O=eu(s,s.VERTEX_SHADER,x),I=eu(s,s.FRAGMENT_SHADER,v);s.attachShader(b,O),s.attachShader(b,I),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function D(F){if(n.debug.checkShaderErrors){let J=s.getProgramInfoLog(b).trim(),X=s.getShaderInfoLog(O).trim(),Q=s.getShaderInfoLog(I).trim(),rt=!0,Z=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(rt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,O,I);else{let st=iu(s,O,"vertex"),tt=iu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+J+`
`+st+`
`+tt)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(X===""||Q==="")&&(Z=!1);Z&&(F.diagnostics={runnable:rt,programLog:J,vertexShader:{log:X,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(O),s.deleteShader(I),z=new ys(s,b),E=s0(s,b)}let z;this.getUniforms=function(){return z===void 0&&D(this),z};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(b,Yb)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$b++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=O,this.fragmentShader=I,this}var g0=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zc(t),e.set(t,i)),i}},zc=class{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}};function b0(n,t,e,i,s,r,a){let o=new or,c=new Bc,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,S,F,J,X){let Q=J.fog,rt=X.geometry,Z=E.isMeshStandardMaterial?J.environment:null,st=(E.isMeshStandardMaterial?e:t).get(E.envMap||Z),tt=st&&st.mapping===za?st.image.height:null,Rt=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let Ut=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,kt=Ut!==void 0?Ut.length:0,$t=0;rt.morphAttributes.position!==void 0&&($t=1),rt.morphAttributes.normal!==void 0&&($t=2),rt.morphAttributes.color!==void 0&&($t=3);let re,ct,St,Ot;if(Rt){let Zt=Cn[Rt];re=Zt.vertexShader,ct=Zt.fragmentShader}else re=E.vertexShader,ct=E.fragmentShader,c.update(E),St=c.getVertexShaderID(E),Ot=c.getFragmentShaderID(E);let yt=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),Kt=X.isInstancedMesh===!0,Ht=X.isBatchedMesh===!0,Yt=!!E.map,et=!!E.matcap,ht=!!st,R=!!E.aoMap,Wt=!!E.lightMap,pt=!!E.bumpMap,Ft=!!E.normalMap,Tt=!!E.displacementMap,Bt=!!E.emissiveMap,It=!!E.metalnessMap,T=!!E.roughnessMap,M=E.anisotropy>0,W=E.clearcoat>0,at=E.dispersion>0,_=E.iridescence>0,A=E.sheen>0,U=E.transmission>0,L=M&&!!E.anisotropyMap,$=W&&!!E.clearcoatMap,lt=W&&!!E.clearcoatNormalMap,q=W&&!!E.clearcoatRoughnessMap,it=_&&!!E.iridescenceMap,xt=_&&!!E.iridescenceThicknessMap,ft=A&&!!E.sheenColorMap,ut=A&&!!E.sheenRoughnessMap,gt=!!E.specularMap,K=!!E.specularColorMap,Ct=!!E.specularIntensityMap,C=U&&!!E.transmissionMap,j=U&&!!E.thicknessMap,V=!!E.gradientMap,Y=!!E.alphaMap,Mt=E.alphaTest>0,_t=!!E.alphaHash,Vt=!!E.extensions,Qt=ci;E.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(Qt=n.toneMapping);let de={shaderID:Rt,shaderType:E.type,shaderName:E.name,vertexShader:re,fragmentShader:ct,defines:E.defines,customVertexShaderID:St,customFragmentShaderID:Ot,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Ht,batchingColor:Ht&&X._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&X.instanceColor!==null,instancingMorph:Kt&&X.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:yt===null?n.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:fi,alphaToCoverage:!!E.alphaToCoverage,map:Yt,matcap:et,envMap:ht,envMapMode:ht&&st.mapping,envMapCubeUVHeight:tt,aoMap:R,lightMap:Wt,bumpMap:pt,normalMap:Ft,displacementMap:u&&Tt,emissiveMap:Bt,normalMapObjectSpace:Ft&&E.normalMapType===bf,normalMapTangentSpace:Ft&&E.normalMapType===gf,metalnessMap:It,roughnessMap:T,anisotropy:M,anisotropyMap:L,clearcoat:W,clearcoatMap:$,clearcoatNormalMap:lt,clearcoatRoughnessMap:q,dispersion:at,iridescence:_,iridescenceMap:it,iridescenceThicknessMap:xt,sheen:A,sheenColorMap:ft,sheenRoughnessMap:ut,specularMap:gt,specularColorMap:K,specularIntensityMap:Ct,transmission:U,transmissionMap:C,thicknessMap:j,gradientMap:V,opaque:E.transparent===!1&&E.blending===bs&&E.alphaToCoverage===!1,alphaMap:Y,alphaTest:Mt,alphaHash:_t,combine:E.combine,mapUv:Yt&&b(E.map.channel),aoMapUv:R&&b(E.aoMap.channel),lightMapUv:Wt&&b(E.lightMap.channel),bumpMapUv:pt&&b(E.bumpMap.channel),normalMapUv:Ft&&b(E.normalMap.channel),displacementMapUv:Tt&&b(E.displacementMap.channel),emissiveMapUv:Bt&&b(E.emissiveMap.channel),metalnessMapUv:It&&b(E.metalnessMap.channel),roughnessMapUv:T&&b(E.roughnessMap.channel),anisotropyMapUv:L&&b(E.anisotropyMap.channel),clearcoatMapUv:$&&b(E.clearcoatMap.channel),clearcoatNormalMapUv:lt&&b(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&b(E.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&b(E.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&b(E.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&b(E.sheenColorMap.channel),sheenRoughnessMapUv:ut&&b(E.sheenRoughnessMap.channel),specularMapUv:gt&&b(E.specularMap.channel),specularColorMapUv:K&&b(E.specularColorMap.channel),specularIntensityMapUv:Ct&&b(E.specularIntensityMap.channel),transmissionMapUv:C&&b(E.transmissionMap.channel),thicknessMapUv:j&&b(E.thicknessMap.channel),alphaMapUv:Y&&b(E.alphaMap.channel),vertexTangents:!!rt.attributes.tangent&&(Ft||M),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!rt.attributes.uv&&(Yt||Y),fog:!!Q,useFog:E.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Nt,skinning:X.isSkinnedMesh===!0,morphTargets:rt.morphAttributes.position!==void 0,morphNormals:rt.morphAttributes.normal!==void 0,morphColors:rt.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:$t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qt,decodeVideoTexture:Yt&&E.map.isVideoTexture===!0&&ue.getTransfer(E.map.colorSpace)===me,decodeVideoTextureEmissive:Bt&&E.emissiveMap.isVideoTexture===!0&&ue.getTransfer(E.emissiveMap.colorSpace)===me,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Hn,flipSided:E.side===Xe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Vt&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&E.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let F in E.defines)S.push(F),S.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(w(S,E),x(S,E),S.push(n.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function w(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function x(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){let S=g[E.type],F;if(S){let J=Cn[S];F=op.clone(J.uniforms)}else F=E.uniforms;return F}function O(E,S){let F;for(let J=0,X=h.length;J<X;J++){let Q=h[J];if(Q.cacheKey===S){F=Q,++F.usedTimes;break}}return F===void 0&&(F=new m0(n,S,E,r),h.push(F)),F}function I(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function D(E){c.remove(E)}function z(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:O,releaseProgram:I,releaseShaderCache:D,programs:h,dispose:z}}function x0(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function _0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function lu(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,p,g,b,m){let f=n[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:b,group:m},n[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=b,f.group=m),t++,f}function o(d,u,p,g,b,m){let f=a(d,u,p,g,b,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(d,u,p,g,b,m){let f=a(d,u,p,g,b,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||_0),i.length>1&&i.sort(u||cu),s.length>1&&s.sort(u||cu)}function h(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function v0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new lu,n.set(i,[a])):s>=r.length?(a=new lu,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function y0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ce};break;case"SpotLight":e={position:new B,direction:new B,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function M0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var S0=0;function w0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function E0(n){let t=new y0,e=M0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new ge,a=new ge;function o(l){let h=0,d=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let p=0,g=0,b=0,m=0,f=0,w=0,x=0,v=0,O=0,I=0,D=0;l.sort(w0);for(let E=0,S=l.length;E<S;E++){let F=l[E],J=F.color,X=F.intensity,Q=F.distance,rt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=J.r*X,d+=J.g*X,u+=J.b*X;else if(F.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(F.sh.coefficients[Z],X);D++}else if(F.isDirectionalLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let st=F.shadow,tt=e.get(F);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,i.directionalShadow[p]=tt,i.directionalShadowMap[p]=rt,i.directionalShadowMatrix[p]=F.shadow.matrix,w++}i.directional[p]=Z,p++}else if(F.isSpotLight){let Z=t.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy(J).multiplyScalar(X),Z.distance=Q,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,i.spot[b]=Z;let st=F.shadow;if(F.map&&(i.spotLightMap[O]=F.map,O++,st.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[b]=st.matrix,F.castShadow){let tt=e.get(F);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,i.spotShadow[b]=tt,i.spotShadowMap[b]=rt,v++}b++}else if(F.isRectAreaLight){let Z=t.get(F);Z.color.copy(J).multiplyScalar(X),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),i.rectArea[m]=Z,m++}else if(F.isPointLight){let Z=t.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){let st=F.shadow,tt=e.get(F);tt.shadowIntensity=st.intensity,tt.shadowBias=st.bias,tt.shadowNormalBias=st.normalBias,tt.shadowRadius=st.radius,tt.shadowMapSize=st.mapSize,tt.shadowCameraNear=st.camera.near,tt.shadowCameraFar=st.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=rt,i.pointShadowMatrix[g]=F.shadow.matrix,x++}i.point[g]=Z,g++}else if(F.isHemisphereLight){let Z=t.get(F);Z.skyColor.copy(F.color).multiplyScalar(X),Z.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[f]=Z,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pt.LTC_FLOAT_1,i.rectAreaLTC2=Pt.LTC_FLOAT_2):(i.rectAreaLTC1=Pt.LTC_HALF_1,i.rectAreaLTC2=Pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let z=i.hash;(z.directionalLength!==p||z.pointLength!==g||z.spotLength!==b||z.rectAreaLength!==m||z.hemiLength!==f||z.numDirectionalShadows!==w||z.numPointShadows!==x||z.numSpotShadows!==v||z.numSpotMaps!==O||z.numLightProbes!==D)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+O-I,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=D,z.directionalLength=p,z.pointLength=g,z.spotLength=b,z.rectAreaLength=m,z.hemiLength=f,z.numDirectionalShadows=w,z.numPointShadows=x,z.numSpotShadows=v,z.numSpotMaps=O,z.numLightProbes=D,i.version=S0++)}function c(l,h){let d=0,u=0,p=0,g=0,b=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let x=l[f];if(x.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(x.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){let v=i.hemi[b];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),b++}}}return{setup:o,setupView:c,state:i}}function hu(n){let t=new E0(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function T0(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hu(n),t.set(s,[o])):r>=a.length?(o=new hu(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hc=class extends Fi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vc=class extends Fi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function C0(n,t,e){let i=new va,s=new Et,r=new Et,a=new we,o=new Hc({depthPacking:mf}),c=new Vc,l={},h=e.maxTextureSize,d={[li]:Xe,[Xe]:li,[Hn]:Hn},u=new Re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:A0,fragmentShader:R0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new ve(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let f=this.type;this.render=function(I,D,z){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let E=n.getRenderTarget(),S=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),J=n.state;J.setBlending(oi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let X=f!==zn&&this.type===zn,Q=f===zn&&this.type!==zn;for(let rt=0,Z=I.length;rt<Z;rt++){let st=I[rt],tt=st.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let Rt=tt.getFrameExtents();if(s.multiply(Rt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Rt.x),s.x=r.x*Rt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Rt.y),s.y=r.y*Rt.y,tt.mapSize.y=r.y)),tt.map===null||X===!0||Q===!0){let kt=this.type!==zn?{minFilter:Be,magFilter:Be}:{};tt.map!==null&&tt.map.dispose(),tt.map=new fn(s.x,s.y,kt),tt.map.texture.name=st.name+".shadowMap",tt.camera.updateProjectionMatrix()}n.setRenderTarget(tt.map),n.clear();let Ut=tt.getViewportCount();for(let kt=0;kt<Ut;kt++){let $t=tt.getViewport(kt);a.set(r.x*$t.x,r.y*$t.y,r.x*$t.z,r.y*$t.w),J.viewport(a),tt.updateMatrices(st,kt),i=tt.getFrustum(),v(D,z,tt.camera,st,this.type)}tt.isPointLightShadow!==!0&&this.type===zn&&w(tt,z),tt.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(E,S,F)};function w(I,D){let z=t.update(b);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new fn(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(D,null,z,u,b,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(D,null,z,p,b,null)}function x(I,D,z,E){let S=null,F=z.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)S=F;else if(S=z.isPointLight===!0?c:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let J=S.uuid,X=D.uuid,Q=l[J];Q===void 0&&(Q={},l[J]=Q);let rt=Q[X];rt===void 0&&(rt=S.clone(),Q[X]=rt,D.addEventListener("dispose",O)),S=rt}if(S.visible=D.visible,S.wireframe=D.wireframe,E===zn?S.side=D.shadowSide!==null?D.shadowSide:D.side:S.side=D.shadowSide!==null?D.shadowSide:d[D.side],S.alphaMap=D.alphaMap,S.alphaTest=D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,z.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let J=n.properties.get(S);J.light=z}return S}function v(I,D,z,E,S){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&S===zn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld);let X=t.update(I),Q=I.material;if(Array.isArray(Q)){let rt=X.groups;for(let Z=0,st=rt.length;Z<st;Z++){let tt=rt[Z],Rt=Q[tt.materialIndex];if(Rt&&Rt.visible){let Ut=x(I,Rt,E,S);I.onBeforeShadow(n,I,D,z,X,Ut,tt),n.renderBufferDirect(z,null,X,Ut,I,tt),I.onAfterShadow(n,I,D,z,X,Ut,tt)}}}else if(Q.visible){let rt=x(I,Q,E,S);I.onBeforeShadow(n,I,D,z,X,rt,null),n.renderBufferDirect(z,null,X,rt,I,null),I.onAfterShadow(n,I,D,z,X,rt,null)}}let J=I.children;for(let X=0,Q=J.length;X<Q;X++)v(J[X],D,z,E,S)}function O(I){I.target.removeEventListener("dispose",O);for(let z in l){let E=l[z],S=I.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var P0={[jo]:Ko,[Yo]:Zo,[$o]:Qo,[Ms]:Jo,[Ko]:jo,[Zo]:Yo,[Qo]:$o,[Jo]:Ms};function I0(n,t){function e(){let C=!1,j=new we,V=null,Y=new we(0,0,0,0);return{setMask:function(Mt){V!==Mt&&!C&&(n.colorMask(Mt,Mt,Mt,Mt),V=Mt)},setLocked:function(Mt){C=Mt},setClear:function(Mt,_t,Vt,Qt,de){de===!0&&(Mt*=Qt,_t*=Qt,Vt*=Qt),j.set(Mt,_t,Vt,Qt),Y.equals(j)===!1&&(n.clearColor(Mt,_t,Vt,Qt),Y.copy(j))},reset:function(){C=!1,V=null,Y.set(-1,0,0,0)}}}function i(){let C=!1,j=!1,V=null,Y=null,Mt=null;return{setReversed:function(_t){if(j!==_t){let Vt=t.get("EXT_clip_control");j?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Qt=Mt;Mt=null,this.setClear(Qt)}j=_t},getReversed:function(){return j},setTest:function(_t){_t?yt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(_t){V!==_t&&!C&&(n.depthMask(_t),V=_t)},setFunc:function(_t){if(j&&(_t=P0[_t]),Y!==_t){switch(_t){case jo:n.depthFunc(n.NEVER);break;case Ko:n.depthFunc(n.ALWAYS);break;case Yo:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case $o:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=_t}},setLocked:function(_t){C=_t},setClear:function(_t){Mt!==_t&&(j&&(_t=1-_t),n.clearDepth(_t),Mt=_t)},reset:function(){C=!1,V=null,Y=null,Mt=null,j=!1}}}function s(){let C=!1,j=null,V=null,Y=null,Mt=null,_t=null,Vt=null,Qt=null,de=null;return{setTest:function(Zt){C||(Zt?yt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(Zt){j!==Zt&&!C&&(n.stencilMask(Zt),j=Zt)},setFunc:function(Zt,Ue,Ve){(V!==Zt||Y!==Ue||Mt!==Ve)&&(n.stencilFunc(Zt,Ue,Ve),V=Zt,Y=Ue,Mt=Ve)},setOp:function(Zt,Ue,Ve){(_t!==Zt||Vt!==Ue||Qt!==Ve)&&(n.stencilOp(Zt,Ue,Ve),_t=Zt,Vt=Ue,Qt=Ve)},setLocked:function(Zt){C=Zt},setClear:function(Zt){de!==Zt&&(n.clearStencil(Zt),de=Zt)},reset:function(){C=!1,j=null,V=null,Y=null,Mt=null,_t=null,Vt=null,Qt=null,de=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,b=!1,m=null,f=null,w=null,x=null,v=null,O=null,I=null,D=new ce(0,0,0),z=0,E=!1,S=null,F=null,J=null,X=null,Q=null,rt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,st=0,tt=n.getParameter(n.VERSION);tt.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(tt)[1]),Z=st>=1):tt.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),Z=st>=2);let Rt=null,Ut={},kt=n.getParameter(n.SCISSOR_BOX),$t=n.getParameter(n.VIEWPORT),re=new we().fromArray(kt),ct=new we().fromArray($t);function St(C,j,V,Y){let Mt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(C,_t),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Vt=0;Vt<V;Vt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(j+Vt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return _t}let Ot={};Ot[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Ot[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ot[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(n.DEPTH_TEST),a.setFunc(Ms),pt(!1),Ft(uh),yt(n.CULL_FACE),R(oi);function yt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Nt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Kt(C,j){return d[C]!==j?(n.bindFramebuffer(C,j),d[C]=j,C===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),C===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ht(C,j){let V=p,Y=!1;if(C){V=u.get(j),V===void 0&&(V=[],u.set(j,V));let Mt=C.textures;if(V.length!==Mt.length||V[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Vt=Mt.length;_t<Vt;_t++)V[_t]=n.COLOR_ATTACHMENT0+_t;V.length=Mt.length,Y=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,Y=!0);Y&&n.drawBuffers(V)}function Yt(C){return g!==C?(n.useProgram(C),g=C,!0):!1}let et={[Ci]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Vd]:n.FUNC_REVERSE_SUBTRACT};et[Gd]=n.MIN,et[Wd]=n.MAX;let ht={[qd]:n.ZERO,[pl]:n.ONE,[Xd]:n.SRC_COLOR,[Xo]:n.SRC_ALPHA,[Zd]:n.SRC_ALPHA_SATURATE,[$d]:n.DST_COLOR,[Kd]:n.DST_ALPHA,[jd]:n.ONE_MINUS_SRC_COLOR,[ir]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[Qd]:n.CONSTANT_COLOR,[tf]:n.ONE_MINUS_CONSTANT_COLOR,[ef]:n.CONSTANT_ALPHA,[nf]:n.ONE_MINUS_CONSTANT_ALPHA};function R(C,j,V,Y,Mt,_t,Vt,Qt,de,Zt){if(C===oi){b===!0&&(Nt(n.BLEND),b=!1);return}if(b===!1&&(yt(n.BLEND),b=!0),C!==fl){if(C!==m||Zt!==E){if((f!==Ci||v!==Ci)&&(n.blendEquation(n.FUNC_ADD),f=Ci,v=Ci),Zt)switch(C){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFunc(n.ONE,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}else switch(C){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case dh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case fh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ph:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",C);break}w=null,x=null,O=null,I=null,D.set(0,0,0),z=0,m=C,E=Zt}return}Mt=Mt||j,_t=_t||V,Vt=Vt||Y,(j!==f||Mt!==v)&&(n.blendEquationSeparate(et[j],et[Mt]),f=j,v=Mt),(V!==w||Y!==x||_t!==O||Vt!==I)&&(n.blendFuncSeparate(ht[V],ht[Y],ht[_t],ht[Vt]),w=V,x=Y,O=_t,I=Vt),(Qt.equals(D)===!1||de!==z)&&(n.blendColor(Qt.r,Qt.g,Qt.b,de),D.copy(Qt),z=de),m=C,E=!1}function Wt(C,j){C.side===Hn?Nt(n.CULL_FACE):yt(n.CULL_FACE);let V=C.side===Xe;j&&(V=!V),pt(V),C.blending===bs&&C.transparent===!1?R(oi):R(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let Y=C.stencilWrite;o.setTest(Y),Y&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Bt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(C){S!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),S=C)}function Ft(C){C!==Od?(yt(n.CULL_FACE),C!==F&&(C===uh?n.cullFace(n.BACK):C===Bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),F=C}function Tt(C){C!==J&&(Z&&n.lineWidth(C),J=C)}function Bt(C,j,V){C?(yt(n.POLYGON_OFFSET_FILL),(X!==j||Q!==V)&&(n.polygonOffset(j,V),X=j,Q=V)):Nt(n.POLYGON_OFFSET_FILL)}function It(C){C?yt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function T(C){C===void 0&&(C=n.TEXTURE0+rt-1),Rt!==C&&(n.activeTexture(C),Rt=C)}function M(C,j,V){V===void 0&&(Rt===null?V=n.TEXTURE0+rt-1:V=Rt);let Y=Ut[V];Y===void 0&&(Y={type:void 0,texture:void 0},Ut[V]=Y),(Y.type!==C||Y.texture!==j)&&(Rt!==V&&(n.activeTexture(V),Rt=V),n.bindTexture(C,j||Ot[C]),Y.type=C,Y.texture=j)}function W(){let C=Ut[Rt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function _(){try{n.compressedTexImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function A(){try{n.texSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function U(){try{n.texSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function L(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function $(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function q(){try{n.texStorage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function it(){try{n.texImage2D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function xt(){try{n.texImage3D.apply(n,arguments)}catch(C){console.error("THREE.WebGLState:",C)}}function ft(C){re.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),re.copy(C))}function ut(C){ct.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ct.copy(C))}function gt(C,j){let V=l.get(j);V===void 0&&(V=new WeakMap,l.set(j,V));let Y=V.get(C);Y===void 0&&(Y=n.getUniformBlockIndex(j,C.name),V.set(C,Y))}function K(C,j){let Y=l.get(j).get(C);c.get(j)!==Y&&(n.uniformBlockBinding(j,Y,C.__bindingPointIndex),c.set(j,Y))}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Rt=null,Ut={},d={},u=new WeakMap,p=[],g=null,b=!1,m=null,f=null,w=null,x=null,v=null,O=null,I=null,D=new ce(0,0,0),z=0,E=!1,S=null,F=null,J=null,X=null,Q=null,re.set(0,0,n.canvas.width,n.canvas.height),ct.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Nt,bindFramebuffer:Kt,drawBuffers:Ht,useProgram:Yt,setBlending:R,setMaterial:Wt,setFlipSided:pt,setCullFace:Ft,setLineWidth:Tt,setPolygonOffset:Bt,setScissorTest:It,activeTexture:T,bindTexture:M,unbindTexture:W,compressedTexImage2D:at,compressedTexImage3D:_,texImage2D:it,texImage3D:xt,updateUBOMapping:gt,uniformBlockBinding:K,texStorage2D:lt,texStorage3D:q,texSubImage2D:A,texSubImage3D:U,compressedTexSubImage2D:L,compressedTexSubImage3D:$,scissor:ft,viewport:ut,reset:Ct}}function uu(n,t,e,i){let s=L0(i);switch(e){case Pu:return n*t;case Lu:return n*t;case Du:return n*t*2;case Is:return n*t/s.components*s.byteLength;case xl:return n*t/s.components*s.byteLength;case Uu:return n*t*2/s.components*s.byteLength;case _l:return n*t*2/s.components*s.byteLength;case Iu:return n*t*3/s.components*s.byteLength;case Ze:return n*t*4/s.components*s.byteLength;case vl:return n*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oa:case ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:case oc:return Math.max(n,16)*Math.max(t,8)/4;case sc:case ac:return Math.max(n,8)*Math.max(t,8)/2;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case la:case Ec:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Fu:case Ac:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Rc:case Cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L0(n){switch(n){case qn:case Au:return{byteLength:1,components:1};case sr:case Ru:case Hi:return{byteLength:2,components:1};case gl:case bl:return{byteLength:2,components:4};case Di:case ml:case dn:return{byteLength:4,components:1};case Cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function D0(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Et,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):da("canvas")}function b(T,M,W){let at=1,_=It(T);if((_.width>W||_.height>W)&&(at=W/Math.max(_.width,_.height)),at<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let A=Math.floor(at*_.width),U=Math.floor(at*_.height);d===void 0&&(d=g(A,U));let L=M?g(A,U):d;return L.width=A,L.height=U,L.getContext("2d").drawImage(T,0,0,A,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+A+"x"+U+")."),L}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){n.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,M,W,at,_=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let A=M;if(M===n.RED&&(W===n.FLOAT&&(A=n.R32F),W===n.HALF_FLOAT&&(A=n.R16F),W===n.UNSIGNED_BYTE&&(A=n.R8)),M===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(A=n.R8UI),W===n.UNSIGNED_SHORT&&(A=n.R16UI),W===n.UNSIGNED_INT&&(A=n.R32UI),W===n.BYTE&&(A=n.R8I),W===n.SHORT&&(A=n.R16I),W===n.INT&&(A=n.R32I)),M===n.RG&&(W===n.FLOAT&&(A=n.RG32F),W===n.HALF_FLOAT&&(A=n.RG16F),W===n.UNSIGNED_BYTE&&(A=n.RG8)),M===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(A=n.RG8UI),W===n.UNSIGNED_SHORT&&(A=n.RG16UI),W===n.UNSIGNED_INT&&(A=n.RG32UI),W===n.BYTE&&(A=n.RG8I),W===n.SHORT&&(A=n.RG16I),W===n.INT&&(A=n.RG32I)),M===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(A=n.RGB8UI),W===n.UNSIGNED_SHORT&&(A=n.RGB16UI),W===n.UNSIGNED_INT&&(A=n.RGB32UI),W===n.BYTE&&(A=n.RGB8I),W===n.SHORT&&(A=n.RGB16I),W===n.INT&&(A=n.RGB32I)),M===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(A=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(A=n.RGBA16UI),W===n.UNSIGNED_INT&&(A=n.RGBA32UI),W===n.BYTE&&(A=n.RGBA8I),W===n.SHORT&&(A=n.RGBA16I),W===n.INT&&(A=n.RGBA32I)),M===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(A=n.RGB9_E5),M===n.RGBA){let U=_?Ha:ue.getTransfer(at);W===n.FLOAT&&(A=n.RGBA32F),W===n.HALF_FLOAT&&(A=n.RGBA16F),W===n.UNSIGNED_BYTE&&(A=U===me?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(A=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(A=n.RGB5_A1)}return(A===n.R16F||A===n.R32F||A===n.RG16F||A===n.RG32F||A===n.RGBA16F||A===n.RGBA32F)&&t.get("EXT_color_buffer_float"),A}function v(T,M){let W;return T?M===null||M===Di||M===Es?W=n.DEPTH24_STENCIL8:M===dn?W=n.DEPTH32F_STENCIL8:M===sr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Di||M===Es?W=n.DEPTH_COMPONENT24:M===dn?W=n.DEPTH_COMPONENT32F:M===sr&&(W=n.DEPTH_COMPONENT16),W}function O(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Be&&T.minFilter!==Je?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function I(T){let M=T.target;M.removeEventListener("dispose",I),z(M),M.isVideoTexture&&h.delete(M)}function D(T){let M=T.target;M.removeEventListener("dispose",D),S(M)}function z(T){let M=i.get(T);if(M.__webglInit===void 0)return;let W=T.source,at=u.get(W);if(at){let _=at[M.__cacheKey];_.usedTimes--,_.usedTimes===0&&E(T),Object.keys(at).length===0&&u.delete(W)}i.remove(T)}function E(T){let M=i.get(T);n.deleteTexture(M.__webglTexture);let W=T.source,at=u.get(W);delete at[M.__cacheKey],a.memory.textures--}function S(T){let M=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(M.__webglFramebuffer[at]))for(let _=0;_<M.__webglFramebuffer[at].length;_++)n.deleteFramebuffer(M.__webglFramebuffer[at][_]);else n.deleteFramebuffer(M.__webglFramebuffer[at]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[at])}else{if(Array.isArray(M.__webglFramebuffer))for(let at=0;at<M.__webglFramebuffer.length;at++)n.deleteFramebuffer(M.__webglFramebuffer[at]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let at=0;at<M.__webglColorRenderbuffer.length;at++)M.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[at]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=T.textures;for(let at=0,_=W.length;at<_;at++){let A=i.get(W[at]);A.__webglTexture&&(n.deleteTexture(A.__webglTexture),a.memory.textures--),i.remove(W[at])}i.remove(T)}let F=0;function J(){F=0}function X(){let T=F;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),F+=1,T}function Q(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function rt(T,M){let W=i.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&W.__version!==T.version){let at=T.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,T,M);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+M)}function Z(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){ct(W,T,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+M)}function st(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){ct(W,T,M);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+M)}function tt(T,M){let W=i.get(T);if(T.version>0&&W.__version!==T.version){St(W,T,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+M)}let Rt={[nc]:n.REPEAT,[Ii]:n.CLAMP_TO_EDGE,[ic]:n.MIRRORED_REPEAT},Ut={[Be]:n.NEAREST,[ff]:n.NEAREST_MIPMAP_NEAREST,[Rr]:n.NEAREST_MIPMAP_LINEAR,[Je]:n.LINEAR,[fo]:n.LINEAR_MIPMAP_NEAREST,[Li]:n.LINEAR_MIPMAP_LINEAR},kt={[xf]:n.NEVER,[wf]:n.ALWAYS,[_f]:n.LESS,[Bu]:n.LEQUAL,[vf]:n.EQUAL,[Sf]:n.GEQUAL,[yf]:n.GREATER,[Mf]:n.NOTEQUAL};function $t(T,M){if(M.type===dn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Je||M.magFilter===fo||M.magFilter===Rr||M.magFilter===Li||M.minFilter===Je||M.minFilter===fo||M.minFilter===Rr||M.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Rt[M.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Rt[M.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Rt[M.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ut[M.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ut[M.minFilter]),M.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,kt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Be||M.minFilter!==Rr&&M.minFilter!==Li||M.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function re(T,M){let W=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",I));let at=M.source,_=u.get(at);_===void 0&&(_={},u.set(at,_));let A=Q(M);if(A!==T.__cacheKey){_[A]===void 0&&(_[A]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),_[A].usedTimes++;let U=_[T.__cacheKey];U!==void 0&&(_[T.__cacheKey].usedTimes--,U.usedTimes===0&&E(M)),T.__cacheKey=A,T.__webglTexture=_[A].texture}return W}function ct(T,M,W){let at=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(at=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(at=n.TEXTURE_3D);let _=re(T,M),A=M.source;e.bindTexture(at,T.__webglTexture,n.TEXTURE0+W);let U=i.get(A);if(A.version!==U.__version||_===!0){e.activeTexture(n.TEXTURE0+W);let L=ue.getPrimaries(ue.workingColorSpace),$=M.colorSpace===ri?null:ue.getPrimaries(M.colorSpace),lt=M.colorSpace===ri||L===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let q=b(M.image,!1,s.maxTextureSize);q=Bt(M,q);let it=r.convert(M.format,M.colorSpace),xt=r.convert(M.type),ft=x(M.internalFormat,it,xt,M.colorSpace,M.isVideoTexture);$t(at,M);let ut,gt=M.mipmaps,K=M.isVideoTexture!==!0,Ct=U.__version===void 0||_===!0,C=A.dataReady,j=O(M,q);if(M.isDepthTexture)ft=v(M.format===Ts,M.type),Ct&&(K?e.texStorage2D(n.TEXTURE_2D,1,ft,q.width,q.height):e.texImage2D(n.TEXTURE_2D,0,ft,q.width,q.height,0,it,xt,null));else if(M.isDataTexture)if(gt.length>0){K&&Ct&&e.texStorage2D(n.TEXTURE_2D,j,ft,gt[0].width,gt[0].height);for(let V=0,Y=gt.length;V<Y;V++)ut=gt[V],K?C&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,ut.width,ut.height,it,xt,ut.data):e.texImage2D(n.TEXTURE_2D,V,ft,ut.width,ut.height,0,it,xt,ut.data);M.generateMipmaps=!1}else K?(Ct&&e.texStorage2D(n.TEXTURE_2D,j,ft,q.width,q.height),C&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,q.width,q.height,it,xt,q.data)):e.texImage2D(n.TEXTURE_2D,0,ft,q.width,q.height,0,it,xt,q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){K&&Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,j,ft,gt[0].width,gt[0].height,q.depth);for(let V=0,Y=gt.length;V<Y;V++)if(ut=gt[V],M.format!==Ze)if(it!==null)if(K){if(C)if(M.layerUpdates.size>0){let Mt=uu(ut.width,ut.height,M.format,M.type);for(let _t of M.layerUpdates){let Vt=ut.data.subarray(_t*Mt/ut.data.BYTES_PER_ELEMENT,(_t+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,_t,ut.width,ut.height,1,it,Vt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,ut.width,ut.height,q.depth,it,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,ft,ut.width,ut.height,q.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?C&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,ut.width,ut.height,q.depth,it,xt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,V,ft,ut.width,ut.height,q.depth,0,it,xt,ut.data)}else{K&&Ct&&e.texStorage2D(n.TEXTURE_2D,j,ft,gt[0].width,gt[0].height);for(let V=0,Y=gt.length;V<Y;V++)ut=gt[V],M.format!==Ze?it!==null?K?C&&e.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,ut.width,ut.height,it,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,V,ft,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?C&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,ut.width,ut.height,it,xt,ut.data):e.texImage2D(n.TEXTURE_2D,V,ft,ut.width,ut.height,0,it,xt,ut.data)}else if(M.isDataArrayTexture)if(K){if(Ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,j,ft,q.width,q.height,q.depth),C)if(M.layerUpdates.size>0){let V=uu(q.width,q.height,M.format,M.type);for(let Y of M.layerUpdates){let Mt=q.data.subarray(Y*V/q.data.BYTES_PER_ELEMENT,(Y+1)*V/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,q.width,q.height,1,it,xt,Mt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,it,xt,q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ft,q.width,q.height,q.depth,0,it,xt,q.data);else if(M.isData3DTexture)K?(Ct&&e.texStorage3D(n.TEXTURE_3D,j,ft,q.width,q.height,q.depth),C&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,it,xt,q.data)):e.texImage3D(n.TEXTURE_3D,0,ft,q.width,q.height,q.depth,0,it,xt,q.data);else if(M.isFramebufferTexture){if(Ct)if(K)e.texStorage2D(n.TEXTURE_2D,j,ft,q.width,q.height);else{let V=q.width,Y=q.height;for(let Mt=0;Mt<j;Mt++)e.texImage2D(n.TEXTURE_2D,Mt,ft,V,Y,0,it,xt,null),V>>=1,Y>>=1}}else if(gt.length>0){if(K&&Ct){let V=It(gt[0]);e.texStorage2D(n.TEXTURE_2D,j,ft,V.width,V.height)}for(let V=0,Y=gt.length;V<Y;V++)ut=gt[V],K?C&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,it,xt,ut):e.texImage2D(n.TEXTURE_2D,V,ft,it,xt,ut);M.generateMipmaps=!1}else if(K){if(Ct){let V=It(q);e.texStorage2D(n.TEXTURE_2D,j,ft,V.width,V.height)}C&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it,xt,q)}else e.texImage2D(n.TEXTURE_2D,0,ft,it,xt,q);m(M)&&f(at),U.__version=A.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function St(T,M,W){if(M.image.length!==6)return;let at=re(T,M),_=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+W);let A=i.get(_);if(_.version!==A.__version||at===!0){e.activeTexture(n.TEXTURE0+W);let U=ue.getPrimaries(ue.workingColorSpace),L=M.colorSpace===ri?null:ue.getPrimaries(M.colorSpace),$=M.colorSpace===ri||U===L?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,q=M.image[0]&&M.image[0].isDataTexture,it=[];for(let Y=0;Y<6;Y++)!lt&&!q?it[Y]=b(M.image[Y],!0,s.maxCubemapSize):it[Y]=q?M.image[Y].image:M.image[Y],it[Y]=Bt(M,it[Y]);let xt=it[0],ft=r.convert(M.format,M.colorSpace),ut=r.convert(M.type),gt=x(M.internalFormat,ft,ut,M.colorSpace),K=M.isVideoTexture!==!0,Ct=A.__version===void 0||at===!0,C=_.dataReady,j=O(M,xt);$t(n.TEXTURE_CUBE_MAP,M);let V;if(lt){K&&Ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,j,gt,xt.width,xt.height);for(let Y=0;Y<6;Y++){V=it[Y].mipmaps;for(let Mt=0;Mt<V.length;Mt++){let _t=V[Mt];M.format!==Ze?ft!==null?K?C&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,0,0,_t.width,_t.height,ft,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,gt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,0,0,_t.width,_t.height,ft,ut,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt,gt,_t.width,_t.height,0,ft,ut,_t.data)}}}else{if(V=M.mipmaps,K&&Ct){V.length>0&&j++;let Y=It(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,j,gt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(q){K?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,it[Y].width,it[Y].height,ft,ut,it[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,gt,it[Y].width,it[Y].height,0,ft,ut,it[Y].data);for(let Mt=0;Mt<V.length;Mt++){let Vt=V[Mt].image[Y].image;K?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,0,0,Vt.width,Vt.height,ft,ut,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,gt,Vt.width,Vt.height,0,ft,ut,Vt.data)}}else{K?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ft,ut,it[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,gt,ft,ut,it[Y]);for(let Mt=0;Mt<V.length;Mt++){let _t=V[Mt];K?C&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,0,0,ft,ut,_t.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Mt+1,gt,ft,ut,_t.image[Y])}}}m(M)&&f(n.TEXTURE_CUBE_MAP),A.__version=_.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Ot(T,M,W,at,_,A){let U=r.convert(W.format,W.colorSpace),L=r.convert(W.type),$=x(W.internalFormat,U,L,W.colorSpace),lt=i.get(M),q=i.get(W);if(q.__renderTarget=M,!lt.__hasExternalTextures){let it=Math.max(1,M.width>>A),xt=Math.max(1,M.height>>A);_===n.TEXTURE_3D||_===n.TEXTURE_2D_ARRAY?e.texImage3D(_,A,$,it,xt,M.depth,0,U,L,null):e.texImage2D(_,A,$,it,xt,0,U,L,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),Ft(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,at,_,q.__webglTexture,0,pt(M)):(_===n.TEXTURE_2D||_>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,at,_,q.__webglTexture,A),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(T,M,W){if(n.bindRenderbuffer(n.RENDERBUFFER,T),M.depthBuffer){let at=M.depthTexture,_=at&&at.isDepthTexture?at.type:null,A=v(M.stencilBuffer,_),U=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=pt(M);Ft(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,L,A,M.width,M.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,L,A,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,A,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,U,n.RENDERBUFFER,T)}else{let at=M.textures;for(let _=0;_<at.length;_++){let A=at[_],U=r.convert(A.format,A.colorSpace),L=r.convert(A.type),$=x(A.internalFormat,U,L,A.colorSpace),lt=pt(M);W&&Ft(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,$,M.width,M.height):Ft(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let at=i.get(M.depthTexture);at.__renderTarget=M,(!at.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),rt(M.depthTexture,0);let _=at.__webglTexture,A=pt(M);if(M.depthTexture.format===xs)Ft(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_,0,A):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,_,0);else if(M.depthTexture.format===Ts)Ft(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_,0,A):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,_,0);else throw new Error("Unknown depthTexture format")}function Kt(T){let M=i.get(T),W=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let at=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),at){let _=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,at.removeEventListener("dispose",_)};at.addEventListener("dispose",_),M.__depthDisposeCallback=_}M.__boundDepthTexture=at}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Nt(M.__webglFramebuffer,T)}else if(W){M.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[at]),M.__webglDepthbuffer[at]===void 0)M.__webglDepthbuffer[at]=n.createRenderbuffer(),yt(M.__webglDepthbuffer[at],T,!1);else{let _=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,A=M.__webglDepthbuffer[at];n.bindRenderbuffer(n.RENDERBUFFER,A),n.framebufferRenderbuffer(n.FRAMEBUFFER,_,n.RENDERBUFFER,A)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),yt(M.__webglDepthbuffer,T,!1);else{let at=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,_),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,_)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(T,M,W){let at=i.get(T);M!==void 0&&Ot(at.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Kt(T)}function Yt(T){let M=T.texture,W=i.get(T),at=i.get(M);T.addEventListener("dispose",D);let _=T.textures,A=T.isWebGLCubeRenderTarget===!0,U=_.length>1;if(U||(at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture()),at.__version=M.version,a.memory.textures++),A){W.__webglFramebuffer=[];for(let L=0;L<6;L++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[L]=[];for(let $=0;$<M.mipmaps.length;$++)W.__webglFramebuffer[L][$]=n.createFramebuffer()}else W.__webglFramebuffer[L]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let L=0;L<M.mipmaps.length;L++)W.__webglFramebuffer[L]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(U)for(let L=0,$=_.length;L<$;L++){let lt=i.get(_[L]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Ft(T)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let L=0;L<_.length;L++){let $=_[L];W.__webglColorRenderbuffer[L]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[L]);let lt=r.convert($.format,$.colorSpace),q=r.convert($.type),it=x($.internalFormat,lt,q,$.colorSpace,T.isXRRenderTarget===!0),xt=pt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,it,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+L,n.RENDERBUFFER,W.__webglColorRenderbuffer[L])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(W.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(A){e.bindTexture(n.TEXTURE_CUBE_MAP,at.__webglTexture),$t(n.TEXTURE_CUBE_MAP,M);for(let L=0;L<6;L++)if(M.mipmaps&&M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Ot(W.__webglFramebuffer[L][$],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,$);else Ot(W.__webglFramebuffer[L],T,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(M)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(U){for(let L=0,$=_.length;L<$;L++){let lt=_[L],q=i.get(lt);e.bindTexture(n.TEXTURE_2D,q.__webglTexture),$t(n.TEXTURE_2D,lt),Ot(W.__webglFramebuffer,T,lt,n.COLOR_ATTACHMENT0+L,n.TEXTURE_2D,0),m(lt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let L=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(L=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,at.__webglTexture),$t(L,M),M.mipmaps&&M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Ot(W.__webglFramebuffer[$],T,M,n.COLOR_ATTACHMENT0,L,$);else Ot(W.__webglFramebuffer,T,M,n.COLOR_ATTACHMENT0,L,0);m(M)&&f(L),e.unbindTexture()}T.depthBuffer&&Kt(T)}function et(T){let M=T.textures;for(let W=0,at=M.length;W<at;W++){let _=M[W];if(m(_)){let A=w(T),U=i.get(_).__webglTexture;e.bindTexture(A,U),f(A),e.unbindTexture()}}}let ht=[],R=[];function Wt(T){if(T.samples>0){if(Ft(T)===!1){let M=T.textures,W=T.width,at=T.height,_=n.COLOR_BUFFER_BIT,A=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,U=i.get(T),L=M.length>1;if(L)for(let $=0;$<M.length;$++)e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let $=0;$<M.length;$++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(_|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(_|=n.STENCIL_BUFFER_BIT)),L){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let lt=i.get(M[$]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,W,at,0,0,W,at,_,n.NEAREST),c===!0&&(ht.length=0,R.length=0,ht.push(n.COLOR_ATTACHMENT0+$),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ht.push(A),R.push(A),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),L)for(let $=0;$<M.length;$++){e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let lt=i.get(M[$]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let M=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function pt(T){return Math.min(s.maxSamples,T.samples)}function Ft(T){let M=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Tt(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function Bt(T,M){let W=T.colorSpace,at=T.format,_=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||W!==fi&&W!==ri&&(ue.getTransfer(W)===me?(at!==Ze||_!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function It(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=J,this.setTexture2D=rt,this.setTexture2DArray=Z,this.setTexture3D=st,this.setTextureCube=tt,this.rebindTextures=Ht,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=Ft}function U0(n,t){function e(i,s=ri){let r,a=ue.getTransfer(s);if(i===qn)return n.UNSIGNED_BYTE;if(i===gl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return n.BYTE;if(i===Ru)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===ml)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===dn)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Iu)return n.RGB;if(i===Ze)return n.RGBA;if(i===Lu)return n.LUMINANCE;if(i===Du)return n.LUMINANCE_ALPHA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===Is)return n.RED;if(i===xl)return n.RED_INTEGER;if(i===Uu)return n.RG;if(i===_l)return n.RG_INTEGER;if(i===vl)return n.RGBA_INTEGER;if(i===ra||i===aa||i===oa||i===ca)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===rc||i===ac||i===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===lc||i===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===cc||i===lc)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===bc||i===xc||i===_c||i===vc||i===yc||i===Mc||i===Sc||i===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===la||i===Ec||i===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===la)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fu||i===Ac||i===Rc||i===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===la)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gc=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Oe=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},F0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),f=this._getHandJoint(l,b);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},N0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k0=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Re({vertexShader:N0,fragmentShader:k0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Xn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,g=null,b=new Wc,m=e.getContextAttributes(),f=null,w=null,x=[],v=[],O=new Et,I=null,D=new $e;D.viewport=new we;let z=new $e;z.viewport=new we;let E=[D,z],S=new Gc,F=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let St=x[ct];return St===void 0&&(St=new tr,x[ct]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ct){let St=x[ct];return St===void 0&&(St=new tr,x[ct]=St),St.getGripSpace()},this.getHand=function(ct){let St=x[ct];return St===void 0&&(St=new tr,x[ct]=St),St.getHandSpace()};function X(ct){let St=v.indexOf(ct.inputSource);if(St===-1)return;let Ot=x[St];Ot!==void 0&&(Ot.update(ct.inputSource,ct.frame,l||a),Ot.dispatchEvent({type:ct.type,data:ct.inputSource}))}function Q(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",rt);for(let ct=0;ct<x.length;ct++){let St=v[ct];St!==null&&(v[ct]=null,x[ct].disconnect(St))}F=null,J=null,b.reset(),t.setRenderTarget(f),p=null,u=null,d=null,s=null,w=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ct){l=ct},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",rt),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let St={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new fn(p.framebufferWidth,p.framebufferHeight,{format:Ze,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let St=null,Ot=null,yt=null;m.depth&&(yt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=m.stencil?Ts:xs,Ot=m.stencil?Es:Di);let Nt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new fn(u.textureWidth,u.textureHeight,{format:Ze,type:qn,depthTexture:new Ma(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function rt(ct){for(let St=0;St<ct.removed.length;St++){let Ot=ct.removed[St],yt=v.indexOf(Ot);yt>=0&&(v[yt]=null,x[yt].disconnect(Ot))}for(let St=0;St<ct.added.length;St++){let Ot=ct.added[St],yt=v.indexOf(Ot);if(yt===-1){for(let Kt=0;Kt<x.length;Kt++)if(Kt>=v.length){v.push(Ot),yt=Kt;break}else if(v[Kt]===null){v[Kt]=Ot,yt=Kt;break}if(yt===-1)break}let Nt=x[yt];Nt&&Nt.connect(Ot)}}let Z=new B,st=new B;function tt(ct,St,Ot){Z.setFromMatrixPosition(St.matrixWorld),st.setFromMatrixPosition(Ot.matrixWorld);let yt=Z.distanceTo(st),Nt=St.projectionMatrix.elements,Kt=Ot.projectionMatrix.elements,Ht=Nt[14]/(Nt[10]-1),Yt=Nt[14]/(Nt[10]+1),et=(Nt[9]+1)/Nt[5],ht=(Nt[9]-1)/Nt[5],R=(Nt[8]-1)/Nt[0],Wt=(Kt[8]+1)/Kt[0],pt=Ht*R,Ft=Ht*Wt,Tt=yt/(-R+Wt),Bt=Tt*-R;if(St.matrixWorld.decompose(ct.position,ct.quaternion,ct.scale),ct.translateX(Bt),ct.translateZ(Tt),ct.matrixWorld.compose(ct.position,ct.quaternion,ct.scale),ct.matrixWorldInverse.copy(ct.matrixWorld).invert(),Nt[10]===-1)ct.projectionMatrix.copy(St.projectionMatrix),ct.projectionMatrixInverse.copy(St.projectionMatrixInverse);else{let It=Ht+Tt,T=Yt+Tt,M=pt-Bt,W=Ft+(yt-Bt),at=et*Yt/T*It,_=ht*Yt/T*It;ct.projectionMatrix.makePerspective(M,W,at,_,It,T),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert()}}function Rt(ct,St){St===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(St.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let St=ct.near,Ot=ct.far;b.texture!==null&&(b.depthNear>0&&(St=b.depthNear),b.depthFar>0&&(Ot=b.depthFar)),S.near=z.near=D.near=St,S.far=z.far=D.far=Ot,(F!==S.near||J!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),F=S.near,J=S.far),D.layers.mask=ct.layers.mask|2,z.layers.mask=ct.layers.mask|4,S.layers.mask=D.layers.mask|z.layers.mask;let yt=ct.parent,Nt=S.cameras;Rt(S,yt);for(let Kt=0;Kt<Nt.length;Kt++)Rt(Nt[Kt],yt);Nt.length===2?tt(S,D,z):S.projectionMatrix.copy(D.projectionMatrix),Ut(ct,S,yt)};function Ut(ct,St,Ot){Ot===null?ct.matrix.copy(St.matrixWorld):(ct.matrix.copy(Ot.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(St.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(St.projectionMatrix),ct.projectionMatrixInverse.copy(St.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=rr*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ct){c=ct,u!==null&&(u.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(S)};let kt=null;function $t(ct,St){if(h=St.getViewerPose(l||a),g=St,h!==null){let Ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let yt=!1;Ot.length!==S.cameras.length&&(S.cameras.length=0,yt=!0);for(let Kt=0;Kt<Ot.length;Kt++){let Ht=Ot[Kt],Yt=null;if(p!==null)Yt=p.getViewport(Ht);else{let ht=d.getViewSubImage(u,Ht);Yt=ht.viewport,Kt===0&&(t.setRenderTargetTextures(w,ht.colorTexture,u.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(w))}let et=E[Kt];et===void 0&&(et=new $e,et.layers.enable(Kt),et.viewport=new we,E[Kt]=et),et.matrix.fromArray(Ht.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Ht.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Kt===0&&(S.matrix.copy(et.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),yt===!0&&S.cameras.push(et)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Kt=d.getDepthInformation(Ot[0]);Kt&&Kt.isValid&&Kt.texture&&b.init(t,Kt,s.renderState)}}for(let Ot=0;Ot<x.length;Ot++){let yt=v[Ot],Nt=x[Ot];yt!==null&&Nt!==void 0&&Nt.update(yt,St,l||a)}kt&&kt(ct,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),g=null}let re=new qu;re.setAnimationLoop($t),this.setAnimationLoop=function(ct){kt=ct},this.dispose=function(){}}},Ai=new jn,O0=new ge;function B0(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Wu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),b(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),x=w.envMap,v=w.envMapRotation;x&&(m.envMap.value=x,Ai.copy(v),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(Ai)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function b(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z0(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,x){let v=x.program;i.uniformBlockBinding(w,v)}function l(w,x){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let O=x.program;i.updateUBOMapping(w,O);let I=t.render.frame;r[w.id]!==I&&(u(w),r[w.id]=I)}function h(w){let x=d();w.__bindingPointIndex=x;let v=n.createBuffer(),O=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,O,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let x=s[w.id],v=w.uniforms,O=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let I=0,D=v.length;I<D;I++){let z=Array.isArray(v[I])?v[I]:[v[I]];for(let E=0,S=z.length;E<S;E++){let F=z[E];if(p(F,I,E,O)===!0){let J=F.__offset,X=Array.isArray(F.value)?F.value:[F.value],Q=0;for(let rt=0;rt<X.length;rt++){let Z=X[rt],st=b(Z);typeof Z=="number"||typeof Z=="boolean"?(F.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,J+Q,F.__data)):Z.isMatrix3?(F.__data[0]=Z.elements[0],F.__data[1]=Z.elements[1],F.__data[2]=Z.elements[2],F.__data[3]=0,F.__data[4]=Z.elements[3],F.__data[5]=Z.elements[4],F.__data[6]=Z.elements[5],F.__data[7]=0,F.__data[8]=Z.elements[6],F.__data[9]=Z.elements[7],F.__data[10]=Z.elements[8],F.__data[11]=0):(Z.toArray(F.__data,Q),Q+=st.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,J,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,x,v,O){let I=w.value,D=x+"_"+v;if(O[D]===void 0)return typeof I=="number"||typeof I=="boolean"?O[D]=I:O[D]=I.clone(),!0;{let z=O[D];if(typeof I=="number"||typeof I=="boolean"){if(z!==I)return O[D]=I,!0}else if(z.equals(I)===!1)return z.copy(I),!0}return!1}function g(w){let x=w.uniforms,v=0,O=16;for(let D=0,z=x.length;D<z;D++){let E=Array.isArray(x[D])?x[D]:[x[D]];for(let S=0,F=E.length;S<F;S++){let J=E[S],X=Array.isArray(J.value)?J.value:[J.value];for(let Q=0,rt=X.length;Q<rt;Q++){let Z=X[Q],st=b(Z),tt=v%O,Rt=tt%st.boundary,Ut=tt+Rt;v+=Rt,Ut!==0&&O-Ut<st.storage&&(v+=O-Ut),J.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=v,v+=st.storage}}}let I=v%O;return I>0&&(v+=O-I),w.__size=v,w.__cache={},this}function b(w){let x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function m(w){let x=w.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Sa=class{constructor(t={}){let{canvas:e=Hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),b=new Int32Array(4),m=null,f=null,w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=un,this.toneMapping=ci,this.toneMappingExposure=1;let v=this,O=!1,I=0,D=0,z=null,E=-1,S=null,F=new we,J=new we,X=null,Q=new ce(0),rt=0,Z=e.width,st=e.height,tt=1,Rt=null,Ut=null,kt=new we(0,0,Z,st),$t=new we(0,0,Z,st),re=!1,ct=new va,St=!1,Ot=!1,yt=new ge,Nt=new ge,Kt=new B,Ht=new we,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ht(){return z===null?tt:1}let R=i;function Wt(y,P){return e.getContext(y,P)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",Y,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),R===null){let P="webgl2";if(R=Wt(P,y),R===null)throw Wt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let pt,Ft,Tt,Bt,It,T,M,W,at,_,A,U,L,$,lt,q,it,xt,ft,ut,gt,K,Ct,C;function j(){pt=new nb(R),pt.init(),K=new U0(R,pt),Ft=new $g(R,pt,t,K),Tt=new I0(R,pt),Ft.reverseDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),Bt=new rb(R),It=new x0,T=new D0(R,pt,Tt,It,Ft,K,Bt),M=new Zg(v),W=new eb(v),at=new dp(R),Ct=new Kg(R,at),_=new ib(R,at,Bt,Ct),A=new ob(R,_,at,Bt),ft=new ab(R,Ft,T),q=new Jg(It),U=new b0(v,M,W,pt,Ft,Ct,q),L=new B0(v,It),$=new v0,lt=new T0(pt),xt=new jg(v,M,W,Tt,A,p,c),it=new C0(v,A,Ft),C=new z0(R,Bt,Ft,Tt),ut=new Yg(R,pt,Bt),gt=new sb(R,pt,Bt),Bt.programs=U.programs,v.capabilities=Ft,v.extensions=pt,v.properties=It,v.renderLists=$,v.shadowMap=it,v.state=Tt,v.info=Bt}j();let V=new qc(v,R);this.xr=V,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let y=pt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(y){y!==void 0&&(tt=y,this.setSize(Z,st,!1))},this.getSize=function(y){return y.set(Z,st)},this.setSize=function(y,P,G=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=y,st=P,e.width=Math.floor(y*tt),e.height=Math.floor(P*tt),G===!0&&(e.style.width=y+"px",e.style.height=P+"px"),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(Z*tt,st*tt).floor()},this.setDrawingBufferSize=function(y,P,G){Z=y,st=P,tt=G,e.width=Math.floor(y*G),e.height=Math.floor(P*G),this.setViewport(0,0,y,P)},this.getCurrentViewport=function(y){return y.copy(F)},this.getViewport=function(y){return y.copy(kt)},this.setViewport=function(y,P,G,k){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,P,G,k),Tt.viewport(F.copy(kt).multiplyScalar(tt).round())},this.getScissor=function(y){return y.copy($t)},this.setScissor=function(y,P,G,k){y.isVector4?$t.set(y.x,y.y,y.z,y.w):$t.set(y,P,G,k),Tt.scissor(J.copy($t).multiplyScalar(tt).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(y){Tt.setScissorTest(re=y)},this.setOpaqueSort=function(y){Rt=y},this.setTransparentSort=function(y){Ut=y},this.getClearColor=function(y){return y.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(y=!0,P=!0,G=!0){let k=0;if(y){let N=!1;if(z!==null){let nt=z.texture.format;N=nt===vl||nt===_l||nt===xl}if(N){let nt=z.texture.type,mt=nt===qn||nt===Di||nt===sr||nt===Es||nt===gl||nt===bl,bt=xt.getClearColor(),At=xt.getClearAlpha(),Lt=bt.r,zt=bt.g,Dt=bt.b;mt?(g[0]=Lt,g[1]=zt,g[2]=Dt,g[3]=At,R.clearBufferuiv(R.COLOR,0,g)):(b[0]=Lt,b[1]=zt,b[2]=Dt,b[3]=At,R.clearBufferiv(R.COLOR,0,b))}else k|=R.COLOR_BUFFER_BIT}P&&(k|=R.DEPTH_BUFFER_BIT),G&&(k|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Y,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),$.dispose(),lt.dispose(),It.dispose(),M.dispose(),W.dispose(),A.dispose(),Ct.dispose(),C.dispose(),U.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ln),V.removeEventListener("sessionend",Yn),Dn.stop()};function Y(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let y=Bt.autoReset,P=it.enabled,G=it.autoUpdate,k=it.needsUpdate,N=it.type;j(),Bt.autoReset=y,it.enabled=P,it.autoUpdate=G,it.needsUpdate=k,it.type=N}function _t(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Vt(y){let P=y.target;P.removeEventListener("dispose",Vt),Qt(P)}function Qt(y){de(y),It.remove(y)}function de(y){let P=It.get(y).programs;P!==void 0&&(P.forEach(function(G){U.releaseProgram(G)}),y.isShaderMaterial&&U.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,G,k,N,nt){P===null&&(P=Yt);let mt=N.isMesh&&N.matrixWorld.determinant()<0,bt=dt(y,P,G,k,N);Tt.setMaterial(k,mt);let At=G.index,Lt=1;if(k.wireframe===!0){if(At=_.getWireframeAttribute(G),At===void 0)return;Lt=2}let zt=G.drawRange,Dt=G.attributes.position,se=zt.start*Lt,ae=(zt.start+zt.count)*Lt;nt!==null&&(se=Math.max(se,nt.start*Lt),ae=Math.min(ae,(nt.start+nt.count)*Lt)),At!==null?(se=Math.max(se,0),ae=Math.min(ae,At.count)):Dt!=null&&(se=Math.max(se,0),ae=Math.min(ae,Dt.count));let oe=ae-se;if(oe<0||oe===1/0)return;Ct.setup(N,k,bt,G,At);let Fe,le=ut;if(At!==null&&(Fe=at.get(At),le=gt,le.setIndex(Fe)),N.isMesh)k.wireframe===!0?(Tt.setLineWidth(k.wireframeLinewidth*ht()),le.setMode(R.LINES)):le.setMode(R.TRIANGLES);else if(N.isLine){let qt=k.linewidth;qt===void 0&&(qt=1),Tt.setLineWidth(qt*ht()),N.isLineSegments?le.setMode(R.LINES):N.isLineLoop?le.setMode(R.LINE_LOOP):le.setMode(R.LINE_STRIP)}else N.isPoints?le.setMode(R.POINTS):N.isSprite&&le.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)le.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))le.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let qt=N._multiDrawStarts,sn=N._multiDrawCounts,ee=N._multiDrawCount,Ge=At?at.get(At).bytesPerElement:1,Zi=It.get(k).currentProgram.getUniforms();for(let rn=0;rn<ee;rn++)Zi.setValue(R,"_gl_DrawID",rn),le.render(qt[rn]/Ge,sn[rn])}else if(N.isInstancedMesh)le.renderInstances(se,oe,N.count);else if(G.isInstancedBufferGeometry){let qt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,sn=Math.min(G.instanceCount,qt);le.renderInstances(se,oe,sn)}else le.render(se,oe)};function Zt(y,P,G){y.transparent===!0&&y.side===Hn&&y.forceSinglePass===!1?(y.side=Xe,y.needsUpdate=!0,Ji(y,P,G),y.side=li,y.needsUpdate=!0,Ji(y,P,G),y.side=Hn):Ji(y,P,G)}this.compile=function(y,P,G=null){G===null&&(G=y),f=lt.get(G),f.init(P),x.push(f),G.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==G&&y.traverseVisible(function(N){N.isLight&&N.layers.test(P.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let k=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let nt=N.material;if(nt)if(Array.isArray(nt))for(let mt=0;mt<nt.length;mt++){let bt=nt[mt];Zt(bt,G,N),k.add(bt)}else Zt(nt,G,N),k.add(nt)}),x.pop(),f=null,k},this.compileAsync=function(y,P,G=null){let k=this.compile(y,P,G);return new Promise(N=>{function nt(){if(k.forEach(function(mt){It.get(mt).currentProgram.isReady()&&k.delete(mt)}),k.size===0){N(y);return}setTimeout(nt,10)}pt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let Ue=null;function Ve(y){Ue&&Ue(y)}function Ln(){Dn.stop()}function Yn(){Dn.start()}let Dn=new qu;Dn.setAnimationLoop(Ve),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(y){Ue=y,V.setAnimationLoop(y),y===null?Dn.stop():Dn.start()},V.addEventListener("sessionstart",Ln),V.addEventListener("sessionend",Yn),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(P),P=V.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,P,z),f=lt.get(y,x.length),f.init(P),x.push(f),Nt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ct.setFromProjectionMatrix(Nt),Ot=this.localClippingEnabled,St=q.init(this.clippingPlanes,Ot),m=$.get(y,w.length),m.init(),w.push(m),V.enabled===!0&&V.isPresenting===!0){let nt=v.xr.getDepthSensingMesh();nt!==null&&vi(nt,P,-1/0,v.sortObjects)}vi(y,P,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Rt,Ut),et=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,et&&xt.addToRenderList(m,y),this.info.render.frame++,St===!0&&q.beginShadows();let G=f.state.shadowsArray;it.render(G,y,P),St===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,N=m.transmissive;if(f.setupLights(),P.isArrayCamera){let nt=P.cameras;if(N.length>0)for(let mt=0,bt=nt.length;mt<bt;mt++){let At=nt[mt];Ar(k,N,y,At)}et&&xt.render(y);for(let mt=0,bt=nt.length;mt<bt;mt++){let At=nt[mt];Tr(m,y,At,At.viewport)}}else N.length>0&&Ar(k,N,y,P),et&&xt.render(y),Tr(m,y,P);z!==null&&(T.updateMultisampleRenderTarget(z),T.updateRenderTargetMipmap(z)),y.isScene===!0&&y.onAfterRender(v,y,P),Ct.resetDefaultState(),E=-1,S=null,x.pop(),x.length>0?(f=x[x.length-1],St===!0&&q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function vi(y,P,G,k){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||ct.intersectsSprite(y)){k&&Ht.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Nt);let mt=A.update(y),bt=y.material;bt.visible&&m.push(y,mt,bt,G,Ht.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||ct.intersectsObject(y))){let mt=A.update(y),bt=y.material;if(k&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ht.copy(y.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ht.copy(mt.boundingSphere.center)),Ht.applyMatrix4(y.matrixWorld).applyMatrix4(Nt)),Array.isArray(bt)){let At=mt.groups;for(let Lt=0,zt=At.length;Lt<zt;Lt++){let Dt=At[Lt],se=bt[Dt.materialIndex];se&&se.visible&&m.push(y,mt,se,G,Ht.z,Dt)}}else bt.visible&&m.push(y,mt,bt,G,Ht.z,null)}}let nt=y.children;for(let mt=0,bt=nt.length;mt<bt;mt++)vi(nt[mt],P,G,k)}function Tr(y,P,G,k){let N=y.opaque,nt=y.transmissive,mt=y.transparent;f.setupLightsView(G),St===!0&&q.setGlobalState(v.clippingPlanes,G),k&&Tt.viewport(F.copy(k)),N.length>0&&Un(N,P,G),nt.length>0&&Un(nt,P,G),mt.length>0&&Un(mt,P,G),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Ar(y,P,G,k){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[k.id]===void 0&&(f.state.transmissionRenderTarget[k.id]=new fn(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Hi:qn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let nt=f.state.transmissionRenderTarget[k.id],mt=k.viewport||F;nt.setSize(mt.z,mt.w);let bt=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(Q),rt=v.getClearAlpha(),rt<1&&v.setClearColor(16777215,.5),v.clear(),et&&xt.render(G);let At=v.toneMapping;v.toneMapping=ci;let Lt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),f.setupLightsView(k),St===!0&&q.setGlobalState(v.clippingPlanes,k),Un(y,G,k),T.updateMultisampleRenderTarget(nt),T.updateRenderTargetMipmap(nt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Dt=0,se=P.length;Dt<se;Dt++){let ae=P[Dt],oe=ae.object,Fe=ae.geometry,le=ae.material,qt=ae.group;if(le.side===Hn&&oe.layers.test(k.layers)){let sn=le.side;le.side=Xe,le.needsUpdate=!0,yi(oe,G,k,Fe,le,qt),le.side=sn,le.needsUpdate=!0,zt=!0}}zt===!0&&(T.updateMultisampleRenderTarget(nt),T.updateRenderTargetMipmap(nt))}v.setRenderTarget(bt),v.setClearColor(Q,rt),Lt!==void 0&&(k.viewport=Lt),v.toneMapping=At}function Un(y,P,G){let k=P.isScene===!0?P.overrideMaterial:null;for(let N=0,nt=y.length;N<nt;N++){let mt=y[N],bt=mt.object,At=mt.geometry,Lt=k===null?mt.material:k,zt=mt.group;bt.layers.test(G.layers)&&yi(bt,P,G,At,Lt,zt)}}function yi(y,P,G,k,N,nt){y.onBeforeRender(v,P,G,k,N,nt),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(v,P,G,k,y,nt),N.transparent===!0&&N.side===Hn&&N.forceSinglePass===!1?(N.side=Xe,N.needsUpdate=!0,v.renderBufferDirect(G,P,k,N,y,nt),N.side=li,N.needsUpdate=!0,v.renderBufferDirect(G,P,k,N,y,nt),N.side=Hn):v.renderBufferDirect(G,P,k,N,y,nt),y.onAfterRender(v,P,G,k,N,nt)}function Ji(y,P,G){P.isScene!==!0&&(P=Yt);let k=It.get(y),N=f.state.lights,nt=f.state.shadowsArray,mt=N.state.version,bt=U.getParameters(y,N.state,nt,P,G),At=U.getProgramCacheKey(bt),Lt=k.programs;k.environment=y.isMeshStandardMaterial?P.environment:null,k.fog=P.fog,k.envMap=(y.isMeshStandardMaterial?W:M).get(y.envMap||k.environment),k.envMapRotation=k.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Lt===void 0&&(y.addEventListener("dispose",Vt),Lt=new Map,k.programs=Lt);let zt=Lt.get(At);if(zt!==void 0){if(k.currentProgram===zt&&k.lightsStateVersion===mt)return ot(y,bt),zt}else bt.uniforms=U.getUniforms(y),y.onBeforeCompile(bt,v),zt=U.acquireProgram(bt,At),Lt.set(At,zt),k.uniforms=bt.uniforms;let Dt=k.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Dt.clippingPlanes=q.uniform),ot(y,bt),k.needsLights=vt(y),k.lightsStateVersion=mt,k.needsLights&&(Dt.ambientLightColor.value=N.state.ambient,Dt.lightProbe.value=N.state.probe,Dt.directionalLights.value=N.state.directional,Dt.directionalLightShadows.value=N.state.directionalShadow,Dt.spotLights.value=N.state.spot,Dt.spotLightShadows.value=N.state.spotShadow,Dt.rectAreaLights.value=N.state.rectArea,Dt.ltc_1.value=N.state.rectAreaLTC1,Dt.ltc_2.value=N.state.rectAreaLTC2,Dt.pointLights.value=N.state.point,Dt.pointLightShadows.value=N.state.pointShadow,Dt.hemisphereLights.value=N.state.hemi,Dt.directionalShadowMap.value=N.state.directionalShadowMap,Dt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Dt.spotShadowMap.value=N.state.spotShadowMap,Dt.spotLightMatrix.value=N.state.spotLightMatrix,Dt.spotLightMap.value=N.state.spotLightMap,Dt.pointShadowMap.value=N.state.pointShadowMap,Dt.pointShadowMatrix.value=N.state.pointShadowMatrix),k.currentProgram=zt,k.uniformsList=null,zt}function H(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=ys.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function ot(y,P){let G=It.get(y);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function dt(y,P,G,k,N){P.isScene!==!0&&(P=Yt),T.resetTextureUnits();let nt=P.fog,mt=k.isMeshStandardMaterial?P.environment:null,bt=z===null?v.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:fi,At=(k.isMeshStandardMaterial?W:M).get(k.envMap||mt),Lt=k.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Dt=!!G.morphAttributes.position,se=!!G.morphAttributes.normal,ae=!!G.morphAttributes.color,oe=ci;k.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(oe=v.toneMapping);let Fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,le=Fe!==void 0?Fe.length:0,qt=It.get(k),sn=f.state.lights;if(St===!0&&(Ot===!0||y!==S)){let ln=y===S&&k.id===E;q.setState(k,y,ln)}let ee=!1;k.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==sn.state.version||qt.outputColorSpace!==bt||N.isBatchedMesh&&qt.batching===!1||!N.isBatchedMesh&&qt.batching===!0||N.isBatchedMesh&&qt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&qt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&qt.instancing===!1||!N.isInstancedMesh&&qt.instancing===!0||N.isSkinnedMesh&&qt.skinning===!1||!N.isSkinnedMesh&&qt.skinning===!0||N.isInstancedMesh&&qt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&qt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&qt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&qt.instancingMorph===!1&&N.morphTexture!==null||qt.envMap!==At||k.fog===!0&&qt.fog!==nt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==q.numPlanes||qt.numIntersection!==q.numIntersection)||qt.vertexAlphas!==Lt||qt.vertexTangents!==zt||qt.morphTargets!==Dt||qt.morphNormals!==se||qt.morphColors!==ae||qt.toneMapping!==oe||qt.morphTargetsCount!==le)&&(ee=!0):(ee=!0,qt.__version=k.version);let Ge=qt.currentProgram;ee===!0&&(Ge=Ji(k,P,N));let Zi=!1,rn=!1,Vs=!1,_e=Ge.getUniforms(),Rn=qt.uniforms;if(Tt.useProgram(Ge.program)&&(Zi=!0,rn=!0,Vs=!0),k.id!==E&&(E=k.id,rn=!0),Zi||S!==y){Tt.buffers.depth.getReversed()?(yt.copy(y.projectionMatrix),Gf(yt),Wf(yt),_e.setValue(R,"projectionMatrix",yt)):_e.setValue(R,"projectionMatrix",y.projectionMatrix),_e.setValue(R,"viewMatrix",y.matrixWorldInverse);let $n=_e.map.cameraPosition;$n!==void 0&&$n.setValue(R,Kt.setFromMatrixPosition(y.matrixWorld)),Ft.logarithmicDepthBuffer&&_e.setValue(R,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&_e.setValue(R,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,rn=!0,Vs=!0)}if(N.isSkinnedMesh){_e.setOptional(R,N,"bindMatrix"),_e.setOptional(R,N,"bindMatrixInverse");let ln=N.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),_e.setValue(R,"boneTexture",ln.boneTexture,T))}N.isBatchedMesh&&(_e.setOptional(R,N,"batchingTexture"),_e.setValue(R,"batchingTexture",N._matricesTexture,T),_e.setOptional(R,N,"batchingIdTexture"),_e.setValue(R,"batchingIdTexture",N._indirectTexture,T),_e.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&_e.setValue(R,"batchingColorTexture",N._colorsTexture,T));let Gs=G.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&ft.update(N,G,Ge),(rn||qt.receiveShadow!==N.receiveShadow)&&(qt.receiveShadow=N.receiveShadow,_e.setValue(R,"receiveShadow",N.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(Rn.envMap.value=At,Rn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&P.environment!==null&&(Rn.envMapIntensity.value=P.environmentIntensity),rn&&(_e.setValue(R,"toneMappingExposure",v.toneMappingExposure),qt.needsLights&&wt(Rn,Vs),nt&&k.fog===!0&&L.refreshFogUniforms(Rn,nt),L.refreshMaterialUniforms(Rn,k,tt,st,f.state.transmissionRenderTarget[y.id]),ys.upload(R,H(qt),Rn,T)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(ys.upload(R,H(qt),Rn,T),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&_e.setValue(R,"center",N.center),_e.setValue(R,"modelViewMatrix",N.modelViewMatrix),_e.setValue(R,"normalMatrix",N.normalMatrix),_e.setValue(R,"modelMatrix",N.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let ln=k.uniformsGroups;for(let $n=0,Jn=ln.length;$n<Jn;$n++){let lh=ln[$n];C.update(lh,Ge),C.bind(lh,Ge)}}return Ge}function wt(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function vt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(y,P,G){It.get(y.texture).__webglTexture=P,It.get(y.depthTexture).__webglTexture=G;let k=It.get(y);k.__hasExternalTextures=!0,k.__autoAllocateDepthBuffer=G===void 0,k.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),k.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,P){let G=It.get(y);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,G=0){z=y,I=P,D=G;let k=!0,N=null,nt=!1,mt=!1;if(y){let At=It.get(y);if(At.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(R.FRAMEBUFFER,null),k=!1;else if(At.__webglFramebuffer===void 0)T.setupRenderTarget(y);else if(At.__hasExternalTextures)T.rebindTextures(y,It.get(y.texture).__webglTexture,It.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Dt=y.depthTexture;if(At.__boundDepthTexture!==Dt){if(Dt!==null&&It.has(Dt)&&(y.width!==Dt.image.width||y.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(y)}}let Lt=y.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(mt=!0);let zt=It.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(zt[P])?N=zt[P][G]:N=zt[P],nt=!0):y.samples>0&&T.useMultisampledRTT(y)===!1?N=It.get(y).__webglMultisampledFramebuffer:Array.isArray(zt)?N=zt[G]:N=zt,F.copy(y.viewport),J.copy(y.scissor),X=y.scissorTest}else F.copy(kt).multiplyScalar(tt).floor(),J.copy($t).multiplyScalar(tt).floor(),X=re;if(Tt.bindFramebuffer(R.FRAMEBUFFER,N)&&k&&Tt.drawBuffers(y,N),Tt.viewport(F),Tt.scissor(J),Tt.setScissorTest(X),nt){let At=It.get(y.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+P,At.__webglTexture,G)}else if(mt){let At=It.get(y.texture),Lt=P||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,At.__webglTexture,G||0,Lt)}E=-1},this.readRenderTargetPixels=function(y,P,G,k,N,nt,mt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=It.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){Tt.bindFramebuffer(R.FRAMEBUFFER,bt);try{let At=y.texture,Lt=At.format,zt=At.type;if(!Ft.textureFormatReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-k&&G>=0&&G<=y.height-N&&R.readPixels(P,G,k,N,K.convert(Lt),K.convert(zt),nt)}finally{let At=z!==null?It.get(z).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(y,P,G,k,N,nt,mt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=It.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){let At=y.texture,Lt=At.format,zt=At.type;if(!Ft.textureFormatReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=y.width-k&&G>=0&&G<=y.height-N){Tt.bindFramebuffer(R.FRAMEBUFFER,bt);let Dt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Dt),R.bufferData(R.PIXEL_PACK_BUFFER,nt.byteLength,R.STREAM_READ),R.readPixels(P,G,k,N,K.convert(Lt),K.convert(zt),0);let se=z!==null?It.get(z).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,se);let ae=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Vf(R,ae,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Dt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,nt),R.deleteBuffer(Dt),R.deleteSync(ae),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,P=null,G=0){y.isTexture!==!0&&(Js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,y=arguments[1]);let k=Math.pow(2,-G),N=Math.floor(y.image.width*k),nt=Math.floor(y.image.height*k),mt=P!==null?P.x:0,bt=P!==null?P.y:0;T.setTexture2D(y,0),R.copyTexSubImage2D(R.TEXTURE_2D,G,0,0,mt,bt,N,nt),Tt.unbindTexture()},this.copyTextureToTexture=function(y,P,G=null,k=null,N=0){y.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture function signature has changed."),k=arguments[0]||null,y=arguments[1],P=arguments[2],N=arguments[3]||0,G=null);let nt,mt,bt,At,Lt,zt,Dt,se,ae,oe=y.isCompressedTexture?y.mipmaps[N]:y.image;G!==null?(nt=G.max.x-G.min.x,mt=G.max.y-G.min.y,bt=G.isBox3?G.max.z-G.min.z:1,At=G.min.x,Lt=G.min.y,zt=G.isBox3?G.min.z:0):(nt=oe.width,mt=oe.height,bt=oe.depth||1,At=0,Lt=0,zt=0),k!==null?(Dt=k.x,se=k.y,ae=k.z):(Dt=0,se=0,ae=0);let Fe=K.convert(P.format),le=K.convert(P.type),qt;P.isData3DTexture?(T.setTexture3D(P,0),qt=R.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(T.setTexture2DArray(P,0),qt=R.TEXTURE_2D_ARRAY):(T.setTexture2D(P,0),qt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,P.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,P.unpackAlignment);let sn=R.getParameter(R.UNPACK_ROW_LENGTH),ee=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ge=R.getParameter(R.UNPACK_SKIP_PIXELS),Zi=R.getParameter(R.UNPACK_SKIP_ROWS),rn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,At),R.pixelStorei(R.UNPACK_SKIP_ROWS,Lt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,zt);let Vs=y.isDataArrayTexture||y.isData3DTexture,_e=P.isDataArrayTexture||P.isData3DTexture;if(y.isRenderTargetTexture||y.isDepthTexture){let Rn=It.get(y),Gs=It.get(P),ln=It.get(Rn.__renderTarget),$n=It.get(Gs.__renderTarget);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,ln.__webglFramebuffer),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,$n.__webglFramebuffer);for(let Jn=0;Jn<bt;Jn++)Vs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,It.get(y).__webglTexture,N,zt+Jn),y.isDepthTexture?(_e&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,It.get(P).__webglTexture,N,ae+Jn),R.blitFramebuffer(At,Lt,nt,mt,Dt,se,nt,mt,R.DEPTH_BUFFER_BIT,R.NEAREST)):_e?R.copyTexSubImage3D(qt,N,Dt,se,ae+Jn,At,Lt,nt,mt):R.copyTexSubImage2D(qt,N,Dt,se,ae+Jn,At,Lt,nt,mt);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else _e?y.isDataTexture||y.isData3DTexture?R.texSubImage3D(qt,N,Dt,se,ae,nt,mt,bt,Fe,le,oe.data):P.isCompressedArrayTexture?R.compressedTexSubImage3D(qt,N,Dt,se,ae,nt,mt,bt,Fe,oe.data):R.texSubImage3D(qt,N,Dt,se,ae,nt,mt,bt,Fe,le,oe):y.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,N,Dt,se,nt,mt,Fe,le,oe.data):y.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,N,Dt,se,oe.width,oe.height,Fe,oe.data):R.texSubImage2D(R.TEXTURE_2D,N,Dt,se,nt,mt,Fe,le,oe);R.pixelStorei(R.UNPACK_ROW_LENGTH,sn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ee),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ge),R.pixelStorei(R.UNPACK_SKIP_ROWS,Zi),R.pixelStorei(R.UNPACK_SKIP_IMAGES,rn),N===0&&P.generateMipmaps&&R.generateMipmap(qt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(y,P,G=null,k=null,N=0){return y.isTexture!==!0&&(Js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,k=arguments[1]||null,y=arguments[2],P=arguments[3],N=arguments[4]||0),Js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,P,G,k,N)},this.initRenderTarget=function(y){It.get(y).__webglFramebuffer===void 0&&T.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?T.setTextureCube(y,0):y.isData3DTexture?T.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?T.setTexture2DArray(y,0):T.setTexture2D(y,0),Tt.unbindTexture()},this.resetState=function(){I=0,D=0,z=null,Tt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Ni=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rs=class extends tn{constructor(t=null,e=1,i=1,s,r,a,o,c,l=Be,h=Be,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fs=new ge,du=new ge,Yr=[],fu=new wn,H0=new ge,Ks=new ve,Ys=new hi,wa=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new In(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,H0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),fu.copy(t.boundingBox).applyMatrix4(fs),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fs),Ys.copy(t.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(i),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),du.multiplyMatrices(i,fs),Ks.matrixWorld=du,Ks.raycast(t,Yr);for(let a=0,o=Yr.length;a<o;a++){let c=Yr[a];c.instanceId=r,c.object=this,e.push(c)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new In(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rs(new Float32Array(s*this.count),s,this.count,Is,dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var lr=class extends Fi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ea=new B,Ta=new B,pu=new ge,$s=new Ui,$r=new hi,Ho=new B,mu=new B,Xc=class extends pn{constructor(t=new ze,e=new lr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ea.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(s),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;pu.copy(s).invert(),$s.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=h.getX(b),w=h.getX(b+1),x=Jr(this,t,$s,c,f,w);x&&e.push(x)}if(this.isLineLoop){let b=h.getX(g-1),m=h.getX(p),f=Jr(this,t,$s,c,b,m);f&&e.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let b=p,m=g-1;b<m;b+=l){let f=Jr(this,t,$s,c,b,b+1);f&&e.push(f)}if(this.isLineLoop){let b=Jr(this,t,$s,c,g-1,p);b&&e.push(b)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jr(n,t,e,i,s,r){let a=n.geometry.attributes.position;if(Ea.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),e.distanceSqToSegment(Ea,Ta,Ho,mu)>i)return;Ho.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ho);if(!(c<t.near||c>t.far))return{distance:c,point:mu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var gu=new B,bu=new B,Aa=class extends Xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)gu.fromBufferAttribute(e,s),bu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gu.distanceTo(bu);t.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ra=class extends tn{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Et:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new B,s=[],r=[],a=[],o=new B,c=new ge;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},hr=class extends mn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jc=class extends hr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Sl(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Zr=new B,Vo=new Sl,Go=new Sl,Wo=new Sl,Kc=class extends mn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Zr.subVectors(s[0],s[1]).add(s[0]),l=Zr);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);b<1e-4&&(b=1),g<1e-4&&(g=b),m<1e-4&&(m=b),Vo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,b,m),Go.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,b,m),Wo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,b,m)}else this.curveType==="catmullrom"&&(Vo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Go.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Wo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(Vo.calc(c),Go.calc(c),Wo.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function V0(n,t){let e=1-n;return e*e*t}function G0(n,t){return 2*(1-n)*n*t}function W0(n,t){return n*n*t}function er(n,t,e,i){return V0(n,t)+G0(n,e)+W0(n,i)}function q0(n,t){let e=1-n;return e*e*e*t}function X0(n,t){let e=1-n;return 3*e*e*n*t}function j0(n,t){return 3*(1-n)*n*n*t}function K0(n,t){return n*n*n*t}function nr(n,t,e,i,s){return q0(n,t)+X0(n,e)+j0(n,i)+K0(n,s)}var Ca=class extends mn{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends mn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(nr(t,s.x,r.x,a.x,o.x),nr(t,s.y,r.y,a.y,o.y),nr(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pa=class extends mn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends mn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends mn{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends mn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(er(t,s.x,r.x,a.x),er(t,s.y,r.y,a.y),er(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},La=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(xu(o,c.x,l.x,h.x,d.x),xu(o,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Kc,CubicBezierCurve:Ca,CubicBezierCurve3:Yc,EllipseCurve:hr,LineCurve:Pa,LineCurve3:$c,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Jc,SplineCurve:La}),Qc=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this}},Da=class extends Qc{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Pa(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ia(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Ca(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new La(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new hr(t,e,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Qr=new B,ta=new B,qo=new B,ea=new ai,Ua=class extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(_s*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:b,b:m,c:f}=ea;if(b.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),ea.getNormal(qo),d[0]=`${Math.round(b.x*s)},${Math.round(b.y*s)},${Math.round(b.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){let x=(w+1)%3,v=d[w],O=d[x],I=ea[h[w]],D=ea[h[x]],z=`${v}_${O}`,E=`${O}_${v}`;E in u&&u[E]?(qo.dot(u[E].normal)<=r&&(p.push(I.x,I.y,I.z),p.push(D.x,D.y,D.z)),u[E]=null):z in u||(u[z]={index0:l[w],index1:l[x],normal:qo.clone()})}}for(let g in u)if(u[g]){let{index0:b,index1:m}=u[g];Qr.fromBufferAttribute(o,b),ta.fromBufferAttribute(o,m),p.push(Qr.x,Qr.y,Qr.z),p.push(ta.x,ta.y,ta.z)}this.setAttribute("position",new Te(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Cs=class extends Da{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Da().fromJSON(s))}return this}},Y0={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=$u(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,p;if(i&&(r=tx(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return ur(r,a,e,o,c,p,0),a}};function $u(n,t,e,i,s){let r,a;if(s===ux(n,t,e,i)>0)for(r=t;r<e;r+=i)a=_u(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=_u(r,n[r],n[r+1],a);return a&&Ga(a,a.next)&&(fr(a),a=a.next),a}function ki(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ga(e,e.next)||Ee(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ur(n,t,e,i,s,r,a){if(!n)return;!a&&r&&rx(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?J0(n,i,s,r):$0(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),fr(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Z0(ki(n),t,e),ur(n,t,e,i,s,r,2)):a===2&&Q0(n,t,e,i,s,r):ur(ki(n),t,e,i,s,r,1);break}}}function $0(n){let t=n.prev,e=n,i=n.next;if(Ee(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=p&&gs(s,o,r,c,a,l,g.x,g.y)&&Ee(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function J0(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ee(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,b=o>c?o>l?o:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,f=tl(p,g,t,e,i),w=tl(b,m,t,e,i),x=n.prevZ,v=n.nextZ;for(;x&&x.z>=f&&v&&v.z<=w;){if(x.x>=p&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&gs(o,h,c,d,l,u,x.x,x.y)&&Ee(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=p&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&gs(o,h,c,d,l,u,v.x,v.y)&&Ee(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=b&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&gs(o,h,c,d,l,u,x.x,x.y)&&Ee(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=b&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&gs(o,h,c,d,l,u,v.x,v.y)&&Ee(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Z0(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Ga(s,r)&&Ju(s,i,i.next,r)&&dr(s,r)&&dr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),fr(i),fr(i.next),i=n=r),i=i.next}while(i!==n);return ki(i)}function Q0(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cx(a,o)){let c=Zu(a,o);a=ki(a,a.next),c=ki(c,c.next),ur(a,t,e,i,s,r,0),ur(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function tx(n,t,e,i){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=$u(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(ox(l));for(s.sort(ex),r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(n,t){return n.x-t.x}function nx(n,t){let e=ix(n,t);if(!e)return t;let i=Zu(e,n);return ki(i,i.next),ki(e,e.next)}function ix(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&gs(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),dr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&sx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function sx(n,t){return Ee(n.prev,n,t.prev)<0&&Ee(t.next,n,n.next)<0}function rx(n,t,e,i){let s=n;do s.z===0&&(s.z=tl(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ax(s)}function ax(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function tl(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ox(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gs(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function cx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lx(n,t)&&(dr(n,t)&&dr(t,n)&&hx(n,t)&&(Ee(n.prev,n,t.prev)||Ee(n,t.prev,t))||Ga(n,t)&&Ee(n.prev,n,n.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ga(n,t){return n.x===t.x&&n.y===t.y}function Ju(n,t,e,i){let s=ia(Ee(n,t,e)),r=ia(Ee(n,t,i)),a=ia(Ee(e,i,n)),o=ia(Ee(e,i,t));return!!(s!==r&&a!==o||s===0&&na(n,e,t)||r===0&&na(n,i,t)||a===0&&na(e,n,i)||o===0&&na(e,t,i))}function na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ia(n){return n>0?1:n<0?-1:0}function lx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ju(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dr(n,t){return Ee(n.prev,n,n.next)<0?Ee(n,t,n.next)>=0&&Ee(n,n.prev,t)>=0:Ee(n,t,n.prev)<0||Ee(n,n.next,t)<0}function hx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Zu(n,t){let e=new el(n.i,n.x,n.y),i=new el(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _u(n,t,e,i){let s=new el(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function el(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Pn=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];vu(t),yu(i,t);let a=t.length;e.forEach(vu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,yu(i,e[c]);let o=Y0.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function vu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Fa=class n extends ze{constructor(t=new Cs([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:dx,x,v=!1,O,I,D,z;f&&(x=f.getSpacedPoints(h),v=!0,u=!1,O=f.computeFrenetFrames(h,!1),I=new B,D=new B,z=new B),u||(m=0,p=0,g=0,b=0);let E=o.extractPoints(l),S=E.shape,F=E.holes;if(!Pn.isClockWise(S)){S=S.reverse();for(let et=0,ht=F.length;et<ht;et++){let R=F[et];Pn.isClockWise(R)&&(F[et]=R.reverse())}}let X=Pn.triangulateShape(S,F),Q=S;for(let et=0,ht=F.length;et<ht;et++){let R=F[et];S=S.concat(R)}function rt(et,ht,R){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ht,R)}let Z=S.length,st=X.length;function tt(et,ht,R){let Wt,pt,Ft,Tt=et.x-ht.x,Bt=et.y-ht.y,It=R.x-et.x,T=R.y-et.y,M=Tt*Tt+Bt*Bt,W=Tt*T-Bt*It;if(Math.abs(W)>Number.EPSILON){let at=Math.sqrt(M),_=Math.sqrt(It*It+T*T),A=ht.x-Bt/at,U=ht.y+Tt/at,L=R.x-T/_,$=R.y+It/_,lt=((L-A)*T-($-U)*It)/(Tt*T-Bt*It);Wt=A+Tt*lt-et.x,pt=U+Bt*lt-et.y;let q=Wt*Wt+pt*pt;if(q<=2)return new Et(Wt,pt);Ft=Math.sqrt(q/2)}else{let at=!1;Tt>Number.EPSILON?It>Number.EPSILON&&(at=!0):Tt<-Number.EPSILON?It<-Number.EPSILON&&(at=!0):Math.sign(Bt)===Math.sign(T)&&(at=!0),at?(Wt=-Bt,pt=Tt,Ft=Math.sqrt(M)):(Wt=Tt,pt=Bt,Ft=Math.sqrt(M/2))}return new Et(Wt/Ft,pt/Ft)}let Rt=[];for(let et=0,ht=Q.length,R=ht-1,Wt=et+1;et<ht;et++,R++,Wt++)R===ht&&(R=0),Wt===ht&&(Wt=0),Rt[et]=tt(Q[et],Q[R],Q[Wt]);let Ut=[],kt,$t=Rt.concat();for(let et=0,ht=F.length;et<ht;et++){let R=F[et];kt=[];for(let Wt=0,pt=R.length,Ft=pt-1,Tt=Wt+1;Wt<pt;Wt++,Ft++,Tt++)Ft===pt&&(Ft=0),Tt===pt&&(Tt=0),kt[Wt]=tt(R[Wt],R[Ft],R[Tt]);Ut.push(kt),$t=$t.concat(kt)}for(let et=0;et<m;et++){let ht=et/m,R=p*Math.cos(ht*Math.PI/2),Wt=g*Math.sin(ht*Math.PI/2)+b;for(let pt=0,Ft=Q.length;pt<Ft;pt++){let Tt=rt(Q[pt],Rt[pt],Wt);yt(Tt.x,Tt.y,-R)}for(let pt=0,Ft=F.length;pt<Ft;pt++){let Tt=F[pt];kt=Ut[pt];for(let Bt=0,It=Tt.length;Bt<It;Bt++){let T=rt(Tt[Bt],kt[Bt],Wt);yt(T.x,T.y,-R)}}}let re=g+b;for(let et=0;et<Z;et++){let ht=u?rt(S[et],$t[et],re):S[et];v?(D.copy(O.normals[0]).multiplyScalar(ht.x),I.copy(O.binormals[0]).multiplyScalar(ht.y),z.copy(x[0]).add(D).add(I),yt(z.x,z.y,z.z)):yt(ht.x,ht.y,0)}for(let et=1;et<=h;et++)for(let ht=0;ht<Z;ht++){let R=u?rt(S[ht],$t[ht],re):S[ht];v?(D.copy(O.normals[et]).multiplyScalar(R.x),I.copy(O.binormals[et]).multiplyScalar(R.y),z.copy(x[et]).add(D).add(I),yt(z.x,z.y,z.z)):yt(R.x,R.y,d/h*et)}for(let et=m-1;et>=0;et--){let ht=et/m,R=p*Math.cos(ht*Math.PI/2),Wt=g*Math.sin(ht*Math.PI/2)+b;for(let pt=0,Ft=Q.length;pt<Ft;pt++){let Tt=rt(Q[pt],Rt[pt],Wt);yt(Tt.x,Tt.y,d+R)}for(let pt=0,Ft=F.length;pt<Ft;pt++){let Tt=F[pt];kt=Ut[pt];for(let Bt=0,It=Tt.length;Bt<It;Bt++){let T=rt(Tt[Bt],kt[Bt],Wt);v?yt(T.x,T.y+x[h-1].y,x[h-1].x+R):yt(T.x,T.y,d+R)}}}ct(),St();function ct(){let et=s.length/3;if(u){let ht=0,R=Z*ht;for(let Wt=0;Wt<st;Wt++){let pt=X[Wt];Nt(pt[2]+R,pt[1]+R,pt[0]+R)}ht=h+m*2,R=Z*ht;for(let Wt=0;Wt<st;Wt++){let pt=X[Wt];Nt(pt[0]+R,pt[1]+R,pt[2]+R)}}else{for(let ht=0;ht<st;ht++){let R=X[ht];Nt(R[2],R[1],R[0])}for(let ht=0;ht<st;ht++){let R=X[ht];Nt(R[0]+Z*h,R[1]+Z*h,R[2]+Z*h)}}i.addGroup(et,s.length/3-et,0)}function St(){let et=s.length/3,ht=0;Ot(Q,ht),ht+=Q.length;for(let R=0,Wt=F.length;R<Wt;R++){let pt=F[R];Ot(pt,ht),ht+=pt.length}i.addGroup(et,s.length/3-et,1)}function Ot(et,ht){let R=et.length;for(;--R>=0;){let Wt=R,pt=R-1;pt<0&&(pt=et.length-1);for(let Ft=0,Tt=h+m*2;Ft<Tt;Ft++){let Bt=Z*Ft,It=Z*(Ft+1),T=ht+Wt+Bt,M=ht+pt+Bt,W=ht+pt+It,at=ht+Wt+It;Kt(T,M,W,at)}}}function yt(et,ht,R){c.push(et),c.push(ht),c.push(R)}function Nt(et,ht,R){Ht(et),Ht(ht),Ht(R);let Wt=s.length/3,pt=w.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);Yt(pt[0]),Yt(pt[1]),Yt(pt[2])}function Kt(et,ht,R,Wt){Ht(et),Ht(ht),Ht(Wt),Ht(ht),Ht(R),Ht(Wt);let pt=s.length/3,Ft=w.generateSideWallUV(i,s,pt-6,pt-3,pt-2,pt-1);Yt(Ft[0]),Yt(Ft[1]),Yt(Ft[3]),Yt(Ft[1]),Yt(Ft[2]),Yt(Ft[3])}function Ht(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function Yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zc[s.type]().fromJSON(s)),new n(i,t.options)}},dx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new Et(r,a),new Et(o,c),new Et(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],p=t[s*3+1],g=t[s*3+2],b=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Et(a,1-c),new Et(l,1-d),new Et(u,1-g),new Et(b,1-f)]:[new Et(o,1-c),new Et(h,1-d),new Et(p,1-g),new Et(m,1-f)]}};function fx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Na=class n extends ze{constructor(t=new Cs([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(r,3)),this.setAttribute("uv",new Te(a,2));function l(h){let d=s.length/3,u=h.extractPoints(e),p=u.shape,g=u.holes;Pn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=g.length;m<f;m++){let w=g[m];Pn.isClockWise(w)===!0&&(g[m]=w.reverse())}let b=Pn.triangulateShape(p,g);for(let m=0,f=g.length;m<f;m++){let w=g[m];p=p.concat(w)}for(let m=0,f=p.length;m<f;m++){let w=p[m];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let m=0,f=b.length;m<f;m++){let w=b[m],x=w[0]+d,v=w[1]+d,O=w[2]+d;i.push(x,v,O),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return px(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];i.push(a)}return new n(i,t.curveSegments)}};function px(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}function sa(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gh:r=t,o=2*e-i;break;case bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,c=2*i-e;break;case bh:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),b=g*g,m=b*g,f=-u*m+2*u*b-u*g,w=(1+u)*m+(-1.5-2*u)*b+(-.5+u)*g+1,x=(-1-p)*m+(1.5+p)*b+.5*g,v=p*m-p*b;for(let O=0;O!==o;++O)r[O]=f*a[h+O]+w*a[l+O]+x*a[c+O]+v*a[d+O];return r}},il=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},sl=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ha:e=this.InterpolantFactoryMethodDiscrete;break;case Pc:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return Pc;case this.InterpolantFactoryMethodSmooth:return po}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&mx(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let b=e[d+g];if(b!==e[u+g]||b!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Pc;var Oi=class extends En{constructor(t,e,i){super(t,e,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=ha;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends En{};rl.prototype.ValueTypeName="color";var al=class extends En{};al.prototype.ValueTypeName="number";var ol=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ka=class extends En{InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends En{constructor(t,e,i){super(t,e,i)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ha;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends En{};cl.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},gx=new ll,hl=class{constructor(t){this.manager=t!==void 0?t:gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var wl="\\[\\]\\.:\\/",bx=new RegExp("["+wl+"]","g"),El="[^"+wl+"]",xx="[^"+wl.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",El),vx=/(WCOD+)?/.source.replace("WCOD",xx),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),Sx=new RegExp("^"+_x+vx+yx+Mx+"$"),wx=["material","materials","bones","map"],ul=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=ul;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var Mu=new ge,Oa=class{constructor(t,e,i=0,s=1/0){this.ray=new Ui(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(t,e=!0,i=[]){return dl(t,this,i,e),i.sort(Su),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)dl(t[s],this,i,e);return i.sort(Su),i}};function Su(n,t){return n.distance-t.distance}function dl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)dl(r[a],t,e,!0)}}var zi=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ba=class extends Xn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wa=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(e)?o(t):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(f){r=f.instance,r.exports.__wasm_call_ctors()});function o(f){for(var w=new Uint8Array(f.length),x=0;x<f.length;++x){var v=f.charCodeAt(x);w[x]=v>96?v-97:v>64?v-39:v+4}for(var O=0,x=0;x<f.length;++x)w[O++]=w[x]<60?i[w[x]]:(w[x]-60)*64+w[++x];return w.buffer.slice(0,O)}function c(f,w,x,v,O,I,D){var z=f.exports.sbrk,E=v+3&-4,S=z(E*O),F=z(I.length),J=new Uint8Array(f.exports.memory.buffer);J.set(I,F);var X=w(S,v,O,F,I.length);if(X==0&&D&&D(S,E,O),x.set(J.subarray(S,S+v*O)),z(S-z(0)),X!=0)throw new Error("Malformed buffer data: "+X)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function p(f){var w={object:new Worker(f),pending:0,requests:{}};return w.object.onmessage=function(x){var v=x.data;w.pending-=v.count,w.requests[v.id][v.action](v.value),delete w.requests[v.id]},w}function g(f){for(var w="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),x=new Blob([w],{type:"text/javascript"}),v=URL.createObjectURL(x),O=d.length;O<f;++O)d[O]=p(v);for(var O=f;O<d.length;++O)d[O].object.postMessage({});d.length=f,URL.revokeObjectURL(v)}function b(f,w,x,v,O){for(var I=d[0],D=1;D<d.length;++D)d[D].pending<I.pending&&(I=d[D]);return new Promise(function(z,E){var S=new Uint8Array(x),F=++u;I.pending+=f,I.requests[F]={resolve:z,reject:E},I.object.postMessage({id:F,count:f,size:w,source:S,mode:v,filter:O},[S.buffer])})}function m(f){var w=f.data;self.ready.then(function(x){if(!w.id)return self.close();try{var v=new Uint8Array(w.count*w.size);c(x,x.exports[w.mode],v,w.count,w.size,w.source,x.exports[w.filter]),self.postMessage({id:w.id,count:w.count,action:"resolve",value:v},[v.buffer])}catch(O){self.postMessage({id:w.id,count:w.count,action:"reject",value:O})}})}return{ready:a,supported:!0,useWorkers:function(f){g(f)},decodeVertexBuffer:function(f,w,x,v,O){c(r,r.exports.meshopt_decodeVertexBuffer,f,w,x,v,r.exports[l[O]])},decodeIndexBuffer:function(f,w,x,v){c(r,r.exports.meshopt_decodeIndexBuffer,f,w,x,v)},decodeIndexSequence:function(f,w,x,v){c(r,r.exports.meshopt_decodeIndexSequence,f,w,x,v)},decodeGltfBuffer:function(f,w,x,v,O,I){c(r,r.exports[h[O]],f,w,x,v,r.exports[l[I]])},decodeGltfBufferAsync:function(f,w,x,v,O){return d.length>0?b(f,w,x,h[v],l[O]):a.then(function(){var I=new Uint8Array(f*w);return c(r,r.exports[h[v]],I,f,w,x,r.exports[l[O]]),I})}}})();var Le=1.55,fe={dim:{value:1},shade:{value:null},shadeOn:{value:0},size:{value:new Et(1,1)},sim:{value:0},ramp:{value:null},netv:{value:null},heat0:{value:null},heat1:{value:null}},Ex=n=>new ce().setStyle(n,fi);async function qa(n){let t=await fetch(n);if(!t.ok)throw Error(n);await Wa.ready;let e=new Uint8Array(await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),i=new DataView(e.buffer).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(e.subarray(4,4+i))),r=e.subarray(4+i);return s.bytes=([a,o])=>r.subarray(a,a+o),s.vb=([a,o,c,l])=>{let h=new Uint8Array(c*l);return Wa.decodeVertexBuffer(h,c,l,r.subarray(a,a+o)),h.buffer},s.ib=([a,o,c])=>{let l=new Uint8Array(c*4);return Wa.decodeIndexBuffer(l,c,4,r.subarray(a,a+o)),new Uint32Array(l.buffer)},s.geo={},s}var Ds=new ze;Ds.setAttribute("position",new Te([0,0,0,1,0,0,1,0,1,0,0,1],3));Ds.setAttribute("normal",new Te([0,1,0,0,1,0,0,1,0,0,1,0],3));Ds.setIndex([0,2,1,0,3,2]);function nd(n,t,e){let i=new pr;return i.index=Ds.index,i.attributes.position=Ds.attributes.position,i.attributes.normal=Ds.attributes.normal,i.setAttribute("seg",new In(n,4)),i.setAttribute("wid",new In(t,1)),i.setAttribute("net",new In(e,1)),i.instanceCount=t.length,i}function id(n,t,e){let i=new ze,s=new Float32Array(n.length);for(let r=1;r<s.length;r+=3)s[r]=1;return i.setAttribute("position",new ye(n,3)),i.setAttribute("normal",new ye(s,3)),i.setAttribute("net",new ye(t,1)),i.setIndex(new ye(e,1)),i}function td(n,t){let e=new Uint16Array(n.vb(t)),i=t[2],s=new Float32Array(i*4),r=new Float32Array(i),a=new Float32Array(i),o=n.q/65535;for(let c=0;c<i;c++){for(let l=0;l<4;l++)s[c*4+l]=e[c*6+l]*o-2;r[c]=e[c*6+4]/1e3,a[c]=e[c*6+5]}return nd(s,r,a)}function Tx(n,t){let e=n.bytes(t.p),i=e.length/4,s=new Uint32Array(n.vb(t.r)),r=new Uint16Array(n.vb(t.a)),a=n.q/65535,o=w=>{let x=e[w]|e[w+2*i]<<8;return x&1?-(x+1)/2:x/2},c=[],l=0,h=0,d=0;for(let w=0;w<s.length;w+=2){let x=s[w],v=[];for(let I=0,D=0,z=0;I<x;I++,l++)v.push(new Et(D+=o(l),z+=o(l+i)));let O=Pn.triangulateShape(v.slice(),[]);c.push([v,O,s[w+1]]),h+=x*s[w+1],d+=O.length*3*s[w+1]}let u=new Float32Array(h*3),p=new Float32Array(h),g=new Uint32Array(d),b=0,m=0,f=0;for(let[w,x,v]of c)for(let O=0;O<v;O++,f+=4){let I=r[f]*a-2,D=r[f+1]*a-2,z=b;for(let E of w)u[b*3]=E.x*a+I,u[b*3+2]=E.y*a+D,p[b++]=r[f+2];for(let[E,S,F]of x)g[m++]=E+z,g[m++]=S+z,g[m++]=F+z}return id(u,p,g)}function mr(n,t){return n.geo[t]??=t=="holes"?{s:td(n,n.holes)}:(e=>e?{s:e.s&&td(n,e.s),p:e.p&&Tx(n,e)}:{})(n.layers[t])}var sd=n=>{let t=new Cs;return n.o.forEach(([e,i],s)=>s?t.lineTo(e,i):t.moveTo(e,i)),t},Tl=n=>n.geo.face??=(()=>{let t=new Na(sd(n));t.rotateX(Math.PI/2);let e=t.attributes.normal;for(let i=0;i<e.count;i++)e.setXYZ(i,0,1,0);return t.setAttribute("net",new ye(new Float32Array(e.count),1)),t})(),Al=(n,t,e)=>{let i=new Fa(sd(n),{depth:e-t,bevelEnabled:!1});return i.rotateX(Math.PI/2),i.translate(0,e,0),i.setAttribute("net",new ye(new Float32Array(i.attributes.position.count),1)),i};function Ax(n){let t=mr(n,"holes").s,e=t.attributes.seg.array,i=t.attributes.wid.array,s=1.25,r=Math.ceil((n.w+2)/s),a=Math.ceil((n.h+2)/s),o=Array.from({length:r*a},()=>[]),c=(b,m)=>Math.max(0,Math.min(m-1,Math.floor((b+1)/s)));for(let b=0;b<i.length;b++){let m=i[b]/2+.25,f=e.subarray(b*4,b*4+4);for(let w=c(Math.min(f[1],f[3])-m,a);w<=c(Math.max(f[1],f[3])+m,a);w++)for(let x=c(Math.min(f[0],f[2])-m,r);x<=c(Math.max(f[0],f[2])+m,r);x++)o[w*r+x].push(b)}let l=new Float32Array(r*a*4),h=256,d=Math.max(1,Math.ceil(o.reduce((b,m)=>b+m.length,0)*2/h)),u=new Float32Array(h*d*4),p=0;o.forEach((b,m)=>{l[m*4]=p,l[m*4+1]=b.length;for(let f of b)u.set(e.subarray(f*4,f*4+4),p*8),u[p*8+4]=i[f]/2,p++});let g=(b,m,f)=>{let w=new Rs(b,m,f,Ze,dn);return w.needsUpdate=!0,{value:w}};return{hg:g(l,r,a),hi:g(u,h,d),hc:{value:s}}}var Rx=`uniform highp sampler2D hg,hi; uniform float hc; varying vec2 vB;
float cut(){ ivec2 c=ivec2(floor((vB+1.)/hc)),z=textureSize(hg,0); if(c.x<0||c.y<0||c.x>=z.x||c.y>=z.y) return 1.; vec4 g=texelFetch(hg,c,0); float m=1e3; for(int i=0;i<int(g.y);i++){ int k=(int(g.x)+i)*2; vec4 s=texelFetch(hi,ivec2(k%256,k/256),0); float r=texelFetch(hi,ivec2(k%256+1,k/256),0).x; vec2 u=s.zw-s.xy,p=vB-s.xy; m=min(m,length(p-u*clamp(dot(p,u)/max(dot(u,u),1e-9),0.,1.))-r); } return clamp(.5+m/max(length(fwidth(vB))*.7,1e-6),0.,1.); }`,rd=`
uniform float dim,shadeOn; uniform sampler2D shade; uniform vec2 size;
vec3 light(vec3 c,vec3 n,vec3 w,float gloss,float shine,float occ){ vec3 v=normalize(cameraPosition-w); if(dot(n,v)<0.) n=-n; float d=max(dot(n,normalize(vec3(-.45,.85,.35))),0.)+.35*max(dot(n,normalize(vec3(.3,-.9,-.3))),0.); vec3 r=reflect(-v,n); float s=pow(max(dot(r,normalize(vec3(-.35,.75,-.55))),0.),gloss)+.5*pow(max(dot(r,normalize(vec3(.6,.7,.1))),0.),gloss*1.6); return c*(.42+.66*d)*occ+shine*s*occ*mix(vec3(1.),c*1.6,.55); }`,Cx=`uniform float sim,role; uniform sampler2D ramp,netv,heat0,heat1;
vec3 paint(vec3 c,float k,vec2 b,float up){ float l=dot(c,vec3(.3,.55,.15));
  if(sim<1.5){ if(role<.5) return vec3(l*.24+.045); int i=int(k+.5); vec4 q=texelFetch(netv,ivec2(i&255,i>>8),0); return q.g<.5?vec3(.13):texture2D(ramp,vec2(q.r*.996+.002,.5)).rgb*(role>1.5?1.1:.86+.4*l); }
  if(role>1.5) return c; if(sim>2.5) return vec3(l*.34+.02); float t=(up>0.?texture2D(heat1,b/size):texture2D(heat0,b/size)).r; return texture2D(ramp,vec2(t*.996+.002,.5)).rgb*(.76+.5*l); }`,Px="float occ(vec2 b){ return mix(1.,texture2D(shade,b/size).r,shadeOn); }";function Us(n,t,{stroke:e=!1,lit:i=1,gloss:s=30,shine:r=.1,top:a=0,op:o={value:1},hot:c={value:-1},write:l=0,only:h=0,not:d=0,solid:u=!1,role:p=0}={}){n.hu??=Ax(n);let g=new Re({side:2,transparent:!u,depthWrite:u,uniforms:{color:{value:Ex(t)},lit:{value:i},gloss:{value:s},shine:{value:r},top:{value:a},role:{value:p},op:o,hot:c,...n.hu,...fe},vertexShader:e?"attribute vec4 seg; attribute float wid,net; varying vec2 vB,vP; varying float vK,vL,vR; varying vec3 vN,vW; void main(){ vK=net; vec2 a=seg.xy,b=seg.zw,d=b-a; float L=length(d); vec2 u=L>1e-5?d/L:vec2(1.,0.); vR=wid*.5; vL=L; float e=vR*1.06+.004,x=position.x<.5?-e:L+e,y=(position.z-.5)*2.*e; vP=vec2(x,y); vec2 p=a+u*x+vec2(-u.y,u.x)*y; vB=p; vN=mat3(modelMatrix)*vec3(0.,1.,0.); vec4 w=modelMatrix*vec4(p.x,0.,p.y,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }":"attribute float net; varying vec2 vB; varying float vK; varying vec3 vN,vW; void main(){ vK=net; vB=position.xz; vN=mat3(modelMatrix)*normal; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform vec3 color; uniform float lit,gloss,shine,top,op,hot; varying float vK; varying vec3 vN,vW; ${e?"varying vec2 vP; varying float vL,vR;":""} ${Rx} ${rd} ${Px} ${Cx}
      void main(){ float al=1.; ${e?"float q=length(vec2(vP.x-clamp(vP.x,0.,vL),vP.y))-vR; al=clamp(.5-q/max(fwidth(q),1e-5),0.,1.);":""} al*=cut(); if(al<.02) discard; vec3 c=color; float o=top>.5?occ(vB):1.; bool h=hot>.5&&abs(vK-hot)<.5; if(h) c=mix(c,vec3(1.),.6); if(lit>.5) c=light(c,normalize(vN),vW,gloss,shine,o); if(sim>.5){ c=paint(c,vK,vB,vN.y); if(h) c=mix(c,vec3(1.),.5); } gl_FragColor=vec4(c*dim,al*op); }`});return u&&(g.alphaToCoverage=!0),l&&(g.stencilWrite=!0,g.stencilRef=l,g.stencilZPass=Nu),(h||d)&&(g.stencilWrite=!0,g.stencilRef=h||d,g.stencilFunc=h?ku:Ou),g}function Gi(n,t,e,i,s={}){let r=new Oe,a=mr(n,t);for(let o of["p","s"])if(a[o]){let c=new ve(a[o],Us(n,e,{...s,stroke:o=="s"}));c.frustumCulled=!1,c.renderOrder=i,r.add(c)}return r}function ad(n,t,e){let i=new pr,s=18,r=[],a=[],o=mr(n,"holes").s;for(let l=0;l<=s;l++){let h=l/s*2*Math.PI;r.push(Math.cos(h),0,Math.sin(h),Math.cos(h),1,Math.sin(h)),l<s&&a.push(2*l,2*l+1,2*l+2,2*l+1,2*l+3,2*l+2)}i.setAttribute("position",new Te(r,3)),i.setIndex(a);for(let l of["seg","wid","net"])i.setAttribute(l,o.attributes[l]);i.instanceCount=o.instanceCount;let c=new ve(i,new Re({side:2,transparent:!0,uniforms:{span:t,op:e,...fe},vertexShader:"attribute vec4 seg; attribute float wid,net; uniform vec2 span; varying vec3 vN,vW; varying float vK; void main(){ vK=net; vec2 u=seg.zw-seg.xy,q=position.xz,c=dot(q,u)>0.?seg.zw:seg.xy,p=c+q*wid*.5; vN=vec3(-q.x,0.,-q.y); float y=mix(span.x,span.y,position.y); if(vK<.5&&span.y-span.x>3.) p=vec2(-1e4); vec4 w=modelMatrix*vec4(p.x,y,p.y,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform float op; varying vec3 vN,vW; varying float vK; uniform float sim; ${rd} void main(){ vec3 c=vK>.5?vec3(.78,.76,.70):vec3(.55,.52,.36); c=light(c,normalize(vN),vW,20.,.25,.8); if(sim>.5) c=vec3(dot(c,vec3(.33))*.4); gl_FragColor=vec4(c*dim,op); }`}));return c.frustumCulled=!1,c}var Ix=([n,t,e])=>{let i=Math.max(n,t,e)/255,s=i?1-Math.min(n,t,e)/255/i:0;return s>.38&&s<.85&&i>.8&&i<.9&&n>t&&t>e&&t>.6*n||s<.17&&i>.5&&i<.9?1:0},Lx=`
float soft(vec2 p,vec2 c,vec2 h,float b){ vec2 q=(h-abs(p-c))/b; return smoothstep(-1.,1.,q.x)*smoothstep(-1.,1.,q.y); }
vec3 room(vec3 r,float b){ float s=mix(.10,.62,smoothstep(-.7,.95,r.y)); if(r.y>.02){ vec2 p=r.xz/r.y; s+=1.45*soft(p,vec2(-.55,-.75),vec2(.55,.8),b)*smoothstep(.02,.25,r.y); s+=.9*soft(p,vec2(1.5,.3),vec2(.35,1.4),b)*smoothstep(.02,.25,r.y); } float a=atan(r.x,r.z); s+=.55*soft(vec2(a,r.y),vec2(-.9,.12),vec2(.42,.5),b*.6)+.35*soft(vec2(a,r.y),vec2(1.7,.1),vec2(.3,.45),b*.6); return s*mix(vec3(.94,.97,1.05),vec3(1.05,1.,.94),smoothstep(-.4,.9,r.y)); }`;function Dx(){return new Re({side:2,transparent:!1,uniforms:{...fe,glass:{value:0}},vertexShader:"attribute float hl,tv; attribute vec4 color; varying vec4 vC; varying float vH,vT; varying vec3 vN,vW; void main(){ vH=hl; vT=tv; vC=color; vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vN=mat3(modelMatrix)*mat3(instanceMatrix)*normal; vec4 q=viewMatrix*w; q.xyz*=1.-dot(sqrt(color.rgb),vec3(.3,.55,.15))*.05/max(1.,length(q.xyz)); gl_Position=projectionMatrix*q; }",fragmentShader:`uniform float dim,shadeOn; uniform sampler2D shade; uniform vec2 size; uniform float sim,glass; uniform sampler2D ramp; varying vec4 vC; varying float vH,vT; varying vec3 vN,vW; ${Lx}
      void main(){ vec3 n=normalize(vN),v=normalize(cameraPosition-vW); if(dot(n,v)<0.) n=-n;
        if(sim>.5){ float d=.42+.45*max(dot(n,normalize(vec3(-.42,.8,.42))),0.)+.2*max(dot(n,normalize(vec3(.7,.25,.55))),0.),l=sqrt(dot(vC.rgb,vec3(.3,.55,.15))),r=pow(1.-max(dot(n,v),0.),3.); vec3 b=sim>1.5&&sim<2.5?texture2D(ramp,vec2(vT*.996+.002,.5)).rgb*(.42+.68*d)+r*.07:vec3((.045+.15*l)*(.5+d)+r*.05); gl_FragColor=vec4(b*mix(dim,1.,min(vH*2.,1.))+vH*(.07+.16*max(n.y,0.)),glass>.5?min(1.,.05+.3*r+.75*vH):1.); return; }
        float m=vC.a,rough=mix(.42,.2,m),nv=max(dot(n,v),0.); vec3 c=vC.rgb,f0=mix(vec3(.045),c,m);
        float up=smoothstep(.5,.9,n.y),o=texture2D(shade,(vW.xz+size*.5+n.xz*.4*(1.-up))/size).r; o=mix(1.,mix(mix(o,1.,smoothstep(0.,4.5,abs(vW.y-.8)-.8)),o,up),shadeOn);
        vec3 d=mix(vec3(.20,.21,.23),vec3(.72,.72,.70),n.y*.5+.5)+vec3(1.02,1.,.95)*max(dot(n,normalize(vec3(-.42,.8,.42))),0.)+.28*max(dot(n,normalize(vec3(.7,.25,.55))),0.);
        vec3 f=f0+(1.-f0)*pow(1.-nv,5.)*(1.-rough)*.8; vec3 e=c*d*(1.-m*.82)*o+room(reflect(-v,n),rough)*f*mix(.35,1.,o);
        e*=mix(dim,1.,min(vH*2.,1.)); float g=dot(e,vec3(.3,.55,.15)); e=mix(e,vec3(.30+.62*g/(g+.35)+.12*max(n.y,0.)),vH*.92); e=(e*(2.51*e+.03))/(e*(2.43*e+.59)+.14); gl_FragColor=vec4(pow(clamp(e,0.,1.),vec3(1./2.2)),1.); }`})}var Ux=new ui(1,1,1);function Fx(n,t){let e=n.protos[t],i=n.vb(e.v),s=e.v[2],r=new Uint16Array(i),a=new Int8Array(i),o=new Float32Array(s*3),c=new Int8Array(s*4),l=new Uint8Array(s*4),h=n.lin??=n.pal.map(u=>[...new ce(u[0]/255,u[1]/255,u[2]/255).convertSRGBToLinear().toArray().map(p=>Math.round(Math.min(1,p)*255)),Ix(u)*255]);for(let u=0;u<s;u++){for(let p=0;p<3;p++)o[u*3+p]=r[u*6+p]/65535*e.s+e.lo[p],c[u*4+p]=a[u*12+8+p];l.set(h[r[u*6+3]],u*4)}let d=new ze;return d.setAttribute("position",new ye(o,3)),d.setAttribute("normal",new ye(c,4,!0)),d.setAttribute("color",new ye(l,4,!0)),d.setIndex(new ye(n.ib(e.i),1)),d}function od(n){let t=new Oe,e=Dx(),i=new Map,s=new Map,r=(c,l)=>{let h=new In(new Float32Array(l.length),1);c.setAttribute("hl",h);let d=new In(new Float32Array(l.length),1);c.setAttribute("tv",d),l.forEach(([p],g)=>{p>=0&&(s.get(p)??s.set(p,[]).get(p)).push([d,g])});let u=new wa(c,e,l.length);l.forEach(([p,g],b)=>{u.setMatrixAt(b,g),p>=0&&(i.get(p)??i.set(p,[]).get(p)).push([h,b])}),u.computeBoundingSphere(),t.add(u)};n.protos.forEach((c,l)=>r(Fx(n,l),c.at.map(h=>[h[0],new ge().set(h[1],h[4],h[7],h[10],h[2],h[5],h[8],h[11],h[3],h[6],h[9],h[12],0,0,0,1)])));let a=n.parts.map((c,l)=>[c,l]).filter(([c])=>!c[10]&&c[9]-c[8]>.1);if(a.length){let c=Ux.clone(),l=c.attributes.position.count,h=new Float32Array(l*4).fill(.022);for(let d=3;d<h.length;d+=4)h[d]=0;c.setAttribute("color",new ye(h,4)),r(c,a.map(([d,u])=>[u,new ge().makeScale(d[6]-d[4],d[9]-d[8],d[7]-d[5]).setPosition((d[4]+d[6])/2,(d[8]+d[9])/2,(d[5]+d[7])/2)]))}let o=new Map;return t.light=c=>{for(let[l,h]of o)if(c.get(l)!==h)for(let[d,u]of i.get(l)??[])d.setX(u,0),d.needsUpdate=!0;for(let[l,h]of c)if(o.get(l)!==h)for(let[d,u]of i.get(l)??[])d.setX(u,h),d.needsUpdate=!0;o=c},t.glass=c=>{e.uniforms.glass.value=+c,e.transparent=c,e.depthWrite=!c;for(let l of t.children)l.renderOrder=c?300:0},t.warm=c=>{for(let[l,h]of s)for(let[d,u]of h)d.setX(u,c(l)),d.needsUpdate=!0},t}function cd(n,t){let e=n.parts.filter(g=>g[0][0]=="U"&&g[2]&&(g[6]-g[4])*(g[7]-g[5])>10&&g[10]),i=[...new Set(e.map(g=>g[2]))],s=48,r=768,a=document.createElement("canvas");if(!e.length)return new Oe;a.width=r,a.height=s*i.length;let o=a.getContext("2d");o.font='400 34px "Roboto Mono",monospace',o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff";let c=i.map((g,b)=>(o.fillText(g,r/2,(b+.5)*s,r-8),Math.min(o.measureText(g).width+8,r))),l=new Ra(a);l.anisotropy=t;let h=[],d=[],u=[];for(let g of e){let b=i.indexOf(g[2]),m=g[6]-g[4],f=g[7]-g[5],w=f>m*1.05,x=w?m:f,v=Math.min(x*.7/c[b],x*.2/s),O=c[b]*v/2,I=s*v/2,D=(g[4]+g[6])/2,z=(g[5]+g[7])/2,E=g[9]+.012,S=h.length/3;for(let[F,J]of[[-1,1],[1,1],[1,-1],[-1,-1]])h.push(D+(w?J*I:F*O),E,z+(w?-F*O:J*I)),d.push(.5+F*c[b]/r/2,1-(b+.5+J*.5)/i.length);u.push(S,S+1,S+2,S,S+2,S+3)}let p=new ze;return p.setAttribute("position",new Te(h,3)),p.setAttribute("uv",new Te(d,2)),p.setIndex(u),new ve(p,new Re({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,uniforms:{map:{value:l},dim:fe.dim},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D map; uniform float dim; varying vec2 vU; void main(){ float a=texture2D(map,vU).a; if(a<.02) discard; gl_FragColor=vec4(vec3(.72)*dim,a*.8); }"}))}function ld(n,t,e,i){let s=Math.min(9,1024/Math.max(t.w,t.h)),r=Math.round(t.w*s),a=Math.round(t.h*s),o=Math.max(...t.parts.map(v=>v[9]))+1,c={depthBuffer:!0,minFilter:Je,magFilter:Je},l=new fn(r,a,{...c,minFilter:Be,magFilter:Be}),h=new fn(r,a,{...c,depthBuffer:!1}),d=new cr(0,t.w,-t.h,0,0,o+5),u=new Ni,p=e.parent;d.position.set(t.e[0],o+2,t.e[1]),d.rotation.set(-Math.PI/2,0,0),d.updateMatrixWorld();let g=[n.getRenderTarget(),n.getClearColor(new ce),n.getClearAlpha()];u.overrideMaterial=new Re({side:2,uniforms:{hi:{value:o}},vertexShader:`varying float vY; void main(){ vec4 p=vec4(position,1.);
#ifdef USE_INSTANCING
p=instanceMatrix*p;
#endif
vY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:"uniform float hi; varying float vY; void main(){ float h=clamp((vY-1.6)/hi,0.,.999)*255.; gl_FragColor=vec4(floor(h)/255.,fract(h),0.,1.); }"}),u.add(e),n.setRenderTarget(l),n.setClearColor(0,1),n.clear(),n.render(u,d),p.add(e);let b=new ve(new di(2,2),new Re({depthTest:!1,depthWrite:!1,uniforms:{t:{value:l.texture},hi:{value:o},mm:{value:new Et(1/t.w,1/t.h)}},vertexShader:"varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`uniform sampler2D t; uniform float hi; uniform vec2 mm; varying vec2 vU; float h(vec2 u){ vec2 c=texture2D(t,u).rg; return (c.r*255.+c.g)/255.*hi; }
    void main(){ float h0=h(vU),s=0.,n=0.,j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453); for(int i=0;i<20;i++){ float a=(float(i)+j)*.31416,m=0.; vec2 v=vec2(cos(a),sin(a)); for(int k=1;k<=9;k++){ float r=.16*pow(1.62,float(k)+j-1.); vec2 u=vU+v*r*mm; if(u.x<0.||u.y<0.||u.x>1.||u.y>1.) break; m=max(m,(h(u)-h0)/r); } float w=1.+.7*dot(v,normalize(vec2(-.6,.45))); s+=w*(1.-m/sqrt(1.+m*m)); n+=w; } gl_FragColor=vec4(vec3(mix(.12,1.,pow(s/n,1.15))),1.); }`})),m=new Ni;m.add(b),b.frustumCulled=!1,h.scissorTest=!0,n.setRenderTarget(h),n.setClearColor(16777215,1),h.scissor.set(0,0,r,a),n.clear(),n.setRenderTarget(g[0]),n.setClearColor(g[1],g[2]);let f=12,w=0,x=()=>{let v=Math.floor(a*w/f),O=Math.floor(a*(w+1)/f);h.scissor.set(0,v,r,O-v);let I=n.getRenderTarget(),D=n.autoClear;n.autoClear=!1,n.setRenderTarget(h),n.render(m,d),n.setRenderTarget(I),n.autoClear=D,++w<f?requestAnimationFrame(x):(l.dispose(),b.material.dispose(),i())};h.texture.flipY=!1,fe.shade.value=h.texture,fe.size.value.set(t.w,t.h),requestAnimationFrame(x)}function hd(n,t,e,i,s){let r=mr(n,t),a=s,o=0;if(r.s){let c=r.s.attributes.seg.array,l=r.s.attributes.wid.array,h=r.s.attributes.net.array;for(let d=0,u=0;d<l.length;d++,u+=4){let p=l[d]/2+a,g=c[u],b=c[u+1],m=c[u+2],f=c[u+3];if(e<Math.min(g,m)-p||e>Math.max(g,m)+p||i<Math.min(b,f)-p||i>Math.max(b,f)+p)continue;let w=m-g,x=f-b,v=w*w+x*x,O=v?Math.max(0,Math.min(1,((e-g)*w+(i-b)*x)/v)):0,I=Math.hypot(e-g-O*w,i-b-O*x)-l[d]/2;if(I<a&&(a=I,o=h[d],I<=0))return o}}if(r.p){let c=r.p.attributes.position.array,l=r.p.attributes.net.array,h=r.p.index.array;for(let d=0;d<h.length;d+=3){let u=h[d]*3,p=h[d+1]*3,g=h[d+2]*3,b=c[u],m=c[p],f=c[g];if(b<e&&m<e&&f<e||b>e&&m>e&&f>e)continue;let w=c[u+2],x=c[p+2],v=c[g+2],O=(m-b)*(i-w)-(x-w)*(e-b),I=(f-m)*(i-x)-(v-x)*(e-m),D=(b-f)*(i-v)-(w-v)*(e-f);if(O>=0&&I>=0&&D>=0||O<=0&&I<=0&&D<=0)return l[h[d]]}}return o}function Rl(n,t,e){let i=mr(n,t),s={length:0,area:0};if(i.s){let r=i.s.attributes.seg.array,a=i.s.attributes.wid.array,o=i.s.attributes.net.array,c=[],l=[],h=[];for(let d=0;d<a.length;d++)if(e.has(o[d])){let u=r.subarray(d*4,d*4+4),p=Math.hypot(u[2]-u[0],u[3]-u[1]);c.push(...u),l.push(a[d]),h.push(o[d]),s.length+=p}l.length&&(s.s=nd(new Float32Array(c),new Float32Array(l),new Float32Array(h)))}if(i.p){let r=i.p.attributes.position.array,a=i.p.attributes.net.array,o=i.p.index.array,c=[];for(let l=0;l<o.length;l+=3)if(e.has(a[o[l]])){let[h,d,u]=[o[l]*3,o[l+1]*3,o[l+2]*3];s.area+=Math.abs((r[d]-r[h])*(r[u+2]-r[h+2])-(r[u]-r[h])*(r[d+2]-r[h+2]))/2,c.push(o[l],o[l+1],o[l+2])}if(c.length){let l=new Map,h=[],d=[],u=new Uint32Array(c.length);c.forEach((p,g)=>{let b=l.get(p);b==null&&(l.set(p,b=d.length),h.push(r[p*3],0,r[p*3+2]),d.push(a[p])),u[g]=b}),s.p=id(new Float32Array(h),new Float32Array(d),u)}}return s}var Xa=n=>{n&&(n.isInstancedBufferGeometry&&(n.index=null,delete n.attributes.position,delete n.attributes.normal),n.dispose())},Nx={circuit:["#2c3947","#1d8a84","#5fd08f","#f6f1a4"],heat:["#1b0c2e","#4a1259","#8c1f5c","#c93b45","#f0702c","#fbb041","#fdf3b0"],magnetic:["#141a3c","#27408f","#2f74c9","#45aee0","#93e0ee","#f2fdff"],electric:["#241338","#53268a","#8a3fc4","#c264dd","#eb9ce6","#fff0fb"]},ed=n=>[1,3,5].map(t=>parseInt(n.slice(t,t+2),16)),Cl=(n,t)=>{let e=Nx[n],i=Math.min(1,Math.max(0,t))*(e.length-1),s=Math.min(e.length-2,Math.floor(i)),r=ed(e[s]),a=ed(e[s+1]);return r.map((o,c)=>Math.round(o+(a[c]-o)*(i-s)))},Pl=(n,t,e,i,s)=>{let r=new Rs(n,t,e,i);return r.minFilter=r.magFilter=s?Be:Je,r.unpackAlignment=1,r.needsUpdate=!0,r},Il=n=>Pl(new Uint8Array(Array.from({length:256},(t,e)=>[...Cl(n,e/255),255]).flat()),256,1,Ze),ud=n=>Pl(new Uint8Array(256*4*Math.ceil(n/256)),256,Math.ceil(n/256),Ze,!0),Ll=(n,t,e)=>Pl(n,t,e,Is);function kx(n,t){let e=n.length,i=1,s=t.nx,r=t.nx*t.ny,a=Float32Array.from({length:t.nz},(u,p)=>{let g=t.z0+(p+.5)*t.d,b=Math.max(g-Le,-g);return Math.min(1,Math.max(0,(b-1.2)/2.5))}),o=Float32Array.from(n),c=new Float32Array(e);for(let u=0;u<2;u++)for(let p of[i,s]){for(let g=0;g<e;g++){let b=a[g/r|0],m=p==1?g%s:g%r/s|0,f=p==1?t.nx:t.ny;c[g]=!b||!m||m==f-1?o[g]:o[g]*(1-b/2)+(o[g-p]+o[g+p])*b/4}[o,c]=[c,o]}let l=new Uint16Array(e),h=Gu.toHalfFloat,d=Ox??=Uint16Array.from({length:4081},(u,p)=>h(p/4080));for(let u=0;u<e;u++)l[u]=d[Math.round(o[u]*16)];return l}var Ox=null;function dd(n){let t={vol:{value:null},lo:{value:new B},sz:{value:new B(1,1,1)},bd:{value:new we},cutY:{value:-1},steps:{value:7},ramp:fe.ramp,op:{value:1}},e=new ve(new ui(1,1,1),new Re({side:Xe,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`precision highp sampler3D; uniform sampler3D vol; uniform sampler2D ramp; uniform vec3 lo,sz; uniform vec4 bd; uniform float cutY,steps,op; varying vec3 vW;
    float F(vec3 w){ vec3 q=(w-lo)/sz; return texture(vol,q.xzy).r; } vec3 C(float s){ return texture2D(ramp,vec2(s*.996+.002,.5)).rgb; }
    void main(){ vec3 o=cameraPosition,r=normalize(vW-o),a=(lo-o)/r,b=(lo+sz-o)/r,p=min(a,b),q=max(a,b); float t0=max(max(p.x,p.y),max(p.z,0.)),t1=min(q.x,min(q.y,q.z)); if(t1<=t0) discard;
      if(cutY>-50.){ float t=(cutY-o.y)/r.y; if(t<t0||t>t1) discard; float s=F(o+r*t),k=s*steps,e=abs(fract(k-.5)-.5)/max(fwidth(k),1e-4); float al=smoothstep(.0,.08,s)*.86; vec3 c=mix(C(s)*1.18+.05,C(s),clamp(e,0.,1.)); vec2 g=(o+r*t).xz,m=(bd.zw-bd.xy)*.5,d=abs(g-(bd.xy+bd.zw)*.5)-m; float edge=abs(max(d.x,d.y))/max(length(fwidth(g))*.8,1e-4); c=mix(vec3(1.),c,clamp(edge,.35,1.)); gl_FragColor=vec4(c,al*op); return; }
      float hit=0.; for(int i=0;i<2;i++){ float y=i==0?${Le}:0.; if((i==0)==(r.y<0.)){ float t=(y-o.y)/r.y; vec2 g=(o+r*t).xz; if(t>t0&&t<t1&&g.x>bd.x&&g.y>bd.y&&g.x<bd.z&&g.y<bd.w){ t1=t; hit=1.; } } }
      const int N=110; float dt=(t1-t0)/float(N),was=F(o+r*t0),A=0.; vec3 c=vec3(0.);
      for(int i=1;i<=N;i++){ float t=t0+dt*float(i),s=F(o+r*t),n0=floor(min(was,s)*steps),n1=floor(max(was,s)*steps);
        if(n1>n0){ vec3 w=o+r*(t-dt*.5),g=vec3(F(w+vec3(1.,0.,0.))-F(w-vec3(1.,0.,0.)),F(w+vec3(0.,1.,0.))-F(w-vec3(0.,1.,0.)),F(w+vec3(0.,0.,1.))-F(w-vec3(0.,0.,1.))); g=normalize(g+1e-6); float f=1.-abs(dot(g,r)),k=n1/steps,e=min(min(min(w.x-lo.x,lo.x+sz.x-w.x),min(w.z-lo.z,lo.z+sz.z-w.z)),min(w.y-lo.y,lo.y+sz.y-w.y)),al=(.05+.34*f*f)*(.55+.75*k)*smoothstep(0.,5.,e); c+=(1.-A)*al*(C(k)*(.8+.5*max(-g.y,0.))+.06); A+=(1.-A)*al; if(A>.97) break; }
        was=s; }
      if(hit>.5){ float s=was,al=smoothstep(.05,.5,s)*.62; c+=(1.-A)*al*C(s); A+=(1.-A)*al; }
      if(A<.004) discard; gl_FragColor=vec4(c/A,A*op); }`}));e.frustumCulled=!1,e.renderOrder=600,e.visible=!1;let i=null;return e.fill=(s,r,a,o)=>{s=kx(s,r),i||(i=new ar(s,r.nx,r.ny,r.nz),i.format=Is,i.type=Hi,i.minFilter=i.magFilter=Je,i.unpackAlignment=1,t.vol.value=i),i.image.data=s,i.needsUpdate=!0,t.steps.value=o,t.lo.value.set(r.x0+a.x,r.z0,r.y0+a.z),t.sz.value.set(r.nx*r.d,r.nz*r.d,r.ny*r.d),t.bd.value.set(n.e[0]+a.x,n.e[1]+a.z,n.e[2]+a.x,n.e[3]+a.z),e.scale.copy(t.sz.value),e.position.copy(t.lo.value).addScaledVector(t.sz.value,.5)},e.u=t,e}var fd={type:"change"},Ul={type:"start"},md={type:"end"},ja=new Ui,pd=new Mn,Bx=Math.cos(70*zu.DEG2RAD),De=new B,en=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dl=1e-6,Ka=class extends Ba{constructor(t,e=null){super(t,e),this.state=be.NONE,this.enabled=!0,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:cn.ROTATE,MIDDLE:cn.DOLLY,RIGHT:cn.PAN},this.touches={ONE:Tn.ROTATE,TWO:Tn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Sn,this._lastTargetPosition=new B,this._quat=new Sn().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zi,this._sphericalDelta=new zi,this._scale=1,this._panOffset=new B,this._rotateStart=new Et,this._rotateEnd=new Et,this._rotateDelta=new Et,this._panStart=new Et,this._panEnd=new Et,this._panDelta=new Et,this._dollyStart=new Et,this._dollyEnd=new Et,this._dollyDelta=new Et,this._dollyDirection=new B,this._mouse=new Et,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Hx.bind(this),this._onPointerDown=zx.bind(this),this._onPointerUp=Vx.bind(this),this._onContextMenu=Yx.bind(this),this._onMouseWheel=qx.bind(this),this._onKeyDown=Xx.bind(this),this._onTouchStart=jx.bind(this),this._onTouchMove=Kx.bind(this),this._onMouseDown=Gx.bind(this),this._onMouseMove=Wx.bind(this),this._interceptControlDown=$x.bind(this),this._interceptControlUp=Jx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fd),this.update(),this.state=be.NONE}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=en:i>Math.PI&&(i-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=De.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new B(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ja.origin.copy(this.object.position),ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ja.direction))<Bx?this.object.lookAt(this.target):(pd.setFromNormalAndCoplanarPoint(this.object.up,this.target),ja.intersectPlane(pd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Dl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dl||this._lastTargetPosition.distanceToSquared(this.target)>Dl?(this.dispatchEvent(fd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?en/60*this.autoRotateSpeed*t:en/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Et,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function zx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Hx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Vx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(md),this.state=be.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case cn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=be.DOLLY;break;case cn.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}break;case cn.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Ul)}function Wx(n){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function qx(n){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(n.preventDefault(),this.dispatchEvent(Ul),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(md))}function Xx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function jx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Tn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=be.TOUCH_ROTATE;break;case Tn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case Tn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=be.TOUCH_DOLLY_PAN;break;case Tn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Ul)}function Kx(n){switch(this._trackPointer(n),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=be.NONE}}function Yx(n){this.enabled!==!1&&n.preventDefault()}function $x(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Jx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var $a={"F.Paste":"Top paste","F.Silkscreen":"Top silkscreen","F.Mask":"Top mask","F.Cu":"Top copper","In1.Cu":"Inner 1","In2.Cu":"Inner 2","B.Cu":"Bottom copper","B.Mask":"Bottom mask","B.Silkscreen":"Bottom silkscreen"},gr={"F.Cu":"#ff5a4a","In1.Cu":"#18b87c","In2.Cu":"#b57bec","B.Cu":"#4f7dff"},Zx="#c9793f",Qx="#c9c6bb",t_="#0d5a34",e_="#eceade",n_="#121314",Ya=matchMedia("(prefers-reduced-motion: reduce)").matches,i_=n=>n<.5?4*n*n*n:1-(-2*n+2)**3/2,Wi=(n,t,e)=>n+(t-n)*e;function gd(n,t,e){fe.size.value.set(t.w,t.h),fe.ramp.value??=Il("heat"),fe.netv.value??=ud(t.nets.length),fe.heat0.value??=fe.heat1.value??=Ll(new Uint8Array(1),1,1);let i=new Sa({antialias:!0,stencil:!0,alpha:!0,powerPreference:"high-performance"}),s=i.domElement;n.prepend(s),i.setPixelRatio(Math.min(devicePixelRatio,2)),i.debug.checkShaderErrors=!1,i.autoClear=!0,i.setClearColor(0,0),i.sortObjects=!0;let r=new Ni,a=new $e(26,1,1,9e3),o=new Ka(a,s);o.enableDamping=!Ya,o.dampingFactor=.11,o.zoomToCursor=!0,o.minDistance=8,o.maxDistance=9e3,o.zoomSpeed=1.4;let c=new Oe;c.position.set(-t.e[0]-t.w/2,0,-t.e[1]-t.h/2),r.add(c);let l=new Oe;l.position.set(t.e[0],0,t.e[1]),c.add(l);let h=new Oe,d=od(t);h.add(d),c.add(h);let u=null,p=()=>{u=cd(t,i.capabilities.getMaxAnisotropy()),u.visible=!fe.sim.value,h.add(u),Zt()},g=[["F.Paste",Le,4.6,1],["F.Silkscreen",Le,3.7,1],["F.Mask",Le,2.8,1],["F.Cu",Le,1.75,1],["In1.Cu",Le-.22,.6,1],["In2.Cu",.22,-.6,1],["B.Cu",0,-1.75,-1],["B.Mask",0,-2.8,-1],["B.Silkscreen",0,-3.7,-1]].filter(H=>t.layers[H[0]]),b={value:-1},m={},f=new Oe;l.add(f);let w=new ve(Al(t,0,Le),Us(t,"#31402c",{gloss:8,shine:.02,solid:!0,top:0}));l.add(w);let x={span:{value:new Et(0,Le)},op:{value:1}},v=ad(t,x.span,x.op);l.add(v);let O=new Ua(Al(t,0,.001),30);g.forEach(([H,ot,dt,wt],vt)=>{let y=new Oe,P=new Oe,G={value:1},k=m[H]={l:H,y:ot,slot:dt,side:wt,g:y,op:G,i:vt,lazy:[],key:vt+2};y.add(P),P.scale.y=wt,y.position.y=ot,l.add(y);let N=(Lt,zt)=>(Lt.position.y=zt,P.add(Lt),Lt),nt=H.endsWith(".Cu"),mt=H.endsWith("Mask"),bt=wt>0&&!H.startsWith("In")?1:0,At={op:G,top:bt};k.f=P,k.back=N(new ve(Tl(t),Us(t,n_,{op:k.backOp={value:1},lit:0})),-.004),k.back.visible=!1,k.rim=new Aa(O,new lr({color:16777215,transparent:!0,opacity:.28,depthWrite:!1})),k.rim.visible=!1,y.add(k.rim),k.build=()=>{if(!k.ready){if(k.ready=!0,nt){let Lt=t.layers[H[0]+".Mask"]&&!H.startsWith("In")?H[0]+".Mask":null;Lt&&N(Gi(t,Lt,"#fff",1,{...At,write:20+vt}),.004).children.forEach(Dt=>Dt.material.colorWrite=!1),N(Gi(t,H,Zx,2,{...At,hot:b,role:1,gloss:26,shine:.5}),.006),Lt&&N(Gi(t,H,Qx,3,{...At,hot:b,role:1,only:20+vt,gloss:16,shine:.55}),.008)}else if(mt){N(Gi(t,H,"#fff",1,{...At,write:40+vt}),.01).children.forEach(Dt=>Dt.material.colorWrite=!1),k.film={value:1};let zt=N(new ve(Tl(t),Us(t,t_,{op:k.film,top:bt,not:40+vt,gloss:42,shine:.3})),.012);zt.renderOrder=2}else H.endsWith("Paste")?N(Gi(t,H,"#b9bcc0",2,{...At,gloss:12,shine:.2}),.026):N(Gi(t,H,e_,2,{...At,gloss:8,shine:.03}),.022);D()}}});let I=!0,D=()=>{for(let H of Object.values(m)){let ot=10*(I?g.length-H.i:H.i+1);H.g.traverse(dt=>{(dt.isMesh||dt.isLine)&&(dt.renderOrder=ot+(dt.userData.o??=dt.renderOrder))})}v.renderOrder=5,u&&(u.renderOrder=200)};for(let H of["F.Cu","F.Mask","F.Silkscreen","B.Cu","B.Mask","B.Silkscreen"])m[H]?.build();let z=new ve(new di(900,900),new Re({transparent:!0,depthWrite:!1,uniforms:{op:{value:1}},vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform float op; varying vec2 vP; float g(float s){ vec2 q=abs(fract(vP/s-.5)-.5)/fwidth(vP/s); return clamp(1.1-min(q.x,q.y)*1.4,0.,1.); } void main(){ float r=length(vP),f=1.-smoothstep(60.,330.,r),sh=exp(-pow(length(max(abs(vP)-vec2(34.,42.),0.))/26.,2.))*.55; float a=max(g(10.)*.045,g(50.)*.1)*f; gl_FragColor=vec4(vec3(a),max(a,sh*.8))*op; }"}));z.material.blending=fl,z.material.blendSrc=pl,z.material.blendDst=ir,z.rotation.x=-Math.PI/2,z.renderOrder=-5,r.add(z);let E={open:Ya?0:.55,spread:1,layer:null,mode:"3d",back:!1},S={open:E.open,fade:{}},F=13,J=[],X=(H,ot)=>{if(Ya||!Qt){ot(1),Zt();return}let dt,wt=0,vt={f:y=>{wt++<2&&(dt=y);let P=Math.min(1,(y-dt)/H);return ot(i_(Math.max(0,P))),P<1}};return J.push(vt),Zt(),vt},Q=H=>E.layer?E.layer==H:!0;function rt(){let H=S.open,ot=H>.002,dt=E.layer;for(let P of Object.values(m)){let G=S.fade[P.l]??1,k=P.l.endsWith(".Cu"),N=P.l.startsWith("In"),nt=P.l.endsWith("Paste"),mt=dt?ot?!0:dt==P.l:ot||!N&&!nt;P.g.visible=mt&&G>.01,P.g.visible&&P.build(),P.g.position.y=P.y+(P.slot*F-(P.y-Le/2))*H,P.op.value=G*(nt&&!dt?Math.min(1,H*4):1);let bt=dt==P.l;P.back.visible=bt||k&&ot,P.backOp.value=bt?1:G*Math.min(.62,H*3),P.rim.visible=ot||bt,P.rim.material.opacity=(bt?.5:.22)*(bt?1:G)*(bt&&!ot?1:Math.min(1,H*5)),P.film&&(P.film.value=G*(bt&&!ot?.92:Wi(.76,.55,Math.min(1,H*3)))*(fe.sim.value==1?.15:1))}let wt=!dt&&S.open<.02||!dt&&!ot;w.visible=!dt&&!ot;let vt=S.fade.parts??1;h.visible=vt>.5,h.position.y=6.1*F*H,x.span.value.set(ot?m["B.Cu"].g.position.y:0,ot?m["F.Cu"].g.position.y:Le),v.visible=!dt||ot,x.op.value=ot?dt?.12:.5:1,yt&&lt(yt.m),fe.shadeOn.value=re*(1-Math.min(1,H*6))*(dt?0:1);let y=Math.min(...Object.values(m).map(P=>P.g.position.y));z.position.y=Math.min(-16,y-14),Z&&(Z.visible=fe.sim.value==3&&!dt&&!ot)}let Z=null,st=null,tt=null;function Rt(H,ot){let dt={circuit:1,heat:2,magnetic:3,electric:3}[H]??0,wt=fe.sim.value;if(dt&&Rt.k!=H&&(fe.ramp.value.dispose(),fe.ramp.value=Il(H),Z&&(Z.u.ramp.value=fe.ramp.value)),Rt.k=H,fe.sim.value=dt,dt==2){for(let[vt,y]of[["heat1",ot.top],["heat0",ot.bottom]])fe[vt].value.dispose(),fe[vt].value=Ll(y,ot.nx,ot.ny);d.warm(vt=>ot.part(t.parts[vt][0]))}return dt==3&&(Z||(Z=dd(t),r.add(Z),Z.u.ramp.value=fe.ramp.value),ot.vol&&(st=ot.vox,tt=ot.vol,Z.fill(ot.vol,st,c.position,ot.levels)),Z.u.cutY.value=ot.cut==null?-99:Le+ot.cut),d.glass(dt==1),u&&(u.visible=!dt),rt(),Zt(),wt!=dt}let Ut=H=>{let ot=fe.netv.value.image.data;for(let dt=1;dt<t.nets.length;dt++){let wt=H(dt);ot[dt*4+1]=wt==null?0:255,ot[dt*4]=(wt??0)*255}fe.netv.value.needsUpdate=!0,Zt()};function kt(H,ot,dt=Le){it.setFromCamera(ut.set(H/et*2-1,1-ot/ht*2),a);let wt=it.ray.origin,vt=it.ray.direction,y=(dt-wt.y)/vt.y;return y>0?[wt.x+vt.x*y+t.w/2,wt.z+vt.z*y+t.h/2,vt.y<0]:null}function $t(H,ot,dt){let wt=(H+t.e[0]-st.x0)/st.d-.5,vt=(ot+t.e[1]-st.y0)/st.d-.5,y=(dt-st.z0)/st.d-.5,P=[wt,vt,y].map(Math.floor),G=[wt-P[0],vt-P[1],y-P[2]],k=(nt,mt,bt)=>tt[(Math.min(st.nz-1,Math.max(0,bt))*st.ny+mt)*st.nx+nt]??0;if(wt<0||vt<0||wt>=st.nx-1||vt>=st.ny-1)return null;let N=0;for(let nt=0;nt<8;nt++){let mt=[nt&1,nt>>1&1,nt>>2];N+=k(P[0]+mt[0],P[1]+mt[1],P[2]+mt[2])*mt.reduce((bt,At,Lt)=>bt*(At?G[Lt]:1-G[Lt]),1)}return N/255}let re=0,ct=!1,St=null,Ot=null,yt=null,Nt=Math.PI/180,Kt=new zi,Ht=new B,Yt={l:0,r:0,t:0,b:0},et=1,ht=1,R=[];for(let H of t.parts)for(let ot of[4,6])for(let dt of[5,7])for(let wt of[8,9])R.push([H[ot]+c.position.x,H[wt],H[dt]+c.position.z]);let Wt=()=>{let H=t.w/2,ot=t.h/2,dt=E.open>.01?E.open:0,wt=[];for(let vt of[-H,H])for(let y of[-ot,ot])wt.push([vt,dt?-3.7*F*dt:0,y],[vt,dt?4.6*F*dt:Le,y]);if(fe.sim.value==3&&st&&!dt&&!E.layer)for(let vt of[0,1])for(let y of[0,1])wt.push([st.x0+6+vt*(st.nx*st.d-12)+c.position.x,Le+10,st.y0+6+y*(st.ny*st.d-12)+c.position.z]);if(!E.layer)for(let vt of R)wt.push([vt[0],vt[1]+6.1*F*dt,vt[2]]);return wt};function pt(H,ot,dt,wt=Wt(),vt=1.07){let y=new B().setFromSphericalCoords(1,Math.max(ot,1e-4),H),P=new B().crossVectors(new B(0,1,0),y).normalize(),G=new B().crossVectors(y,P),k=Math.tan(dt*Nt/2),N=E.open>.01&&et>=340&&wt.length>60?118:0,nt=Math.max(80,et-Yt.l-Yt.r-N)/ht,mt=N&&et<ht*1.4&&et<900?34:0,bt=Math.max(80,ht-Yt.t-Yt.b-mt)/ht,At=[1e9,1e9],Lt=[-1e9,-1e9],zt=wt.map(oe=>(Ht.set(...oe),[Ht.dot(P),Ht.dot(G),Ht.dot(y)]));for(let oe of zt)At=[Math.min(At[0],oe[0]),Math.min(At[1],oe[1])],Lt=[Math.max(Lt[0],oe[0]),Math.max(Lt[1],oe[1])];let Dt=(At[0]+Lt[0])/2,se=(At[1]+Lt[1])/2,ae=0;for(let oe=0;oe<6;oe++){let Fe=1e9,le=-1e9,qt=1e9,sn=-1e9;ae=0;for(let ee of zt)ae=Math.max(ae,Math.abs(ee[0]-Dt)*vt/(k*nt)+ee[2],Math.abs(ee[1]-se)*vt/(k*bt)+ee[2]);for(let ee of zt){let Ge=1/(ae-ee[2]);Fe=Math.min(Fe,(ee[0]-Dt)*Ge),le=Math.max(le,(ee[0]-Dt)*Ge),qt=Math.min(qt,(ee[1]-se)*Ge),sn=Math.max(sn,(ee[1]-se)*Ge)}Dt+=(Fe+le)/2*ae,se+=(qt+sn)/2*ae}return Dt+=N*ae*k/ht,se+=mt*ae*k/ht,{theta:H,phi:ot,fov:dt,d:ae,at:P.multiplyScalar(Dt).add(G.multiplyScalar(se))}}let Ft=()=>(Kt.setFromVector3(Ht.copy(a.position).sub(o.target)),{theta:Kt.theta,phi:Kt.phi,fov:a.fov,d:Kt.radius,at:o.target.clone()}),Tt=H=>{a.fov=H.fov,o.target.copy(H.at),a.position.setFromSphericalCoords(H.d,Math.min(Math.max(H.phi,1e-4),Math.PI-1e-4),H.theta).add(H.at),a.lookAt(H.at),a.updateProjectionMatrix()},Bt=null;function It(H,ot=900){let dt=Ft(),wt=(H.theta-dt.theta)%(2*Math.PI);wt>Math.PI&&(wt-=2*Math.PI),wt<-Math.PI&&(wt+=2*Math.PI);let vt=k=>k.d*Math.tan(k.fov*Nt/2),y=vt(dt),P=vt(H);Bt&&(J=J.filter(k=>k!=Bt)),o.enabled=!1,Bt=X(ot,k=>{let N=Wi(dt.fov,H.fov,k),nt=Math.exp(Wi(Math.log(y),Math.log(P),k));Tt({theta:dt.theta+wt*k,phi:Wi(dt.phi,H.phi,k),fov:N,d:nt/Math.tan(N*Nt/2),at:dt.at.clone().lerp(H.at,k)}),k>=1&&(Bt=null,o.enabled=!0,o.update())})}let T={"3d":[37,44,26],explode:[-38,66,20],flat:[0,0,2.2]},M=()=>{let[H,ot,dt]=T[E.mode];return E.back?[(E.mode=="flat"?180:180+H)*Nt,(180-ot)*Nt,dt]:[H*Nt,ot*Nt,dt]},W=(H=900)=>{et&&It(pt(...M()),H)};function at(H){let ot=E.mode;E.mode=H;let dt=H=="flat";o.enableRotate=!dt,o.mouseButtons={LEFT:dt?cn.PAN:cn.ROTATE,MIDDLE:cn.DOLLY,RIGHT:dt?cn.ROTATE:cn.PAN},o.touches={ONE:dt?Tn.PAN:Tn.ROTATE,TWO:Tn.DOLLY_PAN},_(H=="explode"?E.spread:0),ot!=H&&W()}function _(H,ot=1100){E.open=H;let dt=S.open;if(Math.abs(dt-H)<1e-4){rt(),Zt();return}X(ot,wt=>{S.open=Wi(dt,H,wt),rt()})}function A(H){let ot=E.layer;E.layer=H,H&&E.mode=="3d"?(E.back=H[0]=="B",at("flat")):H&&E.mode=="flat"&&E.back!=(H[0]=="B")&&!H.startsWith("In")?(E.back=H[0]=="B",W()):!H&&ot&&E.mode=="flat"&&E.back&&(E.back=!1,W());let dt={...S.fade},wt={};for(let vt of Object.keys(m))wt[vt]=!H||vt==H?1:S.open>.01||E.mode=="explode"?.1:0;wt.parts=H?0:1,X(420,vt=>{for(let y in wt)S.fade[y]=Wi(dt[y]??1,wt[y],vt);rt()}),L(St)}let U=new Map(t.parts.map((H,ot)=>[H[0],ot]));function L(H){St=H;let ot=new Map;if(H)for(let vt of H.parts??[])U.has(vt)&&ot.set(U.get(vt),H.nets?.length?.45:.9);if(Ot?.part){let vt=U.get(Ot.part);vt!=null&&ot.set(vt,1)}if(d.light(ot),yt?.key!=(H?.nets?.join()??"")+E.layer){if(yt){for(let vt of yt.m)vt.parent?.remove(vt),Xa(vt.geometry),vt.material.dispose();yt=null}H?.nets?.length&&(yt=$(H.nets))}let dt=H?H.nets?.length?.3:.42:1,wt=fe.dim.value;Math.abs(wt-dt)>.01&&X(260,vt=>{fe.dim.value=Wi(wt,dt,vt)}),Zt()}function $(H){let ot=new Set(H),dt=[];for(let wt of Object.keys(gr)){if(!m[wt]||E.layer&&E.layer!=wt&&E.mode!="explode")continue;let vt=Rl(t,wt,ot),y=m[wt],P=wt.startsWith("In");for(let G of["p","s"])if(vt[G]){let k=new ve(vt[G],Us(t,gr[wt],{stroke:G=="s",lit:0,role:2}));k.material.depthTest=!1,k.material.uniforms.dim={value:1},k.frustumCulled=!1,k.renderOrder=400+(wt=="F.Cu"?4:wt=="B.Cu"?1:2),k.userData.o=9,k.userData.keep=1,k.material.uniforms.op={value:G=="p"&&P?.42:1},k.userData.at=y,f.add(k),dt.push(k)}}return lt(dt),{key:H.join()+E.layer,m:dt}}let lt=H=>{for(let ot of H)ot.position.y=ot.userData.at.g.position.y+.03*ot.userData.at.side},q=H=>{let ot=Ot?.part??Ot?.net,dt=H?.part??H?.net;b.value=H?.net??-1,ot!==dt&&(Ot=H,L(St))},it=new Oa,xt=new wn,ft=new B,ut=new Et;function gt(H,ot){it.setFromCamera(ut.set(H/et*2-1,1-ot/ht*2),a);let dt=it.ray.origin,wt=c.position.x,vt=c.position.z,y=a.fov*Nt/ht*dt.distanceTo(o.target),P=1e9,G=null,k=E.layer,N=h.position.y;if(h.visible){for(let nt of t.parts)if(xt.min.set(nt[4]+wt,Math.min(nt[8],nt[9]-.15)+N,nt[5]+vt),xt.max.set(nt[6]+wt,nt[9]+N,nt[7]+vt),it.ray.intersectBox(xt,ft)){let mt=ft.distanceTo(dt);mt<P&&(P=mt,G={part:nt[0]})}}for(let nt of Object.values(m)){if(!nt.g.visible||k&&k!=nt.l)continue;let mt=nt.g.position.y,bt=(mt-dt.y)/it.ray.direction.y;if(!(bt>0)||bt>=P||S.open<.01&&!k&&it.ray.direction.y<0!=nt.side>0)continue;let At=dt.x+it.ray.direction.x*bt+t.w/2,Lt=dt.z+it.ray.direction.z*bt+t.h/2;if(!(At<0||Lt<0||At>t.w||Lt>t.h)&&nt.l.endsWith(".Cu")){let zt=hd(t,nt.l,At,Lt,Math.max(.02,y*3));if(zt){P=bt,G={net:zt,layer:nt.l};continue}S.open<.01&&!k&&(P=bt,G=null)}}if(!G&&k&&!k.endsWith(".Cu")){let nt=m[k].g.position.y,mt=(nt-dt.y)/it.ray.direction.y,bt=dt.x+it.ray.direction.x*mt-wt,At=dt.z+it.ray.direction.z*mt-vt,Lt=t.parts.filter(zt=>zt[3]==(k[0]=="B"?1:0)&&bt>=zt[4]&&bt<=zt[6]&&At>=zt[5]&&At<=zt[7]).sort((zt,Dt)=>(zt[6]-zt[4])*(zt[7]-zt[5])-(Dt[6]-Dt[4])*(Dt[7]-Dt[5]))[0];Lt&&(G={part:Lt[0]})}return G}function K({parts:H=[],nets:ot=[]},dt=1e3){!Qt&&H.length&&(j=mt=>K({parts:H},mt));let wt=[];for(let mt of H){let bt=t.parts[U.get(mt)];if(bt)for(let At of[4,6])for(let Lt of[5,7])for(let zt of[8,9])wt.push([bt[At]+c.position.x,bt[zt]+h.position.y*(E.open?1:0),bt[Lt]+c.position.z])}if(!et||!wt.length||E.open>.01)return;let vt=[0,2].map(mt=>[Math.min(...wt.map(bt=>bt[mt])),Math.max(...wt.map(bt=>bt[mt]))]),y=Math.max(3,16-.2*Math.max(vt[0][1]-vt[0][0],vt[1][1]-vt[1][0]));if(wt.push([vt[0][0]-y,Le,vt[1][0]-y],[vt[0][1]+y,Le,vt[1][1]+y]),E.mode=="flat"){It(pt(...M(),wt,1.1),dt);return}let P=Ft(),G=H.every(mt=>t.parts[U.get(mt)]?.[3]),k=G?Math.PI-46*Nt:Math.min(Math.max(P.phi>80*Nt?46*Nt:P.phi,20*Nt),56*Nt),N=null,nt=1e9;for(let mt of[0,25,-25,50,-50,80,-80,115,-115,150,-150,180])for(let bt of G?[k]:[k,Math.min(k,34*Nt)]){let At=pt(P.theta+mt*Nt,bt,T["3d"][2],wt,1.1),Lt=C(At,H)*400+Math.abs(mt)+(bt==k?0:12);Lt<nt&&(nt=Lt,N=At)}It(N,dt)}let Ct=t.parts.filter(H=>H[9]-Le>5&&!H[3]);function C(H,ot){let dt=new B().setFromSphericalCoords(H.d,H.phi,H.theta).add(H.at),wt=Math.max(1,Math.floor(ot.length/24)),vt=0,y=0;for(let P=0;P<ot.length;P+=wt){let G=t.parts[U.get(ot[P])];if(!G)continue;y++;let k=new B((G[4]+G[6])/2+c.position.x,G[9],(G[5]+G[7])/2+c.position.z),N=k.distanceTo(dt);it.ray.origin.copy(dt),it.ray.direction.copy(k).sub(dt).normalize();for(let nt of Ct)if(nt!=G&&(xt.min.set(nt[4]+c.position.x,nt[8],nt[5]+c.position.z),xt.max.set(nt[6]+c.position.x,nt[9],nt[7]+c.position.z),it.ray.intersectBox(xt,ft)&&ft.distanceTo(dt)<N-.3)){vt++;break}}return y?vt/y:0}let j=null,V=null,Y=null,Mt=0,_t=H=>[H.offsetX,H.offsetY];s.addEventListener("pointerdown",H=>{V=H.isPrimary?[..._t(H),performance.now()]:null,Y=null,e.hover(null),q(null),Bt&&(J=J.filter(ot=>ot!=Bt),Bt=null,o.enabled=!0)}),s.addEventListener("pointermove",H=>{H.pointerType!="mouse"||H.buttons||(Y=_t(H),Mt||=requestAnimationFrame(()=>{if(Mt=0,!Y||Bt)return;let ot=gt(...Y);s.style.cursor=ot?"pointer":E.mode=="flat"?"move":"grab",q(ot),e.hover(ot,Y)}))}),s.addEventListener("pointerleave",()=>{Y=null,q(null),e.hover(null)}),s.addEventListener("webglcontextrestored",()=>location.reload()),s.addEventListener("pointerup",H=>{!V||!H.isPrimary||H.button||Math.hypot(H.offsetX-V[0],H.offsetY-V[1])>6||e.pick(gt(..._t(H)),_t(H))}),s.addEventListener("dblclick",()=>W());let Vt=0,Qt=!1,de=!1;function Zt(){de||(Vt||=requestAnimationFrame(Ar))}let Ue=0,Ve=16,Ln=1,Yn=0,Dn=Math.min(devicePixelRatio,2),vi=H=>{H!=Ln&&(Ln=H,i.setPixelRatio(Dn*H))};function Tr(H){let ot=H-Ue;Ue=H,ot<400?Ve+=(ot-Ve)*.25:Ve=Math.min(Ve,24),Ve>36&&Ln>.5&&(vi(Math.max(.5,Ln*.8)),Ve=26),clearTimeout(Yn),Yn=0,Ln<1&&(Yn=setTimeout(()=>{Yn=0;let dt=Ln;vi(1),Un(),vi.was=dt,Ue=0},180))}function Ar(H){if(Vt=0,!et){J=J.filter(ot=>ot.f(1e12));return}Tr(H),J=J.filter(ot=>ot.f(H)),Bt||o.update(),Un(),J.length&&Zt()}function Un(){if(!et||!ht)return;let H=a.position.y>(E.open>.01?h.position.y*.1:0);if(H!=I&&(I=H,D()),S.open<=.002&&!E.layer)for(let wt of Object.values(m))!wt.l.startsWith("In")&&!wt.l.endsWith("Paste")&&(wt.g.visible=wt.side>0==I);let ot=a.position.distanceTo(o.target),dt=190+o.target.length()+120*S.open;a.near=Math.max(ot-dt,ot*.02,.5),a.far=ot+dt+260,a.updateProjectionMatrix(),z.visible=E.mode!="flat"&&a.position.y>z.position.y+4&&!Bt?.flat,z.material.uniforms.op.value=Math.min(1,Math.max(0,(a.fov-3)/12)),i.render(r,a),e.frame?.()}o.addEventListener("change",Zt);let yi=()=>{let H=n.clientWidth,ot=n.clientHeight;if(!H||!ot){et=ht=0;return}let dt=!et||!Qt,wt=Math.abs(H/et-1)>.04||Math.abs(ot/ht-1)>.04;et=H,ht=ot,Yt=e.inset?.()??Yt,i.setSize(et,ht),a.aspect=et/ht,a.setViewOffset(et,ht,(Yt.r-Yt.l)/2,(Yt.b-Yt.t)/2,et,ht),a.updateProjectionMatrix(),(dt||wt)&&(Bt&&(J=J.filter(vt=>vt!=Bt),Bt=null,o.enabled=!0),Tt(pt(...M())),o.update()),Un()};new ResizeObserver(yi).observe(n);let Ji=()=>{if(S.open<.2||et<340)return[];let H=new B,ot=Ft().theta,dt=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([wt,vt])=>[wt*t.w/2,vt*t.h/2]).sort((wt,vt)=>vt[0]*Math.cos(ot)-vt[1]*Math.sin(ot)-wt[0]*Math.cos(ot)+wt[1]*Math.sin(ot))[0];return Object.values(m).map(wt=>(Ht.set(dt[0],wt.g.position.y,dt[1]),Ht.project(a),{l:wt.l,x:(Ht.x+1)/2*et,y:(1-Ht.y)/2*ht,on:Q(wt.l)}))};return D(),rt(),yi(),{idle:()=>!Vt&&!Yn&&!J.length&&!Bt&&(de||ct),draw:Zt,paint:Un,st:E,now:S,fly:It,home:W,mode:at,show:A,open:_,glow:L,pick:gt,goto:K,labels:Ji,addMarks:p,sim:Rt,volts:Ut,probe:kt,fieldAt:$t,busy:()=>!!Bt||J.length>0,R:i,S:r,cam:a,ctl:o,plates:m,size:yi,pause(H){de=H,H||(yi(),Zt())},flip(){E.back=!E.back,W()},spread(H){E.spread=H,S.open=E.open=H,rt(),Zt()},ready:()=>i.compileAsync(r,a).catch(()=>{}),start(){if(Qt=!0,!Ya&&E.mode!="explode"){E.open=0;let H=pt(...M());Tt({...H,theta:H.theta-.55,phi:H.phi+.22,d:H.d*1.5}),_(0,1500),j?j(1700):It(H,1700)}j=null,requestAnimationFrame(()=>ld(i,t,d,()=>{ct=!0,X(500,H=>{re=H,rt()})}))},at(H){let ot=t.parts[U.get(H)];return Ht.set((ot[4]+ot[6])/2+c.position.x,(ot[3]?ot[8]:ot[9])+h.position.y,(ot[5]+ot[7])/2+c.position.z).project(a),[(Ht.x+1)/2*et,(1-Ht.y)/2*ht]},lengths(H){let ot=new Set(H),dt={};for(let wt of Object.keys(gr))if(m[wt]){let vt=Rl(t,wt,ot);(vt.length>.05||vt.area>12)&&(dt[wt]=[vt.length,vt.area]),Xa(vt.s),Xa(vt.p)}return dt}}}var pi="#ffffff",br={a:"#c4c4c4",b:"#171717",n:"#6b6b6b",f:"#b4b4b4",p:"#b4b4b4",r:"#ffffff",h:"#d8d8d8",l:"#d8d8d8",t:"#8f8f8f",d:"#5c5c5c",x:"#8f8f8f"},xr={signal:"#18b87c",power:"#ff5a4a",gnd:"#6f6f6f",none:"#8f8f8f"},qi=(n,t,e)=>{let i=Math.min(1,Math.max(0,(e-n)/(t-n)));return i*i*(3-2*i)},bd=matchMedia("(prefers-reduced-motion: reduce)").matches,Ja=1.36,Xi=.6001;function xd(n,t,e,i){let s=document.createElement("canvas"),r=s.getContext("2d",{alpha:!1});n.prepend(s);let a=0,o=0,c=1;function l(_,[A,U,L,$],lt){let q=Math.min(L,$)*.03,it=_.text.filter(gt=>gt[6]=="p"&&gt[1]>A-5&&gt[1]<A+L+5&&gt[2]>U&&gt[2]<U+$).map(gt=>{let K=gt[0].replace(/~\{(.*?)\}/g,"$1").length*gt[3]*Ja*Xi;return[gt[4]?gt[1]-K:gt[1],gt[2]-gt[3]*1.4,gt[4]?gt[1]:gt[1]+K,gt[2]+gt[3]*.5]}),xt=[U+q,U+$-q,...it.flatMap(gt=>[gt[1],gt[3]])].sort((gt,K)=>gt-K),ft=null,ut=0;for(let gt=0;gt<xt.length;gt++)for(let K=gt+1;K<xt.length;K++){let Ct=A+q,C=A+L-q;for(let V of it)V[3]>xt[gt]+1&&V[1]<xt[K]-1&&((V[0]+V[2])/2<A+L/2?Ct=Math.max(Ct,V[2]+150):C=Math.min(C,V[0]-150));let j=Math.min((C-Ct)/lt,xt[K]-xt[gt]);j>ut&&(ut=j,ft=[Ct,xt[gt],C-Ct,xt[K]-xt[gt]])}return ft??[A,U,L,$]}let h=t.sheets.map((_,A)=>{let U=t.files[_.f],L=U.box;return{..._,i:A,F:U,w:L[2]-L[0],h:L[3]-L[1],kids:[],where:new Map}});for(let _ of h){if(_.up<0)_.k=1,_.x=-_.F.box[0],_.y=-_.F.box[1],_.box2=[0,0,_.w,_.h];else{let A=h[_.up],U=A.F.boxes[_.box];A.kids.push(_);let L=l(A.F,U,_.w/_.h),$=Math.min(L[2]/_.w,L[3]/_.h);_.k=A.k*$,_.x=A.x+A.k*(L[0]+(L[2]-_.w*$)/2)-_.k*_.F.box[0],_.y=A.y+A.k*(L[1]+(L[3]-_.h*$)/2)-_.k*_.F.box[1],_.box2=[A.x+A.k*U[0],A.y+A.k*U[1],A.k*U[2],A.k*U[3]]}_.nets.forEach((A,U)=>{A>0&&(_.where.get(A)??_.where.set(A,new Set).get(A)).add(U)}),_.kind=_.nets.map(A=>A>0?e[A]:"none"),_.sym=new Map,_.refs.forEach((A,U)=>{A&&(_.sym.get(A)??_.sym.set(A,[]).get(A)).push(U)})}for(let _ of t.files)d(_);function d(_){_.art.forEach(U=>{for(let L=8;L<U.length;L++)U[L]+=U[L-2]}),_.fill={},_.line={},_.tagArt=[],_.bySym=new Map;let A=_.boxes.map(()=>[]);_.pinArt=new Path2D,_.art.forEach((U,L)=>{let $=new Path2D;$.moveTo(U[6],U[7]);for(let lt=8;lt<U.length;lt+=2)$.lineTo(U[lt],U[lt+1]);if(U[3]&&$.closePath(),U.p=$,U[4]>=0&&(_.bySym.get(U[4])??_.bySym.set(U[4],[]).get(U[4])).push(U),U[5]>=0){_.tagArt.push(U);return}U[1]&&(_.fill[U[1]]??=new Path2D).addPath($),U[0]&&((_.line[U[0]]??={})[U[2]]??=new Path2D).addPath($)}),_.boxOf=_.text.map(U=>_.boxes.findIndex(L=>U[8]>=0&&U[6]=="p"&&U[1]>=L[0]-5&&U[1]<=L[0]+L[2]+5&&U[2]>L[1]&&U[2]<L[1]+L[3])),_.names=_.boxes.map(U=>(_.text.find(L=>L[8]<0&&Math.abs(L[1]-U[0])<60&&Math.abs(L[2]-U[1])<160)?.[3]??0)*Ja),_.artBox=_.tagArt.map(U=>_.boxes.findIndex(L=>U[6]>=L[0]-5&&U[6]<=L[0]+L[2]+5&&U[7]>=L[1]&&U[7]<=L[1]+L[3]))}for(let _ of h){_.wire={};for(let[A,U,L,$,lt]of _.F.wires){let q=_.wire[_.kind[A]]??=new Path2D;q.moveTo(U,L),q.lineTo($,lt)}_.dot={};for(let[A,U,L]of _.F.dots){let $=_.dot[_.kind[A]]??=new Path2D;$.moveTo(U+38,L),$.arc(U,L,38,0,7)}}let u={x:h[0].w/2,y:h[0].h/2,k:.02},p={l:0,r:0,t:0,b:0},g=h[0],b=null,m=0,f=!0,w=_=>(_-u.x)*u.k+a/2,x=_=>(_-u.y)*u.k+o/2,v=_=>(_-a/2)/u.k+u.x,O=_=>(_-o/2)/u.k+u.y,I=([_,A,U,L],$=1.06)=>{p=i.inset?.()??p;let lt=Math.max(60,a-p.l-p.r),q=Math.max(60,o-p.t-p.b),it=Math.min(lt/U,q/L)/$;return{x:_+U/2-(p.l-p.r)/2/it,y:A+L/2-(p.t-p.b)/2/it,k:it}},D=_=>[_.x+_.k*_.F.box[0],_.y+_.k*_.F.box[1],_.k*_.w,_.k*_.h],z=()=>I(D(h[0])).k*.7,E=Math.min(...h.map(_=>_.k)),S=()=>.55/E;function F(_,A){if(bd||f||!a){u=_,b=null,st();return}let U={...u},L=a/U.k,$=a/_.k,lt=_.x-U.x,q=_.y-U.y,it=lt*lt+q*q,xt=Math.sqrt(it),ft=1.35,ut,gt;if(xt<1e-6*L){let C=Math.sign($-L)||1;ut=Math.abs(Math.log($/L))/ft,gt=j=>({x:U.x,y:U.y,k:a/(L*Math.exp(C*ft*j*ut))})}else{let C=($*$-L*L+ft**4*it)/(2*L*ft*ft*xt),j=($*$-L*L-ft**4*it)/(2*$*ft*ft*xt),V=Math.log(Math.sqrt(C*C+1)-C);ut=(Math.log(Math.sqrt(j*j+1)-j)-V)/ft,gt=Mt=>{let _t=Mt*ut,Vt=Math.cosh(V),Qt=L/(ft*ft*xt)*(Vt*Math.tanh(ft*_t+V)-Math.sinh(V));return{x:U.x+Qt*lt,y:U.y+Qt*q,k:a/(L*Vt/Math.cosh(ft*_t+V))}}}let K=A??Math.min(1500,Math.max(350,Math.abs(ut)*420)),Ct=performance.now();b=C=>{let j=Math.min(1,(C-Ct)/K),V=j<.5?4*j**3:1-(-2*j+2)**3/2;return u=j>=1?{..._}:gt(V),j<1},st()}let J=(_,A)=>{g=h[_],i.sheet(_),F(I(D(h[_])),A)},X=null,Q=null,rt=null,Z=()=>X&&(X.nets?.length||X.parts?.length||X.sheets?.length);function st(){f||(m||=requestAnimationFrame(_=>{m=0,b&&!b(_)&&(b=null),tt(),b&&st()}))}function tt(){if(!a)return;r.setTransform(c,0,0,c,0,0),r.globalAlpha=1,r.fillStyle="#0a0a0a",r.fillRect(0,0,a,o),r.lineCap=r.lineJoin="round",Rt(),ct(h[0],1);let _=Ht(a/2+(p.l-p.r)/2,o/2,.5);_!=g&&!b&&(g=_,i.sheet(_.i))}function Rt(){let _=2540*u.k;for(;_<18;)_*=4;if(!(_>400)){r.fillStyle="#1b1b1b";for(let A=w(Math.ceil(v(0)/(_/u.k))*(_/u.k));A<a;A+=_)for(let U=x(Math.ceil(O(0)/(_/u.k))*(_/u.k));U<o;U+=_)r.fillRect(A,U,1,1)}}let Ut=_=>Math.max(_.k*_.w*u.k/(a-p.l-p.r),_.k*_.h*u.k/(o-p.t-p.b)),kt=_=>qi(.45,.8,Ut(_)),$t=_=>{let[A,U,L,$]=_.up<0?D(_):_.box2;return w(A)<a&&w(A+L)>0&&x(U)<o&&x(U+$)>0};function re(_){let A=_.k*u.k;return r.setTransform(c*A,0,0,c*A,c*w(_.x),c*x(_.y)),A}function ct(_,A){if(!$t(_))return;let U=_.F,L=re(_),$=1/L,lt=K=>Math.min(Math.max(K,$*.9),$*4),q=A,it=_.kids.reduce((K,Ct)=>Math.max(K,$t(Ct)?qi(.72,1,Ut(Ct)):0),0);A*=1-.86*it;let xt=Z()?.5:1;r.globalAlpha=A*xt;let ft=X?.sheets?.includes(_.i);ft&&(r.globalAlpha=A);for(let K in U.fill)r.fillStyle=K=="b"?br.b:br[K],r.fill(U.fill[K]);for(let K in U.line)for(let Ct in U.line[K])r.strokeStyle=br[K],r.lineWidth=lt(+Ct*(K=="a"?1:.9)),r.stroke(U.line[K][Ct]);if(rt?.net){let K="";r.lineWidth=lt(30);for(let Ct of _.where.keys()){let C=rt.net(Ct);C!=K&&(r.strokeStyle=r.fillStyle=K=C),r.stroke(Ot(_,Ct)),r.fill(_["d"+Ct])}}else if(rt){r.strokeStyle=r.fillStyle="#4a4a4a",r.lineWidth=lt(19);for(let K in _.wire)r.stroke(_.wire[K]);for(let K in _.dot)r.fill(_.dot[K])}else for(let K in _.wire)r.strokeStyle=xr[K],r.lineWidth=lt(19),r.stroke(_.wire[K]);if(!rt)for(let K in _.dot)r.fillStyle=xr[K],r.fill(_.dot[K]);if(rt?.part)for(let[K,Ct]of _.sym){let C=rt.part(K);if(!C)continue;r.strokeStyle=r.fillStyle=C;let j=r.globalAlpha;for(let V of Ct)for(let Y of U.bySym.get(V)??[])Y[1]&&(r.globalAlpha=j*.5,r.fill(Y.p),r.globalAlpha=j),Y[0]&&(r.lineWidth=lt(Y[2]*1.4),r.stroke(Y.p))}let ut=_.kids.map(K=>[K.box,1-kt(K)]),gt=Object.fromEntries(ut);r.lineWidth=lt(15),U.tagArt.forEach((K,Ct)=>{let C=r.globalAlpha;U.artBox[Ct]>=0&&(r.globalAlpha*=gt[U.artBox[Ct]]??1),r.strokeStyle=rt?.net?rt.net(_.nets[K[5]]):rt?"#6b6b6b":xr[_.kind[K[5]]],r.stroke(K.p),r.globalAlpha=C}),Kt(_,L,A*(1-it)*(ft?1:xt),gt,null);for(let K of _.kids){let Ct=kt(K),C=K.k*Math.max(K.w,K.h)*u.k,j=qi(30,90,C)*(.6+.4*Ct);j>.01&&ct(K,q*j)}if(St(_,q),re(_),X?.nets)for(let K of X.nets)yt(_,K,1);if(Q?.net&&!X?.nets?.includes(Q.net)&&yt(_,Q.net,.85),X?.parts)for(let K of X.parts)for(let Ct of _.sym.get(K)??[])Nt(_,Ct,1);if(Q?.part&&!X?.parts?.includes(Q.part))for(let K of _.sym.get(Q.part)??[])Nt(_,K,.7);if(Q?.sheet!=null&&h[Q.sheet].up==_.i){let K=U.boxes[h[Q.sheet].box];r.globalAlpha=1,r.strokeStyle=pi,r.lineWidth=2.5/L,r.strokeRect(...K)}if(X?.sheets){for(let K of X.sheets)if(h[K].up==_.i){let Ct=U.boxes[h[K].box];r.globalAlpha=.9*(1-kt(h[K])),r.strokeStyle=pi,r.lineWidth=2/L,r.strokeRect(...Ct)}}}function St(_,A){r.setTransform(c,0,0,c,0,0),r.textBaseline="middle",r.font='500 12px "Roboto Mono",monospace';for(let U of _.kids){let[L,$,lt,q]=U.box2,it=w(L),xt=x($),ft=lt*u.k,ut=q*u.k,gt=1-qi(6,7.5,_.F.names[U.box]*_.k*u.k||0),K=A*gt*(1-kt(U))*qi(54,74,ft)*qi(16,26,ut)*(Z()&&!X.sheets?.includes(U.i)?.6:1);if(K<.05||it>a||xt>o||it+ft<0||xt+ut<0)continue;let Ct=[];for(let V of U.name.split(" "))Ct.length&&(Ct.at(-1)+" "+V).length*7.3<ft-8?Ct[Ct.length-1]+=" "+V:Ct.push(V);let C=Math.max(...Ct.map(V=>V.length))*7.21,j=Ct.length*15;C>ft+14||j>ut+6||(r.globalAlpha=K*.8,r.fillStyle="#0a0a0a",r.fillRect(it+(ft-C)/2-4,xt+(ut-j)/2-2,C+8,j+4),r.globalAlpha=K,r.fillStyle=pi,Ct.forEach((V,Y)=>r.fillText(V,it+(ft-V.length*7.21)/2,xt+(ut-j)/2+8+Y*15)))}}let Ot=(_,A)=>_["p"+A]??=(()=>{let U=new Path2D,L=_["d"+A]=new Path2D,$=_.where.get(A);for(let[lt,q,it,xt,ft]of _.F.wires)$.has(lt)&&(U.moveTo(q,it),U.lineTo(xt,ft));for(let[lt,q,it]of _.F.dots)$.has(lt)&&(L.moveTo(q+42,it),L.arc(q,it,42,0,7));return U})();function yt(_,A,U){let L=_.where.get(A);if(!L)return;let $=_.F,lt=_.k*u.k,q=Ot(_,A);r.globalAlpha=.28*U,r.strokeStyle=rt?.net?rt.net(A):xr[e[A]],r.lineWidth=Math.max(110,9/lt),r.stroke(q),r.globalAlpha=U,r.strokeStyle=pi,r.lineWidth=Math.max(26,2/lt),r.stroke(q),r.fillStyle=pi;for(let[it,xt,ft]of $.dots)L.has(it)&&(r.beginPath(),r.arc(xt,ft,Math.max(45,3/lt),0,7),r.fill());r.lineWidth=Math.max(20,1.4/lt);for(let it of $.tagArt)L.has(it[5])&&r.stroke(it.p);$.syms.forEach((it,xt)=>{for(let ft of it[5])L.has(ft[2])&&(r.beginPath(),r.arc(ft[3],ft[4],Math.max(38,2.4/lt),0,7),r.fill())}),Kt(_,lt,U,null,it=>L.has(it[8]))}function Nt(_,A,U){let L=_.F,$=_.k*u.k,lt=L.syms[A];r.globalAlpha=U;for(let q of L.bySym.get(A)??[])q[1]&&(r.fillStyle=q[1]=="b"?"#3a3a3a":pi,r.fill(q.p));r.strokeStyle=pi;for(let q of L.bySym.get(A)??[])q[0]&&(r.lineWidth=Math.max(q[2]*1.35,1.7/$),r.stroke(q.p));Kt(_,$,U,null,(q,it)=>q[7]==A||q[7]<0&&q[8]<0&&q[1]>lt[1]&&q[1]<lt[3]&&q[2]>lt[2]&&q[2]<lt[4])}function Kt(_,A,U,L,$){let lt=_.F,q=(0-w(_.x))/A,it=(a-w(_.x))/A,xt=(0-x(_.y))/A,ft=(o-x(_.y))/A,ut=0,gt="";r.textBaseline="alphabetic",r.textAlign="left",lt.text.forEach((K,Ct)=>{let C=K[3]*Ja,j=C*A;if(j<3.6||$&&!$(K,Ct)||K[1]<q-4e3||K[1]>it+4e3||K[2]<xt-4e3||K[2]>ft+4e3)return;let V=U*qi(3.4,5.5,j);if(L&&lt.boxOf[Ct]>=0&&(V*=L[lt.boxOf[Ct]]??1),V<.02)return;let Y=_.text?.[Ct]??K[0];if(K[7]>=0&&(Y=_.refs[K[7]]+Y),!Y)return;r.globalAlpha=V;let Mt=$?pi:K[8]>=0&&"hlap".includes(K[6])?rt||_.kind[K[8]]=="signal"||_.kind[K[8]]=="none"?br[K[6]]:xr[_.kind[K[8]]]:br[K[6]];Mt!=gt&&(r.fillStyle=gt=Mt),C!=ut&&(r.font=`${K[6]=="r"?500:400} ${ut=C}px "Roboto Mono",monospace`);let _t=Y.includes("~{")?[Y.indexOf("~{"),Y.indexOf("}")-Y.indexOf("~{")-2]:null;_t&&(Y=Y.replace(/~\{(.*?)\}/g,"$1"));let Vt=Y.length*C*Xi,Qt=K[9]&&Vt>K[9]?K[9]/Vt:1,de=-K[4]/2*Vt*Qt;K[5]||Qt<1?(r.save(),r.translate(K[1],K[2]),K[5]&&r.rotate(K[5]*Math.PI/180),r.scale(Qt,1),r.fillText(Y,de/Qt,0),_t&&r.fillRect(de/Qt+_t[0]*C*Xi,-C*.86,_t[1]*C*Xi,C*.07),r.restore()):(r.fillText(Y,K[1]+de,K[2]),_t&&r.fillRect(K[1]+de+_t[0]*C*Xi,K[2]-C*.86,_t[1]*C*Xi,C*.07))})}function Ht(_,A,U=.45){let L=h[0];for(;;){let $=L.kids.find(lt=>{let q=lt.box2;return kt(lt)>U&&_>=w(q[0])&&_<=w(q[0]+q[2])&&A>=x(q[1])&&A<=x(q[1]+q[3])});if(!$)return L;L=$}}function Yt(_,A){let U=Ht(_,A),L=U.F,$=U.k*u.k,lt=(_-w(U.x))/$,q=(A-x(U.y))/$,it=6/$,xt=j=>U.nets[j];if($*100<.25&&!U.kids.length)return null;let ft=it,ut=null,gt=1e9;if(L.syms.forEach((j,V)=>{let Y=Math.min(it,60,j[0]?1e9:.2*Math.max(j[3]-j[1],j[4]-j[2]));j[5].forEach((Mt,_t)=>{let Vt=Math.hypot(Mt[3]-lt,Mt[4]-q);Vt<Y&&Vt<gt&&xt(Mt[2])>0&&(gt=Vt,ut={net:xt(Mt[2]),pin:j[0]?null:[U.refs[V],...U.pins?.[V]?.[_t]??Mt]})})}),ut&&gt<1.5/$)return ut;ut&&(ft=gt*.8),L.syms.some((j,V)=>!j[0]&&U.refs[V]&&lt>j[1]&&lt<j[3]&&q>j[2]&&q<j[4])&&(ft=Math.min(ft,12));for(let[j,V,Y,Mt,_t]of L.wires){let Vt=Mt-V,Qt=_t-Y,de=Vt*Vt+Qt*Qt,Zt=de?Math.max(0,Math.min(1,((lt-V)*Vt+(q-Y)*Qt)/de)):0,Ue=Math.hypot(lt-V-Zt*Vt,q-Y-Zt*Qt);Ue<ft&&xt(j)>0&&(ft=Ue,ut={net:xt(j)})}if(ut||(L.text.forEach((j,V)=>{if(j[8]<0||!(xt(j[8])>0))return;let Y=(U.text?.[V]??j[0]).length*j[3]*Ja*Xi,Mt=-j[4]/2*Y,_t=lt-j[1],Vt=q-j[2],[Qt,de]=j[5]?[-Vt,_t]:[_t,Vt];Qt>=Mt-20&&Qt<=Mt+Y+20&&de<=40&&de>=-j[3]*1.3&&(ut={net:xt(j[8])})}),ut))return ut;let Ct=1e18;if(L.syms.forEach((j,V)=>{let Y=Math.max(0,5/$-Math.min(j[3]-j[1],j[4]-j[2])/2);if(lt>=j[1]-Y&&lt<=j[3]+Y&&q>=j[2]-Y&&q<=j[4]+Y){let Mt=(j[3]-j[1])*(j[4]-j[2]);if(Mt<Ct)if(j[0]){let _t=xt(j[5][0]?.[2]);_t>0&&(ut={net:_t},Ct=Mt)}else U.refs[V]&&(ut={part:U.refs[V]},Ct=Mt)}}),ut)return ut;let C=U.kids.find(j=>{let V=L.boxes[j.box];return lt>=V[0]&&lt<=V[0]+V[2]&&q>=V[1]&&q<=V[1]+V[3]});return C?{sheet:C.i}:null}let et=new Map,ht=null,R=null,Wt=0,pt=[0,0],Ft=0,Tt=(_,A,U)=>{let L=Math.min(S(),Math.max(z(),u.k*U)),$=v(_),lt=O(A);u.k=L,u.x=$-(_-a/2)/L,u.y=lt-(A-o/2)/L,st()};s.addEventListener("pointerdown",_=>{s.setPointerCapture(_.pointerId),et.set(_.pointerId,[_.offsetX,_.offsetY]),ht=et.size==1?[_.offsetX,_.offsetY]:null,b=null,pt=[0,0]}),s.addEventListener("pointermove",_=>{let A=[_.offsetX,_.offsetY],U=et.get(_.pointerId);if(U){let L=[...et].find(([q])=>q!=_.pointerId)?.[1],$=A[0]-U[0],lt=A[1]-U[1];if(L){let q=Math.hypot(U[0]-L[0],U[1]-L[1]),it=Math.hypot(A[0]-L[0],A[1]-L[1]);u.x-=$/2/u.k,u.y-=lt/2/u.k,q>1&&Tt((A[0]+L[0])/2,(A[1]+L[1])/2,it/q)}else(!ht||Math.hypot(A[0]-ht[0],A[1]-ht[1])>4)&&(u.x-=$/u.k,u.y-=lt/u.k,pt=[pt[0]*.6+$*.4,pt[1]*.6+lt*.4],Ft=performance.now(),i.hover(null),Q=null,st());et.set(_.pointerId,A);return}_.pointerType=="mouse"&&(R=A,Wt||=requestAnimationFrame(()=>{if(Wt=0,!R||b)return;let L=Yt(...R);s.style.cursor=L?"pointer":"grab",T(L),i.hover(L,R)}))});let Bt=_=>{if(!et.delete(_.pointerId))return;let A=performance.now()-Ft<60;if(ht&&Math.hypot(_.offsetX-ht[0],_.offsetY-ht[1])<6&&_.type=="pointerup"&&!_.button)i.pick(Yt(_.offsetX,_.offsetY),[_.offsetX,_.offsetY]);else if(!et.size&&A&&!bd&&Math.hypot(...pt)>2){let[U,L]=pt;b=()=>(u.x-=U/u.k,u.y-=L/u.k,U*=.92,L*=.92,Math.hypot(U,L)>.3),st()}ht=null};s.addEventListener("pointerup",Bt),s.addEventListener("pointercancel",Bt),s.addEventListener("pointerleave",()=>{R=null,T(null),i.hover(null)}),s.addEventListener("wheel",_=>{if(_.preventDefault(),b=null,_.deltaMode==0&&!_.ctrlKey&&Math.abs(_.deltaX)>Math.abs(_.deltaY)){u.x+=_.deltaX/u.k,st();return}Tt(_.offsetX,_.offsetY,Math.exp(-_.deltaY*(_.ctrlKey?.01:_.deltaMode?.05:.0018)))},{passive:!1}),s.addEventListener("dblclick",_=>{let A=Ht(_.offsetX,_.offsetY,.3);J(A.i)});let It=(_,A)=>_?.part===A?.part&&_?.net===A?.net&&_?.sheet===A?.sheet,T=_=>{It(_,Q)||(Q=_,st())},M=()=>{let _=n.clientWidth,A=n.clientHeight;if(!_||!A){a=0;return}let U=!a,L=[u.x,u.y];c=Math.min(devicePixelRatio,2.5),a=_,o=A,s.width=a*c,s.height=o*c,s.style.width=a+"px",s.style.height=o+"px",(U||!b)&&(p=i.inset?.()??p,(U||!M.w||Math.abs(M.w/_-1)>.04||Math.abs(M.h/A-1)>.04)&&(b=null,u=W?W():I(D(g)))),M.w=_,M.h=A,f||tt()},W=null;new ResizeObserver(M).observe(n);function at({parts:_=[],nets:A=[]},U){let L=null,$=(ft,ut,gt,K,Ct)=>{let C=[ft.x+ft.k*ut,ft.y+ft.k*gt,ft.x+ft.k*K,ft.y+ft.k*Ct];L=L?[Math.min(L[0],C[0]),Math.min(L[1],C[1]),Math.max(L[2],C[2]),Math.max(L[3],C[3])]:C},lt=null;if(_.length)for(let ft of h)for(let ut of _)for(let gt of ft.sym.get(ut)??[])lt??=ft,lt==ft&&$(ft,...ft.F.syms[gt].slice(1,5));if(!lt&&A.length){let ft=h.filter(ut=>A.some(gt=>ut.where.has(gt)));if(lt=ft.includes(U)?U:ft.sort((ut,gt)=>gt.i-ut.i)[0],lt)for(let[ut,gt,K,Ct,C]of lt.F.wires)A.includes(lt.nets[ut])&&$(lt,Math.min(gt,Ct),Math.min(K,C),Math.max(gt,Ct),Math.max(K,C));lt&&!L&&(L=[...D(lt)].map((ut,gt,K)=>gt<2?ut:ut+K[gt-2]))}if(!lt)return null;let q=3400*lt.k,it=Math.max(L[2]-L[0]+q*2,11e3*lt.k),xt=Math.max(L[3]-L[1]+q*2,7500*lt.k);return{n:lt,box:[(L[0]+L[2])/2-it/2,(L[1]+L[3])/2-xt/2,it,xt]}}return{idle:()=>f||!m&&!b,cv:s,nodes:h,paint:tt,draw:st,pick:Yt,openSheet:J,sheet:()=>g.i,fit:()=>J(g.i),pause(_){f=_,_||(M(),st())},up:()=>g.up>=0&&J(g.up),view:()=>u,zoomBy:_=>{let A=[a/2+(p.l-p.r)/2,o/2],U={x:v(A[0]),y:O(A[1])},L=Math.min(S(),Math.max(z(),u.k*_));F({k:L,x:U.x-(A[0]-a/2)/L,y:U.y-(A[1]-o/2)/L},220)},glow(_){X=_,st()},tint(_){rt=_,st()},tick:st,goto(_,A){let U=at(_,g);if(!U)return;let L=()=>I(U.box,1);W=L,g=U.n,i.sheet(g.i),F(L(),A),W=null},screen:(_,A,U)=>{let L=h[_];return[w(L.x+L.k*A),x(L.y+L.k*U)]}}}var Kl={};hh(Kl,{LINES:()=>Fl,SIMS:()=>vr,amount:()=>no,bomRow:()=>zl,circuitPage:()=>Gl,esc:()=>he,fieldPage:()=>Xl,guide:()=>kl,heatPage:()=>ql,home:()=>Nl,link:()=>Qe,net:()=>Bl,part:()=>Ol,scope:()=>jl,simHead:()=>Hl,suggest:()=>to,usd:()=>_r,volts:()=>Fs,watts:()=>io});var he=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),_d=n=>he(n).replace(/([_/])(?=.)/g,"$1<wbr>"),_r=n=>"$"+n.toFixed(n<.01?4:2),Qe=(n,t,e="")=>`<a${e&&` class="${e}"`} href="${he(t)}" target="_blank" rel="noopener">${he(n)}</a>`,gn=(n,t,e)=>`<div class="tile"><b>${he(n)}${t?`<small>${he(t)}</small>`:""}</b><span>${he(e)}</span></div>`,mi=(n,t,e="",i="")=>`<button class="row ${i}" ${e}><span>${n}</span><span class="n">${t}</span></button>`,to=(n,t,e)=>`${n.repo}/issues/new?title=${encodeURIComponent(t+": ")}&body=${encodeURIComponent(`

`+e)}`,vr={circuit:["Circuit"],heat:["Heat"],field:["Field"]};function Nl(n,t,e){let i=t.reduce((a,o)=>a+o.qty,0),s=t.reduce((a,o)=>a+o.qty*(o.price??0),0),r=a=>`${n.repo}/raw/main/outputs/${a}`;return`<p class="lead">${he(n.what)}</p><div class="tiles">${n.highlights.map(a=>gn(...a)).join("")}${gn(i,"","parts")}${gn("$"+s.toFixed(0),"","in parts")}</div>
${n.guide.length?'<button class="btn primary" data-guide="0">Take the tour</button>':""}
${e?`<h2>Simulate</h2><div class="files three">${Object.entries(vr).map(([a,[o]])=>`<button class="btn" data-sim="${a}">${o}</button>`).join("")}</div>`:""}
${n.guide.length?"<h2>How it works</h2>":""}${n.guide.map((a,o)=>mi(`<i>${o+1}</i>${he(a.title)}`,"\u2192",`data-guide="${o}"`)).join("")}
<h2>Build it</h2><div class="files">${Qe("Gerbers",r("gerbers.zip"),"btn")}${Qe("Assembly",n.repo+"/tree/main/outputs/assembly","btn")}${Qe("KiCad",n.repo+"/archive/refs/heads/main.zip","btn")}${Qe("3D model",r("3d-model.step"),"btn")}</div>${n.kit?Qe(n.kit[0],n.kit[1],"btn"):""}
${Object.keys(n.specs).length?"<h2>Specs</h2>":""}<dl>${Object.entries(n.specs).map(([a,o])=>`<dt>${he(a)}</dt><dd>${he(o)}</dd>`).join("")}</dl>
<h2>Parts</h2><div id="bom">${t.map((a,o)=>mi(`${he(a.mpn||a.value)}<small>\xD7${a.qty}</small>`,a.price?_r(a.price*a.qty):"\u2013",`data-bom="${o}"`)).join("")}</div>
<p class="links">${Qe("Suggest a change",to(n,n.name,n.view))}${Qe("Discord","https://discord.gg/anHQrWH934")}${Qe("License",n.repo+"/blob/main/license.md")}</p><p class="mark">Excessive Overkill</p>`}var eo=(n,t,e)=>`<div class="head"><button class="back" data-back aria-label="Back">\u2190</button><div><span class="label">${he(n)}</span><h2 class="big">${_d(t)}</h2>${e?`<p>${he(e)}</p>`:""}</div></div>`,kl=(n,t)=>{let e=n.guide[t];return`${eo(`${t+1} of ${n.guide.length}`,e.title)}<p class="lead">${he(e.text)}</p><div class="step">${t?`<button class="btn" data-guide="${t-1}">Back</button>`:""}${t<n.guide.length-1?`<button class="btn primary" data-guide="${t+1}">Next: ${he(n.guide[t+1].title)}</button>`:'<button class="btn primary" data-home>Done</button>'}</div>
<h2>Look closer</h2>${e.main.map(i=>{let s=n.parts.get(i);return mi(`${he(s.kind||i)}<small>${he(s.label)}</small>`,i,`data-part="${i}"`)}).join("")}${mi("Schematic","\u2192",`data-sheet="${e.at}"`)}<p class="count">${e.parts.length} part${e.parts.length>1?"s":""}</p>`},Ol=(n,t,e)=>{let i=t.row?t.row.refs.filter(r=>r!=t.ref&&n.parts.has(r)):[],s=t.pins.slice().sort((r,a)=>(+r.n||1e6)-(+a.n||1e6)||(r.n<a.n?-1:1));return`${eo(t.ref,t.label&&t.label!=t.kind?t.label:t.kind||t.value||t.ref,t.label?t.kind:"")}${t.desc?`<p class="desc">${he(t.desc)}</p>`:""}
<div class="files">${t.ds?Qe("Datasheet",t.ds,"btn"):""}${t.row?.lcsc?Qe(t.row.price?_r(t.row.price)+" at LCSC":"LCSC",`https://www.lcsc.com/product-detail/${t.row.lcsc}.html`,"btn"):""}<button class="btn" data-show="sch">Schematic</button><button class="btn" data-show="board">Board</button></div>
${t.dnp?'<p class="count">Left empty on purpose</p>':""}${t.group!=null?mi("Part of",he(n.guide[t.group].title),`data-guide="${t.group}"`,"of"):""}
${s.length?`<h2>Pins</h2>${Qa(s.map(r=>`<button class="pin ${n.nets[r.net]?.kind??""}" data-net="${r.net}"><span>${he(r.n)}</span><span>${he(r.name)}</span><span>${_d(n.nets[r.net]?.kind=="none"?"\u2013":n.nets[r.net]?.short??"")}</span></button>`),48)}`:""}
${i.length?`<h2>Same part</h2><div class="chips">${Qa(i.map(r=>`<button data-part="${r}">${r}</button>`),24)}</div>`:""}<p class="links">${Qe("Suggest a change",to(n.B,t.ref,e))}</p>`},Bl=(n,t,e,i,s,r)=>{let a=n.nets[t],o=c=>c<10?c.toFixed(1):Math.round(c).toLocaleString("en");return`${eo(a.kind=="gnd"?"Ground":a.kind=="power"?"Power":"Net",a.short,`${a.pins.length} pin${a.pins.length==1?"":"s"}`)}
${Object.keys(e).length?`<h2>Copper</h2>${Object.entries(e).map(([c,l])=>`<div class="len"><i style="background:${i[c]}"></i><span>${he(s[c])}</span><b>${l[1]>12&&l[1]>l[0]?o(l[1])+"<small>mm\xB2</small>":o(l[0])+"<small>mm</small>"}</b></div>`).join("")}`:""}
<div class="files"><button class="btn" data-show="sch">Schematic</button><button class="btn" data-show="board">Board</button></div>
<h2>Connects</h2>${Qa(a.pins.map(([c,l])=>{let h=n.parts.get(c),d=h.pins.find(u=>u.n==l);return mi(`${c}<small>${he(d?.name||h.label||h.kind)}</small>`,"pin "+he(l),`data-part="${c}"`)}),40)}<p class="links">${Qe("Suggest a change",to(n.B,a.short,r))}</p>`},zl=(n,t,e)=>`${eo(`\xD7${t.qty}`,t.mpn||t.value,t.mpn&&t.value!=t.mpn?t.value:"")}<div class="tiles">${gn(t.price?_r(t.price):"\u2013","","each")}${gn(t.price?_r(t.price*t.qty):"\u2013","","together")}</div><div class="files">${t.lcsc?Qe("LCSC",`https://www.lcsc.com/product-detail/${t.lcsc}.html`,"btn"):""}</div><h2>Where</h2><div class="chips">${Qa(t.refs.filter(i=>n.parts.has(i)).map(i=>`<button data-part="${i}">${i}</button>`),60)}</div>`,Qa=(n,t)=>n.length<=t+5?n.join(""):n.slice(0,t).join("")+`<details class="more"><summary>${n.length-t} more</summary>${n.slice(t).join("")}</details>`,Za=n=>n==null?"\u2013":n>=1e3?(n/1e3).toFixed(n<1e4?1:0)+"k":n>=100?n.toFixed(0):n>=1?String(+n.toPrecision(2)):n.toPrecision(n<.1?1:2),no=Za,Fs=n=>n==null?"\u2013":Math.abs(n)<.005?"0 V":n.toFixed(Math.abs(n)<10?2:1)+" V",io=n=>n==null?"\u2013":n>=1?n.toFixed(1)+" W":n>=.001?Math.round(n*1e3)+" mW":"0 mW",Hl=(n,t)=>{let e=t.type.options,i=t.count.max;return`<div class="sim"><div class="seg fill" aria-label="Simulation">${Object.entries(vr).map(([s,[r]])=>`<button data-sim="${s}" aria-pressed="${n.k==s}">${r}</button>`).join("")}<button data-sim="" aria-label="Close simulation">\xD7</button></div>
<h2>${he(t.count.label)}</h2><div class="seg fill" id="count">${Array.from({length:i+1},(s,r)=>`<button data-n="${r}" aria-pressed="${r==n.n}">${r}</button>`).join("")}</div>
<h2>${he(t.type.label)}</h2><div class="kinds" id="kinds">${Object.entries(e).map(([s,r])=>`<button class="btn" data-t="${s}" aria-pressed="${s==n.t}">${he(r.name)}</button>`).join("")}</div><p class="note">${he(e[n.t].note)}</p></div>`},Vl=(n,t)=>`<div class="scale"><i style="background:linear-gradient(90deg,${n})"></i>${t.map(([e,i,s=""])=>`<span class="${s}" style="left:${(i*100).toFixed(1)}%">${he(e)}</span>`).join("")}</div>`,s_=(n,t)=>{let e=Math.min(...n),i=Math.max(...n),s=n.length;return`<svg class="spark" viewBox="0 0 92 20" aria-hidden="true"><path d="${n.map((r,a)=>a%2?"":`${a?"L":"M"}${(a/s*92).toFixed(1)} ${(18-(r-e)/(i-e)*16).toFixed(1)}`).join("")}"/></svg>`};function Gl(n,t,e,i,s,r,a){return`<div class="tiles">${gn(t.input.toFixed(1),"W","power in")}${gn(t.heat.toFixed(1),"W","lost as heat")}</div>${Vl(i,s)}${r_(r,t.us)}<h2>Signals</h2>${e.map(([o,c,l])=>{let h=t.wave(n.nets[c].name),d=t.mean(n.nets[c].name);return mi(he(o),h?s_(h):Fs(d),`data-net="${c}"`)}).join("")}${Wl(a)}`}var r_=(n,t)=>`<div class="play"><button class="btn" data-play aria-label="${n?"Pause":"Play"}">${n?"\u275A\u275A":"\u25B6"}</button><input type="range" id="when" min="0" max="1" step="0.001" aria-label="Time"><output id="clock"></output></div>`,Wl=n=>`<p class="links">${Qe("How it was solved",n+"/tree/main/outputs/sims")}</p>`;function ql(n,t,e,i,s){let r=t.order.filter(a=>n.parts.get(a)?.on&&!n.parts.get(a).dnp).slice(0,8);return`<div class="tiles">${gn(Math.round(t.at(r[0])),"\xB0C","hottest part")}${gn(Math.round(t.mean),"\xB0C","board average")}</div>${Vl(e,i)}<h2>Hottest</h2>${r.map(a=>{let o=n.parts.get(a);return mi(`${he(o.kind||a)}<small>${a}</small>`,Math.round(t.at(a))+" \xB0C",`data-part="${a}"`)}).join("")}${Wl(s)}`}function Xl(n,t,e,i,s,r){let o=e.count.label.replace(/s\b.*/,""),c=[[e.field.always_name??"Always on",t.base(11.55)],...Array.from({length:n.n},(l,h)=>[`${o} ${h+1}`,t.port(h+1,11.55)])];return`<div class="seg fill" id="q">${[["magnetic","Magnetic"],["electric","Electric"]].map(([l,h])=>`<button data-q="${l}" aria-pressed="${n.q==l}">${h}</button>`).join("")}</div><div class="tiles">${gn(Za(t.cm),t.unit,"1 cm above")}${gn(Za(t.half),t.unit,"5 mm above")}</div>${Vl(i,s)}
<div class="play"><div class="seg"><button data-cut="" aria-pressed="${n.cut==null}">Shells</button><button data-cut="${n.cut??5}" aria-pressed="${n.cut!=null}">Slice</button></div>${n.cut==null?`<output>each ${t.levels>5?"3\xD7":"10\xD7"} stronger</output>`:`<input type="range" id="cut" min="1" max="14" step="0.5" value="${n.cut}" aria-label="Height above the board"><output id="cuth">${n.cut} mm</output>`}</div>
<h2>1 cm above, from</h2>${c.map(([l,h])=>`<div class="row"><span>${he(l)}</span><span class="n">${Za(h)} ${t.unit}</span></div>`).join("")}${Wl(r)}`}var Fl=["#18b87c","#b57bec"];function jl(n,t,e=296){let i=t.map(([x,v])=>[x,n.wave(v),n.mean(v)]).filter(x=>x[2]!=null);if(!i.length)return"";if(!i.some(x=>x[1]))return`<div class="tiles">${i.map(([x,,v])=>gn(Fs(v).replace(" V",""),"V",i.length>1?x:"steady")).join("")}</div>`;let r=i.flatMap(x=>x[1]??[x[2]]),a=Math.min(0,...r),o=Math.max(...r),c=[.5,1,2,5,10].find(x=>(o-a)/x<=5)??10,l=Math.floor(a/c+.05)*c,h=Math.max(l+c,Math.ceil(o/c-.05)*c),d=150,u=30,p=18,g=x=>8+(h-x)/(h-l)*(d-p-8),b=x=>u+x*(e-u-2),m=n.us,f=[.2,.5,1,2,5].find(x=>m/x<=5)??5,w=[];for(let x=l;x<=h+1e-6;x+=c)w.push(`<path class="grid" d="M${u} ${g(x).toFixed(1)}H${e}"/><text x="${u-6}" y="${(g(x)+4).toFixed(1)}" text-anchor="end">${+x.toFixed(1)}</text>`);for(let x=0;x<=m+1e-6;x+=f)w.push(`<text x="${b(x/m).toFixed(1)}" y="${d-3}" text-anchor="${x?x>m*.95?"end":"middle":"start"}">${+x.toFixed(1)}${x?"":" \xB5s"}</text>`);return`${i.length>1?`<div class="legend">${i.map(([x],v)=>`<span><i style="background:${Fl[v]}"></i>${he(x)}</span>`).join("")}</div>`:""}<div class="scope" data-l="${u}" data-w="${e}"><svg viewBox="0 0 ${e} ${d}" role="img" aria-label="Voltage over time">${w.join("")}${i.map(([,x,v],O)=>`<path d="${x?x.map((I,D)=>`${D?"L":"M"}${b(D/x.length).toFixed(1)} ${g(I).toFixed(1)}`).join(""):`M${u} ${g(v).toFixed(1)}H${e-2}`}" fill="none" stroke="${Fl[O]}" stroke-width="1.6"/>`).join("")}<path class="head" id="playhead" d="M0 6V${d-p}"/></svg><output></output></div>`}var Jl={};hh(Jl,{circuit:()=>a_,field:()=>$l,heat:()=>o_});var so=new Map,Yl=n=>(so.has(n)||so.set(n,qa(`sims/${n}.bin`).catch(t=>{throw so.delete(n),t})),so.get(n)),Ns=(n,[t,e],i)=>{let s=n.bytes([t,e*i.BYTES_PER_ELEMENT]);return new i(s.slice().buffer)},yr=(n,t,e)=>{for(let i=t;i<n.length;i++)i%e>=t&&(n[i]+=n[i-t]);return n};async function a_(n,t){let e=await Yl("circuit-"+n),i=e.cases[t];e.w??=yr(Ns(e,e.waves,Uint8Array),1,e.steps),e.ix??=new Map(e.nets.map((o,c)=>[o,c])),i.of??=new Map(Array.from({length:i.busy.length/2},(o,c)=>[i.busy[c*2],i.busy[c*2+1]]));let s=i.m??=Ns(e,i.mean,Int16Array),r=i.p??=Ns(e,i.watts,Uint16Array);e.px??=new Map(e.parts.map((o,c)=>[o,c]));let a=o=>{let c=i.of.get(o),[l,h]=e.scale[c];return Array.from(e.w.subarray(c*e.steps,(c+1)*e.steps),d=>l+d/255*h)};return{us:e.us,steps:e.steps,input:i.input,heat:i.heat,busy:o=>i.of.has(e.ix.get(o)),has:o=>e.ix.has(o),mean:o=>e.ix.has(o)?s[e.ix.get(o)]/100:null,wave:o=>i.of.has(e.ix.get(o))?a(e.ix.get(o)):null,watts:o=>e.px.has(o)?r[e.px.get(o)]/1e4:null,at(o,c){let l=e.ix.get(o);if(l==null)return null;let h=i.of.get(l);if(h==null)return s[l]/100;let d=Math.floor(c),u=c-d,p=h*e.steps,[g,b]=e.scale[h],m=e.w[p+d%e.steps],f=e.w[p+(d+1)%e.steps];return g+(m+(f-m)*u)/255*b}}}async function o_(n,t){let e=await Yl("heat-"+n),i=e.cases[t],s=c=>i["_"+c]??=yr(yr(Ns(e,i[c],Uint8Array),e.nx,1e9),1,e.nx),r=i.t??=Ns(e,i.parts,Uint16Array);e.ix??=new Map(e.parts.map((c,l)=>[c,l]));let a=c=>e.ix.has(c)?r[e.ix.get(c)]/65535*e.hi+e.air:null,o=[...e.parts.keys()].sort((c,l)=>r[l]-r[c]).map(c=>e.parts[c]);return{nx:e.nx,ny:e.ny,air:e.air,hi:e.hi+e.air,top:s("top"),bottom:s("bottom"),at:a,part:c=>e.ix.has(c)?r[e.ix.get(c)]/65535:0,order:o,mean:i.board[0]+e.air,spot(c,l,h){let d=Math.floor(c/e.cell),u=Math.floor(l/e.cell);return d<0||u<0||d>=e.nx||u>=e.ny?null:s(h?"top":"bottom")[u*e.nx+d]/255*e.hi+e.air}}}async function $l(n,t,e){let i=await Yl(n+"-"+t),s=i.vox,r=s.nx*s.ny*s.nz,a=i.decades,o=i.vol.length-3;i.v??=i.vol.map(m=>yr(yr(Ns(i,m,Uint8Array),s.nx,s.nx*s.ny),1,s.nx));let c=i.sq??=Float32Array.from({length:256},(m,f)=>f?10**(2*a*(f/255-1)):0),l=new Float32Array(r),h=(m,f)=>{if(f)for(let w=0;w<r;w++)l[w]+=c[m[w]]*f},d=(e*e-1)/(o*o-1);e?(h(i.v[1],1-d),h(i.v[2],d)):h(i.v[0],1);let u=new Float32Array(l);for(let m=1;m<=e;m++)h(i.v[2+m],1);let p=new Uint8Array(r);for(let m=0;m<r;m++)p[m]=l[m]>0?Math.min(255,Math.max(0,(1+Math.log10(l[m])/2/a)*255)):0;let g=m=>Math.min(s.nz-1,Math.max(0,Math.round((m-s.z0)/s.d-.5)))*s.nx*s.ny,b=(m,f,w=x=>x)=>{let x=0;for(let v=g(f),O=v+s.nx*s.ny;v<O;v++)x=Math.max(x,w(m[v]));return Math.sqrt(x)*i.hi};return{vol:p,vox:s,unit:i.unit,hi:i.hi,lo:i.hi/10**a,levels:a*2,value:m=>i.hi*10**(a*(m-1)),cm:i.peak[e][0],half:i.peak[e][1],peak:m=>b(l,m),base:m=>b(u,m),port:(m,f)=>b(i.v[2+m],f,w=>c[w])}}var Jt=n=>document.querySelector(n),ao=n=>[...document.querySelectorAll(n)],{esc:Bs}=Kl,ho=Jt("#body"),c_=Jt("#panel"),Kn=Jt("#tip"),l_=async()=>{let[n,t]=await Promise.all([qa("board.bin"),fetch("schematic.bin").then(e=>{if(!e.ok)throw Error("schematic");return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).json()})]);return{D:n,X:t}},{D:Yi,X:nn}=await l_().catch(n=>{throw Jt("#load").innerHTML="Couldn\u2019t load. Refresh to try again.",n});await Promise.all(["400","500"].map(n=>document.fonts?.load(n+' 12px "Roboto Mono"'))).catch(()=>{});var h_=n=>n.startsWith("unconnected-")?"Not connected":n.startsWith("Net-(")?n.slice(5,-1).replace(/-(?:Pad)?([^-]+)$/," $1"):(n[0]=="/"?n.split("/").slice(n.endsWith("/")?-2:-1).join("/"):n).replace(/~\{(.*?)\}/g,"$1").replace(/\{slash\}/g,"/"),u_=n=>!n||n.startsWith("unconnected-")?"none":/^\/?GND/.test(n)?"gnd":/^\+/.test(n)?"power":"signal",te={B:xn,guide:xn.guide,nets:Yi.nets.map(n=>({name:n,short:h_(n),kind:u_(n),pins:[]})),parts:new Map,bom:Zn};{let n=new Map(Yi.parts.map(i=>[i[0],i])),t=new Map(Zn.flatMap(i=>i.refs.map(s=>[s,i])));for(let[i,[s,r,a,o,c,l]]of Object.entries(nn.parts)){let h=n.get(i);te.parts.set(i,{ref:i,value:s,desc:r.replace(/, /g,", "),ds:a,maker:o,sheet:c,dnp:l,kind:h?.[1]??"",label:h?.[2]||(/^(~|Conn_|Jumper_|D_)/.test(s)?"":s),row:t.get(i),pins:[],on:!!h})}for(let i of nn.sheets)nn.files[i.f].syms.forEach((s,r)=>{let a=te.parts.get(i.refs[r]);a&&s[5].forEach((o,c)=>{let[l,h]=i.pins?.[r]?.[c]??o,d=i.nets[o[2]];a.pins.some(u=>u.n==l)||(a.pins.push({n:l,name:h.replace(/~\{(.*?)\}/g,"$1"),net:d}),d>0&&te.nets[d].pins.push([a.ref,l]))})});let e=(i,s)=>i.endsWith("*")?s.startsWith(i.slice(0,-1)):i==s;xn.guide.forEach((i,s)=>{i.ids=nn.sheets.flatMap((r,a)=>i.sheets.some(o=>e(o,r.name))?[a]:[]),i.at=i.ids[0],i.parts??=[...te.parts.values()].filter(r=>i.ids.includes(r.sheet)&&r.on).map(r=>r.ref);for(let r of i.parts){let a=te.parts.get(r);a&&(a.group=s)}})}var pe={view:"board",sel:null},zs=matchMedia("(orientation:landscape)"),Md=n=>{let t=n.getBoundingClientRect(),e={l:0,r:0,t:0,b:0};if(n.id=="board"){let i=Jt("#rail").getBoundingClientRect();zs.matches?pe.view=="split"?e.t=40:e.l=i.right-t.left:(e.b=t.bottom-i.top,e.t=48)}else e.t=44;return n.id=="board"&&(e.b=Math.max(e.b,zs.matches?52:e.b)),e},je=()=>{},d_={glow:je,goto:je,home:je,mode:je,sim:je,volts:je,probe:je,busy:je,show:je,pause:je,size:je,flip:je,spread:je,addMarks:je,start:je,ready:je,labels:()=>[],lengths:()=>({}),idle:()=>!0,plates:{},st:{mode:"3d",layer:null}},jt,xe,Sd=!0;try{jt=gd(Jt("#board"),Yi,{inset:()=>Md(Jt("#board")),hover:(n,t)=>wd(n,t,Jt("#board")),pick:n=>{n?.part?He({part:n.part},"board"):n?.net?He({net:n.net},"board"):He(null,"board")},frame:()=>jt&&w_()})}catch(n){console.warn(n),jt=d_,Sd=!1,Jt("#views").hidden=!0,document.body.classList.add("no3d")}xe=xd(Jt("#sch"),nn,te.nets.map(n=>n.kind),{inset:()=>Md(Jt("#sch")),hover:(n,t)=>wd(n,t,Jt("#sch")),sheet:n=>xe&&Pd(n),pick:n=>{n?.sheet!=null?xe.openSheet(n.sheet):n?.part?He({part:n.part},"sch"):n?.net?He({net:n.net},"sch"):He(null,"sch")}});function wd(n,t,e){let i=t&&M_(n,t,e);if(!n&&!i){Kn.hidden=!0;return}let s,r;if(!n)s=i,r="";else if(n.pin)s=`${n.pin[0]} pin ${n.pin[1]}${n.pin[2]?"  "+n.pin[2].replace(/~\{(.*?)\}/g,"$1"):""}`,r=te.nets[n.net].short;else if(n.net)s=te.nets[n.net].short,r=te.nets[n.net].pins.length+" pins";else if(n.part){let h=te.parts.get(n.part);if(!h){Kn.hidden=!0;return}s=h.kind||h.label,r=[h.label!=s&&h.label,h.ref].filter(Boolean).join("  ")}else s=nn.sheets[n.sheet].name,r="Open";n&&i&&(r=i+(r?`
`+r:"")),Kn.innerHTML=`<b>${Bs(s)}</b>${Bs(r)}`,Kn.hidden=!1;let a=Jt("#stage").getBoundingClientRect(),o=e.getBoundingClientRect(),c=o.left-a.left+t[0],l=o.top-a.top+t[1];Kn.style.transform=`translate(${Math.round(Math.max(6,Math.min(c+16,a.width-Kn.offsetWidth-6)))}px,${Math.round(l>Kn.offsetHeight+24?l-Kn.offsetHeight-14:l+20)}px)`}var sh=n=>n?n.part?{parts:[n.part]}:n.net?{nets:[n.net],parts:[...new Set(te.nets[n.net].pins.map(t=>t[0]))]}:n.guide!=null?{parts:te.guide[n.guide].parts,sheets:te.guide[n.guide].ids}:n.bom!=null?{parts:Zn[n.bom].refs}:null:null,oo={},vd=()=>location.href.split("#")[0]+$i();function He(n,t,{push:e=!0,stay:i=!1}={}){let s=pe.sel;if(!n&&!s)return;n&&s&&JSON.stringify(n)==JSON.stringify(s)&&t!="panel"&&(n=null),pe.sel=n;let r=sh(n),a=n?.net?{nets:r.nets}:r;if(jt.glow(r),xe.glow(r?{...r,parts:n?.net?[]:r.parts}:null),_i(),e&&history.pushState(null,"",$i()),!r||i){oo={};return}let o=()=>jt.goto(r),c=()=>{n.guide!=null?xe.openSheet(te.guide[n.guide].at):xe.goto(n.bom!=null?{parts:[Zn[n.bom].refs[0]]}:a)};oo={board:t=="board"?null:o,sch:t=="sch"?null:c},Ed()}function Ed(){for(let n of pe.view=="split"?["board","sch"]:[pe.view])oo[n]?.(),oo[n]=null}function _i(){let n=pe.sel,t=Xt.k?Hl(Xt,ke):"";ho.innerHTML=t+(!n&&Xt.k?g_():n?n.part?Ol(te,te.parts.get(n.part),vd()):n.net?Bl(te,n.net,jt.lengths([n.net]),gr,$a,vd()):n.guide!=null?kl(te,n.guide):zl(te,Zn[n.bom]):Nl(xn,Zn,ke)),Xt.k&&(n&&x_(n),__()),wr||(c_.scrollTop=0),document.body.classList.toggle("picked",!!n)}ho.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset;if("sim"in e)bi(e.sim||null);else if(e.n)Mr({n:+e.n});else if(e.t)Mr({t:e.t});else if(e.q)Mr({q:e.q});else if("cut"in e)Mr({cut:e.cut?+e.cut:null});else if("play"in e)Ki(!Me.on);else if(e.part)He({part:e.part},"panel");else if(e.net)+e.net>0&&te.nets[e.net].kind!="none"&&He({net:+e.net},"panel");else if(e.guide!=null)jt.st.layer&&Hs(null),He({guide:+e.guide},"panel");else if(e.bom!=null)He({bom:+e.bom},"panel");else if("back"in e)history.state?.n>0||lo>0?history.back():He(null);else if("home"in e)He(null),jt.home();else if(e.sheet)An(pe.view=="board"?zs.matches?"split":"sch":pe.view),xe.openSheet(+e.sheet);else if(e.show){let i=pe.sel,s=sh(i);pe.view!=e.show&&pe.view!="split"&&An(e.show),e.show=="sch"?xe.goto(i.net?{nets:s.nets}:s):jt.goto(s)}});ho.addEventListener("pointerover",n=>{if(n.pointerType!="mouse")return;let t=n.target.closest("[data-part],[data-net],[data-guide],[data-bom]"),e=t?t.dataset.part?{part:t.dataset.part}:+t.dataset.net>0?{net:+t.dataset.net}:t.dataset.guide!=null&&!t.classList.contains("btn")?{guide:+t.dataset.guide}:t.dataset.bom!=null?{bom:+t.dataset.bom}:null:null;Td(e)});ho.addEventListener("pointerleave",()=>Td(null));var yd=null;function Td(n){let t=JSON.stringify(n);if(t==yd)return;yd=t;let e=sh(n??pe.sel);jt.glow(e),xe.glow(e?{...e,parts:(n??pe.sel).net?[]:e.parts}:null)}var Xt={k:null,n:ke?.count.start,t:ke?.type.start,q:"magnetic",cut:null},gi=ke?[...new Set([0,...Object.values(ke.supplies)])].sort((n,t)=>n-t):[],Gt=null,wr=!1,eh=0,f_=matchMedia("(prefers-reduced-motion: reduce)").matches,rh=(n,t)=>`rgb(${Cl(n,t)})`,Zl=n=>Array.from({length:12},(t,e)=>rh(n,e/11)).join(),Ad=n=>{for(let t=1;t<gi.length;t++)if(n<=gi[t]||t==gi.length-1)return Math.max(0,Math.min(1,(t-1+(n-gi[t-1])/(gi[t]-gi[t-1]))/(gi.length-1)))},p_=(n,t,e)=>t?t==e-1?"z":"":"a",Ql={circuit:()=>gi.map((n,t,e)=>[n+" V",t/(e.length-1),p_(e,t,e.length)]),heat:()=>{let n=[];for(let t=Math.ceil(Gt.air/10)*10;t<Gt.hi-4;t+=20)t>Gt.air+8&&n.push([t+"",(t-Gt.air)/(Gt.hi-Gt.air)]);return[[Gt.air+" \xB0C",0,"a"],...n,[Math.round(Gt.hi)+"",1,"z"]]},field:()=>{let n=e=>(Math.log10(e/Gt.hi)*2+Gt.levels)/Gt.levels,t=[];for(let e=Math.ceil(Math.log10(Gt.lo));e<=Math.log10(Gt.hi)+.01;e++){let i=n(10**e);t.push([(10**e>=1e3?10**e/1e3+"k":+(10**e).toPrecision(1))+(i>.99?" "+Gt.unit:""),i,i>.99?"z":i<.01?"a":""])}return Xt.q=="magnetic"&&t.push(["Earth",n(50),"at"]),t}},m_=ke?Object.entries(ke.watch).map(([n,t])=>[n,...[t].flat().map(e=>te.nets.findIndex(i=>i.name==e||i.name.endsWith("/"+e)))]).filter(n=>n[1]>0):[],g_=()=>Gt?Xt.k=="circuit"?Gl(te,Gt,m_,Zl("circuit"),Ql.circuit(),Me.on,xn.repo):Xt.k=="heat"?ql(te,Gt,Zl("heat"),Ql.heat(),xn.repo):Xl(Xt,Gt,ke,Zl(Xt.q),Ql.field(),xn.repo):'<div class="spin"></div>',b_=n=>{let t=te.nets[n].name,e=t.replace(/([+-])$/,i=>i=="+"?"-":"+");return e==t||/^\+/.test(t)?-1:te.nets.findIndex(i=>i.name==e)};function x_(n){if(!Gt)return;let t=n.part,e=(s,r,a)=>`<div class="tile"><b>${s}<small>${r}</small></b><span>${a}</span></div>`,i="";if(t&&Xt.k=="heat"&&Gt.at(t)!=null)i=`<div class="facts">${e(Math.round(Gt.at(t)),"\xB0C","temperature")}</div>`;else if(t&&Xt.k=="circuit"&&Gt.watts(t)!=null){let[s,r]=io(Gt.watts(t)).split(" ");i=`<div class="facts">${e(s,r,"turned to heat")}</div>`}else if(n.net&&Xt.k=="circuit"&&Gt.has(te.nets[n.net].name)){let s=b_(n.net),r=[[te.nets[n.net].short,te.nets[n.net].name]];s>0&&r.push([te.nets[s].short,te.nets[s].name]),i=jl(Gt,r)+(Gt.busy(r[0][1])?`<div class="play"><button class="btn" data-play>${Me.on?"\u275A\u275A":"\u25B6"}</button><input type="range" id="when" min="0" max="1" step="0.001" aria-label="Time"><output id="clock"></output></div>`:""),nh=r}i&&Jt("#body .head").insertAdjacentHTML("afterend",i)}var nh=null;function __(){let n=Jt("#when"),t=Jt("#cut"),e=Jt(".scope");if(n&&(n.oninput=()=>{Ki(!1),Me.i=n.value*Gt.steps,ks()}),t&&(t.oninput=()=>{Xt.cut=+t.value,Jt("#cuth").textContent=t.value+" mm",ah(),co()}),e){let i=+e.dataset.l,s=+e.dataset.w,r=e.querySelector("output"),a=c=>{let l=e.firstChild.getBoundingClientRect(),h=((c.clientX-l.left)/l.width*s-i)/(s-i-2);h<0||h>1||(Ki(!1),Me.i=Math.min(Gt.steps-1,h*Gt.steps),ks())},o=null;e.onpointermove=c=>{c.clientX!=o&&(o=c.clientX,(c.pointerType=="mouse"||c.buttons)&&a(c))},e.onpointerdown=a,e.say=()=>{r.textContent=nh.map(([c,l])=>(nh.length>1?c.at(-1).replace("-","\u2212")+" ":"")+Fs(Gt.at(l,Me.i))).join("\u2003")}}Xt.k=="circuit"&&ks()}var Me={i:0,on:!1,t:0,slow:14};function Ki(n){if(n=n&&Xt.k=="circuit",Me.on==n)return;Me.on=n,Me.t=0;let t=Jt("[data-play]");t&&(t.textContent=n?"\u275A\u275A":"\u25B6",t.setAttribute("aria-label",n?"Pause":"Play")),n&&requestAnimationFrame(Rd)}function Rd(n){if(!Me.on||Xt.k!="circuit"||!Gt)return;let t=n-Me.t;(!Me.t||t>30)&&(Me.t&&(Me.i=(Me.i+Math.min(t,100)/1e3*Gt.steps/Me.slow)%Gt.steps),Me.t=n,!jt.busy()&&!document.hidden&&ks()),requestAnimationFrame(Rd)}function ks(){if(!Gt||Xt.k!="circuit")return;for(let s=1;s<ji.length;s++)ji[s]=ih[s]??null;for(let s of Cd)ji[s]=Ad(Gt.at(te.nets[s].name,Me.i));pe.view!="sch"&&jt.volts(s=>ji[s]),pe.view!="board"&&xe.tick();let n=Jt("#when"),t=Jt("#clock"),e=Jt("#playhead"),i=Jt(".scope");if((n&&document.activeElement!=n||!Me.on&&n)&&(n.value=Me.i/Gt.steps),t&&(t.textContent=(Me.i/Gt.steps*Gt.us).toFixed(2)+" \xB5s"),e){let s=+i.dataset.l,r=+i.dataset.w;e.setAttribute("transform",`translate(${(s+Me.i/Gt.steps*(r-s-2)).toFixed(1)})`),i.say()}}var ji=[],ih=[],Cd=[];function ah(){if(!(!Xt.k||!Gt))if(Xt.k=="circuit")ih=te.nets.map((n,t)=>t&&Gt.has(n.name)?Ad(Gt.mean(n.name)):t&&n.name==ke.ground?0:null),ji=ih.slice(),Cd=te.nets.flatMap((n,t)=>t&&Gt.busy(n.name)?[t]:[]),jt.sim("circuit"),xe.tint({net:n=>ji[n]==null?"#4a4a4a":v_[Math.round(ji[n]*63)]}),ks();else if(Xt.k=="heat"){let n=Gt;jt.sim("heat",n),xe.tint({part:t=>{let e=!te.parts.get(t)?.dnp&&n.part(t);return e?rh("heat",e):null}})}else jt.sim(Xt.q,Gt.shown?{cut:Xt.cut}:{...Gt,cut:Xt.cut}),Gt.shown=!0,xe.tint(null)}var v_=Array.from({length:64},(n,t)=>rh("circuit",t/63));async function oh(){let n=++eh,t=Xt.k;if(!t)return;let e=await(t=="field"?$l(Xt.q,Xt.t,Xt.n):Jl[t](Xt.t,Xt.n)).catch(i=>(console.warn(i),null));if(n==eh){if(!e){Jt("#body .spin")?.replaceWith("Couldn\u2019t load. Try again.");return}Gt=e,ah(),wr=!0,_i(),wr=!1}}var y_=()=>{for(let n of ao("#sims button"))n.setAttribute("aria-pressed",n.dataset.sim==Xt.k)},co=()=>history.replaceState(history.state,"",$i());function Mr(n){Object.assign(Xt,n),wr=!0,!("cut"in n)||Object.keys(n).length>1?("q"in n&&(Gt=null),_i(),oh()):(ah(),_i()),wr=!1,co()}function bi(n,t){if((!ke||n&&!vr[n])&&(n=null),n==Xt.k){if(t)return;n=null}if(Xt.k=n,Gt=null,y_(),document.body.classList.toggle("simming",!!n),!n){eh++,Ki(!1),jt.sim(null),xe.tint(null),_i(),t||co();return}t||(n!="circuit"&&pe.view=="sch"?An("board"):n=="circuit"&&pe.view=="board"&&An(zs.matches&&innerWidth>1100?"split":"board"),n=="field"&&(jt.st.layer&&Hs(null),jt.st.mode!="3d"&&Er("3d"))),n!="circuit"&&Ki(!1),_i(),oh().then(()=>{Xt.k=="circuit"&&!f_&&!Me.on&&Ki(!0),n=="field"&&!pe.sel&&!t&&jt.home()}),co()}Jt("#sims")?.addEventListener("click",n=>{let t=n.target.closest("button");t&&bi(t.dataset.sim)});function M_(n,t,e){if(!Xt.k||!Gt)return"";if(Xt.k=="circuit")return n?.net&&Gt.has(te.nets[n.net].name)?Fs(Gt.at(te.nets[n.net].name,Me.i)):n?.part&&Gt.watts(n.part)!=null?io(Gt.watts(n.part)):"";if(Xt.k=="heat"&&n?.part)return Gt.at(n.part)==null?"":Math.round(Gt.at(n.part))+" \xB0C";if(e.id!="board")return"";if(Xt.k=="heat"){let a=jt.probe(...t),o=a&&Gt.spot(a[0],a[1],a[2]);return o==null?"":Math.round(o)+" \xB0C"}let i=Xt.cut??5,s=jt.probe(...t,1.55+i),r=s&&jt.fieldAt(s[0],s[1],1.55+i);return r==null?"":(r<.004?"< "+no(Gt.lo):no(Gt.value(r)))+` ${Gt.unit}, ${i} mm up`}function An(n,t){Sd||(n="sch"),pe.view=n,document.body.dataset.view=n;for(let e of ao("#views button"))e.setAttribute("aria-pressed",e.dataset.view==n);Kn.hidden=!0,jt.pause(n=="sch"),xe.pause(n=="board"),Xt.k=="circuit"&&Gt&&ks(),n!="board"&&Pd(xe.sheet()),t||(Ed(),history.replaceState(history.state,"",$i()))}Jt("#views").onclick=n=>{let t=n.target.closest("button");t&&An(t.dataset.view)};Jt("#rail").innerHTML='<button data-l="">All layers</button>'+Object.entries($a).filter(([n])=>Yi.layers[n]).map(([n,t])=>`<button data-l="${n}">${t}</button>`).join("");var ch=()=>{for(let n of ao("#rail button"))n.setAttribute("aria-pressed",n.dataset.l==(jt.st.layer??""));for(let n of ao("#modes [data-m]"))n.setAttribute("aria-pressed",n.dataset.m==jt.st.mode);Jt("#spread").hidden=jt.st.mode!="explode",Jt("#rail [aria-pressed=true]").scrollIntoView({block:"nearest",inline:"center"})},ro=!1,Hs=n=>{n&&jt.st.mode=="3d"&&(ro=!0),jt.show(n||null),!n&&ro&&(ro=!1,jt.mode("3d")),ch(),history.replaceState(history.state,"",$i())},Er=n=>{ro=!1,n=="3d"&&jt.st.layer&&jt.show(null),jt.mode(n),ch(),history.replaceState(history.state,"",$i())};Jt("#rail").onclick=n=>{let t=n.target.closest("button");t&&Hs(t.dataset.l)};Jt("#modes").onclick=n=>{let t=n.target.closest("button");t&&(t.dataset.m?Er(t.dataset.m):t.dataset.do=="flip"?jt.flip():jt.home())};Jt("#spread").oninput=n=>jt.spread(+n.target.value);var S_=Object.fromEntries(Object.keys(jt.plates).map(n=>{let t=document.createElement("button");return t.className="tag",t.textContent=$a[n],t.onclick=()=>Hs(jt.st.layer==n?null:n),Jt("#tags").append(t),[n,t]}));function w_(){let n=jt.labels();Jt("#tags").hidden=!n.length;let t=-99;for(let e of n.sort((i,s)=>i.y-s.y)){let i=S_[e.l],s=e.y-t>15;i.hidden=!s,s&&(t=e.y,i.classList.toggle("dim",!e.on),i.style.transform=`translate(${Math.round(e.x+8)}px,${Math.round(e.y-9)}px)`)}}function Pd(n){let t=[];for(let e=n;e>=0;e=nn.sheets[e].up)t.unshift(e);Jt("#crumbs").innerHTML=t.map(e=>`<button data-s="${e}" ${e==n?'aria-current="page"':""}>${Bs(nn.sheets[e].name)}</button>`).join("<i>/</i>"),Jt("#crumbs").scrollLeft=1e4,Jt("#sheets").value=n,pe.view!="board"&&history.replaceState(history.state,"",$i())}Jt("#crumbs").onclick=n=>{let t=n.target.closest("button");t&&xe.openSheet(+t.dataset.s)};var Id=n=>nn.sheets[n].up<0?0:1+Id(nn.sheets[n].up);Jt("#sheets").innerHTML=nn.sheets.map((n,t)=>`<option value="${t}">${"\u2003".repeat(Id(t))}${Bs(n.name)}</option>`).join("");Jt("#sheets").onchange=n=>xe.openSheet(+n.target.value);Jt("#zoom").onclick=n=>{let t=n.target.closest("button")?.dataset.z;t=="0"?xe.fit():t&&xe.zoomBy(+t)};var bn=Jt("#find input"),xi=Jt("#hits"),Sr=0,Os=[],E_=[...te.parts.values()].map(n=>({z:{part:n.ref},a:n.ref,b:[n.kind,n.label].filter(Boolean).join("  "),k:[n.ref,n.label,n.value,n.kind,n.row?.mpn].join(" ").toLowerCase()})).concat(te.nets.flatMap((n,t)=>t&&n.kind!="none"&&!n.name.startsWith("Net-(")?[{z:{net:t},a:n.short,b:n.pins.length+" pins",k:n.name.toLowerCase(),t:"net"}]:[]),xn.guide.map((n,t)=>({z:{guide:t},a:n.title,b:"How it works",k:n.title.toLowerCase(),t:"guide"})),nn.sheets.map((n,t)=>({sheet:t,a:n.name,b:"Sheet",k:n.name.toLowerCase(),t:"sheet"})));function Ld(){let n=bn.value.trim().toLowerCase();if(Sr=0,!n){xi.hidden=!0;return}let t=n.split(/\s+/);Os=E_.map(e=>{if(!t.every(s=>e.k.includes(s)))return null;let i=e.a.toLowerCase();return[e,i==n||i.replace(/^\+/,"")==n?0:i.startsWith(n)?1+i.length/99:e.k.includes(" "+n)?3:4+(e.t=="net"?.5:0)]}).filter(Boolean).sort((e,i)=>e[1]-i[1]||e[0].a.localeCompare(i[0].a,"en",{numeric:!0})).slice(0,12).map(e=>e[0]),xi.innerHTML=Os.length?Os.map((e,i)=>`<button data-i="${i}" ${i?"":'class="on"'}><b>${Bs(e.a)}</b><span>${Bs(e.b)}</span></button>`).join(""):"<p>Nothing found</p>",xi.hidden=!1}var Dd=n=>{let t=Os[n];t&&(bn.value="",xi.hidden=!0,bn.blur(),document.body.classList.remove("finding"),t.sheet!=null?(pe.view=="board"&&An(zs.matches?"split":"sch"),xe.openSheet(t.sheet)):He(t.z,"panel"))};bn.oninput=Ld;bn.onfocus=Ld;bn.onkeydown=n=>{n.key=="Enter"?Dd(Sr):n.key=="ArrowDown"||n.key=="ArrowUp"?(n.preventDefault(),Sr=(Sr+(n.key=="ArrowDown"?1:-1)+Os.length)%Math.max(1,Os.length),[...xi.children].forEach((t,e)=>t.classList.toggle("on",e==Sr))):n.key=="Escape"&&(bn.value="",xi.hidden=!0,bn.blur(),document.body.classList.remove("finding")),n.stopPropagation()};xi.onpointerdown=n=>{let t=n.target.closest("button");t&&(n.preventDefault(),Dd(+t.dataset.i))};bn.onblur=()=>{xi.hidden=!0,bn.value||document.body.classList.remove("finding")};Jt("#seek").onclick=()=>{document.body.classList.add("finding"),bn.focus()};addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey||/^(INPUT|SELECT|TEXTAREA)$/.test(n.target.tagName))return;let t=n.key;if(t=="/")n.preventDefault(),document.body.classList.add("finding"),bn.focus();else if(t=="1")An("board");else if(t=="2")An("split");else if(t=="3")An("sch");else if(t=="e")Er(jt.st.mode=="explode"?"3d":"explode");else if(t=="f")Er(jt.st.mode=="flat"?"3d":"flat");else if(t=="c")bi("circuit");else if(t=="h")bi("heat");else if(t=="m")bi("field");else if(t=="Escape")pe.sel?He(null):Xt.k?bi(null):(jt.st.layer&&Hs(null),jt.home());else if(pe.sel?.guide!=null&&(t=="ArrowRight"||t=="ArrowLeft")){let e=pe.sel.guide+(t=="ArrowRight"?1:-1);xn.guide[e]&&He({guide:e},"panel")}});Jt("#grip").onclick=()=>{document.body.classList.toggle("low")};var lo=0;function $i(){let n=[],t=pe.sel;return pe.view!="board"&&n.push("view="+pe.view),jt.st.layer?n.push("layer="+jt.st.layer):jt.st.mode!="3d"&&n.push("mode="+jt.st.mode),pe.view!="board"&&xe.sheet()&&n.push("sheet="+xe.sheet()),Xt.k&&(n.push("sim="+(Xt.k=="field"?Xt.q:Xt.k),"n="+Xt.n,"type="+Xt.t),Xt.k=="field"&&Xt.cut!=null&&n.push("cut="+Xt.cut)),t?.part&&n.push("part="+t.part),t?.net&&n.push("net="+encodeURIComponent(te.nets[t.net].name)),t?.guide!=null&&n.push("tour="+(t.guide+1)),t?.bom!=null&&n.push("bom="+t.bom),n.length?"#"+n.join("&"):location.pathname+location.search}function uo(n){let t=location.hash.slice(1),e=decodeURIComponent(t).split("/"),i=new URLSearchParams(Yi.layers[e[0]]?"layer="+e[0]:e[0]=="Schematic"?"view=sch&sheet="+(e[1]??0):t.replace(/\+/g,"%2B")),s=te.nets.findIndex(h=>h.name&&h.name==i.get("net")),r=+i.get("tour")-1,a=i.get("bom"),o=te.parts.has(i.get("part"))?{part:i.get("part")}:s>0?{net:s}:xn.guide[r]?{guide:r}:Zn[a]&&a!=null?{bom:+a}:null,c=i.get("layer"),l=i.get("mode");{let h=i.get("sim"),d=h=="magnetic"||h=="electric";if(ke&&h){let u=parseInt(i.get("n"));if(u>=0&&u<=ke.count.max&&(Xt.n=u),ke.type.options[i.get("type")]&&(Xt.t=i.get("type")),d){Xt.q=h;let p=parseFloat(i.get("cut"));Xt.cut=p>=1&&p<=14?p:null}}th=ke&&h?d?"field":h:null}n&&(An(["split","sch"].includes(i.get("view"))?i.get("view"):"board",!0),Yi.layers[c]?jt.show(c):(l=="explode"||l=="flat")&&jt.mode(l),ch()),pe.sel=null,jt.glow(null),xe.glow(null),o?He(o,"panel",{push:!1}):(_i(),n||jt.home()),n&&!o&&xe.openSheet(nn.sheets[i.get("sheet")]?+i.get("sheet"):0,0),th!=Xt.k?bi(th,!0):Xt.k&&(oh(),_i())}var th=null,T_=history.pushState.bind(history);history.pushState=(n,t,e)=>{lo++,T_({n:lo},t,e)};addEventListener("popstate",()=>{lo=history.state?.n??0,uo(!1)});addEventListener("hashchange",()=>{history.state||uo(!0)});zs.addEventListener("change",()=>{jt.size()});uo(!0);await jt.ready();jt.start();Jt("#load").remove();document.body.classList.add("ready");setTimeout(()=>jt.addMarks(),60);Object.assign(window,{V:{D:Yi,X:nn,M:te,SIM:ke,s:pe,sim:Xt,clock:Me,simTo:bi,set:Mr,play:Ki,get R(){return Gt},board:jt,sch:xe,select:He,view:An,layerTo:Hs,modeTo:Er,route:uo},ready:!0});
