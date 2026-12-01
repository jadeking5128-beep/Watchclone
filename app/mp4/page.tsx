"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import Link from "next/link";
import "./mp4.css";

const W=1080,H=1920,FPS=30,SECONDS=15;
type Scene={kicker:string;lines:string[];sub:string};
type Campaign={id:string;label:string;description:string;scenes:Scene[]};
const campaigns:Campaign[]=[
{id:"last-word",label:"THE LAST WORD",description:"A direct, high-impact declaration.",scenes:[
{kicker:"NOCRAMPS® / PUBLIC NOTICE",lines:["BALLS","ITCH."],sub:"A complaint that should never have needed filing."},
{kicker:"THE POSITION",lines:["WE'RE DONE","ACCEPTING","THE ITCH."],sub:"Comfort is not a ridiculous demand."},
{kicker:"THE FINAL WORD",lines:["THE ITCH","DOESN'T","GET THE LAST WORD."],sub:"NOCRAMPS® — LESS ITCH. MORE PEACE."}]},
{id:"ceasefire",label:"THE CEASEFIRE",description:"A dramatic demand to end the nuisance.",scenes:[
{kicker:"FIELD REPORT / 001",lines:["ANOTHER","ITCH.","AGAIN."],sub:"The same old problem. The same old silence."},
{kicker:"OFFICIAL DEMAND",lines:["WE DEMAND","A CEASEFIRE."],sub:"Stop treating the unnecessary as normal."},
{kicker:"NOCRAMPS® CAMPAIGN",lines:["LESS ITCH.","MORE","PEACE."],sub:"One mission. No side quests."}]},
{id:"back-the-mission",label:"BACK THE MISSION",description:"A contribution-focused campaign spot.",scenes:[
{kicker:"THIS IS THE MISSION",lines:["ONE SMALL","CAUSE."],sub:"A very specific problem deserves a clear voice."},
{kicker:"THE WORK CONTINUES",lines:["ONE LOUD","MESSAGE."],sub:"Campaign films. Reports. Updates. The work continues."},
{kicker:"SUPPORT NOCRAMPS®",lines:["BACK THE","ANTI-ITCH","PROJECT."],sub:"Support independent campaign creative work and site upkeep."}]}
];

function fitFont(ctx:CanvasRenderingContext2D,text:string,max:number,start:number){
let size=start;do{ctx.font="900 "+size+"px Arial";if(ctx.measureText(text).width<=max)break;size-=4}while(size>42);return size;
}
function paint(canvas:HTMLCanvasElement,campaign:Campaign,time:number){
const ctx=canvas.getContext("2d");if(!ctx)return;
const t=((time%SECONDS)+SECONDS)%SECONDS,index=Math.min(2,Math.floor(t/5)),local=t-index*5,scene=campaign.scenes[index];
const fade=Math.max(0,Math.min(1,local/.75,(5-local)/.4)),drift=Math.sin(t*.7)*28;
ctx.fillStyle="#070707";ctx.fillRect(0,0,W,H);
const gx=W*(.5+.38*Math.sin(t*.32)),glow=ctx.createRadialGradient(gx,H*.38,10,gx,H*.38,900);
glow.addColorStop(0,"rgba(205,201,190,.19)");glow.addColorStop(.45,"rgba(130,130,130,.055)");glow.addColorStop(1,"rgba(0,0,0,0)");
ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
ctx.strokeStyle="rgba(235,232,222,.055)";ctx.lineWidth=1;
for(let y=180;y<H;y+=120){ctx.beginPath();ctx.moveTo(70,y);ctx.lineTo(W-70,y);ctx.stroke()}
const sx=((t*170)%(W+500))-250,sweep=ctx.createLinearGradient(sx-150,0,sx+150,0);
sweep.addColorStop(0,"rgba(255,255,255,0)");sweep.addColorStop(.5,"rgba(255,255,255,.055)");sweep.addColorStop(1,"rgba(255,255,255,0)");
ctx.fillStyle=sweep;ctx.fillRect(0,0,W,H);
ctx.strokeStyle="rgba(245,242,233,.35)";ctx.lineWidth=2;ctx.strokeRect(54,54,W-108,H-108);
ctx.fillStyle="#b7b4ad";ctx.font="500 23px monospace";ctx.fillText("NOCRAMPS® / INDEPENDENT CAMPAIGN",82,120);
ctx.textAlign="right";ctx.fillText("TRANSMISSION 0"+(index+1),W-82,120);ctx.textAlign="left";
ctx.globalAlpha=fade;ctx.fillStyle="#a7a39b";ctx.font="500 24px monospace";ctx.fillText(scene.kicker,84,400);
let y=650+(1-fade)*95+drift*.12;
scene.lines.forEach((line,i)=>{const size=fitFont(ctx,line,W-168,scene.lines.length>2?132:164);ctx.font="900 "+size+"px Arial";ctx.fillStyle="#f2f0e9";ctx.globalAlpha=fade;ctx.fillText(line,80,y+i*size*1.08)});
ctx.globalAlpha=fade;ctx.fillStyle="#aaa69e";ctx.font="500 27px monospace";
const subY=Math.min(1450,y+scene.lines.length*178+55);ctx.fillText(scene.sub.slice(0,43),84,subY);
if(scene.sub.length>43)ctx.fillText(scene.sub.slice(43,86),84,subY+42);
ctx.globalAlpha=1;ctx.fillStyle="#e9e6dd";ctx.fillRect(82,H-230,W-164,2);
ctx.font="900 35px Arial";ctx.fillText("NOCRAMPS",82,H-155);
ctx.fillStyle="#aaa69e";ctx.font="500 21px monospace";ctx.textAlign="right";ctx.fillText("LESS ITCH. MORE PEACE.",W-82,H-155);ctx.textAlign="left";
ctx.fillStyle="#3d3b37";ctx.fillRect(82,H-105,W-164,5);ctx.fillStyle="#e9e6dd";ctx.fillRect(82,H-105,(W-164)*(t/SECONDS),5);
ctx.fillStyle="#aaa69e";ctx.font="500 18px monospace";ctx.fillText("NC / 0"+(index+1)+" — 03",82,H-65);
ctx.textAlign="right";ctx.fillText("A VERY SPECIFIC CAUSE.",W-82,H-65);ctx.textAlign="left";ctx.globalAlpha=1;
}
type EncoderInstance={configure:(v:Record<string,unknown>)=>void;encode:(f:unknown,o?:{keyFrame?:boolean})=>void;flush:()=>Promise<void>;close:()=>void;encodeQueueSize:number};
type EncoderConstructor={new(init:{output:(chunk:unknown,meta?:unknown)=>void;error:(e:Error)=>void}):EncoderInstance;isConfigSupported?:(v:Record<string,unknown>)=>Promise<{supported?:boolean}>};
type FrameConstructor=new(source:HTMLCanvasElement,init:{timestamp:number;duration:number})=>{close:()=>void};

export default function MP4Studio(){
const canvasRef=useRef<HTMLCanvasElement>(null);
const [selected,setSelected]=useState("last-word"),[status,setStatus]=useState("PREVIEW RUNNING / READY TO RENDER"),[busy,setBusy]=useState(false),[progress,setProgress]=useState(0);
const campaign=campaigns.find(x=>x.id===selected)??campaigns[0];
useEffect(()=>{const canvas=canvasRef.current;if(!canvas)return;let raf=0;const start=performance.now();const draw=(now:number)=>{paint(canvas,campaign,(now-start)/1000);raf=requestAnimationFrame(draw)};raf=requestAnimationFrame(draw);return()=>cancelAnimationFrame(raf)},[campaign]);
const exportVideo=useCallback(async()=>{
const canvas=canvasRef.current;if(!canvas||busy)return;
const Encoder=(window as unknown as {VideoEncoder?:EncoderConstructor}).VideoEncoder;
const Frame=(window as unknown as {VideoFrame?:FrameConstructor}).VideoFrame;
if(!Encoder||!Frame){setStatus("THIS BROWSER CANNOT EXPORT H.264 MP4. TRY THE LATEST DESKTOP CHROME.");return}
setBusy(true);setProgress(0);setStatus("CHECKING H.264 SUPPORT…");let encoder:EncoderInstance|undefined;let encoderError:Error|null=null;
try{
const config={codec:"avc1.42001f",width:W,height:H,bitrate:5000000,framerate:FPS};
if(Encoder.isConfigSupported){const support=await Encoder.isConfigSupported(config);if(!support.supported)throw new Error("This device does not support this H.264 profile or video size.")}
const {Muxer,ArrayBufferTarget}=await import("mp4-muxer");const target=new ArrayBufferTarget();
const muxer=new Muxer({target,video:{codec:"avc",width:W,height:H},fastStart:"in-memory"});
encoder=new Encoder({output:(chunk,meta)=>muxer.addVideoChunk(chunk as never,meta as never),error:e=>{encoderError=e}});
encoder.configure(config);setStatus("RENDERING / KEEP THIS TAB OPEN");
const total=SECONDS*FPS;
for(let i=0;i<total;i++){
paint(canvas,campaign,i/FPS);const frame=new Frame(canvas,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});
encoder.encode(frame,{keyFrame:i%(FPS*2)===0});frame.close();
if(encoder.encodeQueueSize>8)await new Promise<void>(resolve=>{const wait=()=>encoder&&encoder.encodeQueueSize>4?setTimeout(wait,10):resolve();wait()});
if(i%9===0){setProgress(Math.round(i/total*100));await new Promise<void>(resolve=>setTimeout(resolve,0))}
if(encoderError)throw encoderError;
}
await encoder.flush();if(encoderError)throw encoderError;encoder.close();encoder=undefined;muxer.finalize();
const blob=new Blob([target.buffer],{type:"video/mp4"}),url=URL.createObjectURL(blob),a=document.createElement("a");
a.href=url;a.download="nocramp-"+campaign.id+"-campaign.mp4";document.body.appendChild(a);a.click();a.remove();window.setTimeout(()=>URL.revokeObjectURL(url),60000);
setProgress(100);setStatus("MP4 EXPORTED / CHECK YOUR DOWNLOADS");
}catch(error){encoder?.close();setStatus("EXPORT FAILED / "+(error instanceof Error?error.message:"UNSUPPORTED DEVICE"))}
finally{setBusy(false)}
},[busy,campaign]);
return <main className="studio">
<header className="studio-header"><Link href="/" className="studio-brand">NC<span>®</span></Link><span>NOCRAMPS / PROMOTION DIVISION</span><Link href="/">RETURN TO THE OFFICE ↗</Link></header>
<section className="studio-intro"><small>INTERNAL CREATIVE TOOL / 001</small><h1>THE PROMO<br/><em>STUDIO.</em></h1><p>Three campaign films. Three different arguments. Choose a transmission, watch it move, and render a vertical MP4 for the campaign.</p></section>
<section className="studio-workspace">
<aside className="studio-controls"><small className="studio-label">SELECT A CAMPAIGN</small>
{campaigns.map((item,index)=><button key={item.id} className={selected===item.id?"studio-choice is-active":"studio-choice"} onClick={()=>setSelected(item.id)} disabled={busy}>
<span className="choice-index">0{index+1}</span><span className="choice-copy"><b>{item.label}</b><small>{item.description}</small></span><span className="choice-arrow">{selected===item.id?"●":"↗"}</span></button>)}
<div className="studio-specs"><span>FORMAT</span><b>1080 × 1920 / 9:16</b><span>DURATION</span><b>15 SECONDS</b><span>FRAME RATE</span><b>30 FPS</b><span>OUTPUT</span><b>H.264 / MP4</b></div>
<button className="studio-render" onClick={exportVideo} disabled={busy}>{busy?"RENDERING CAMPAIGN…":"RENDER & DOWNLOAD MP4 ↗"}</button>
<div className="studio-progress"><i style={{width:progress+"%"}}/></div><p className="studio-status" aria-live="polite">{status}</p>
<p className="studio-note">The video is rendered on this device. Keep the tab open until export finishes. Nothing is uploaded.</p></aside>
<div className="studio-preview"><div className="studio-preview-meta"><span>LIVE ANIMATED PREVIEW</span><span>{campaign.label} / 15 SEC</span></div>
<div className="studio-screen"><canvas ref={canvasRef} width={W} height={H}/></div>
<div className="studio-preview-meta studio-preview-bottom"><span>NOCRAMPS® ORIGINAL CAMPAIGN</span><span>SILENT / VERTICAL / 30 FPS</span></div></div>
</section>
<footer className="studio-footer"><span>NOCRAMPS® — THE ANTI-ITCH OFFICE</span><span>INDEPENDENT CREATIVE PROJECT / NOT A CHARITY</span></footer>
</main>
}
