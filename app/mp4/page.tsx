"use client";
import {useCallback,useEffect,useRef,useState} from "react";
import Link from "next/link";
import "./mp4.css";
const W=1080,H=1920,FPS=30,SECONDS=12;
const ads=[
{id:"notice",label:"OFFICIAL NOTICE",top:"NOCRAMPS® / FIELD OFFICE 001",a:"BALLS",b:"ITCH.",c:"WE OBJECT.",foot:"THE COMPLAINT HAS BEEN FILED.",end:"LESS ITCH. MORE PEACE."},
{id:"finding",label:"THE FINDING",top:"DEPARTMENT OF ITCH AFFAIRS",a:"THIS IS",b:"SOME",c:"BULLSHIT.",foot:"THE OFFICE DEMANDS A CEASEFIRE.",end:"THE ITCH WAS WARNED."},
{id:"mission",label:"THE MISSION",top:"NOCRAMPS® / CAMPAIGN TRANSMISSION",a:"LESS",b:"ITCH.",c:"MORE PEACE.",foot:"ONE MISSION. NO SIDE QUESTS.",end:"BACK THE ANTI-ITCH PROJECT."}
];
function paint(canvas:HTMLCanvasElement,ad:typeof ads[number],t:number){
const c=canvas.getContext("2d");if(!c)return;const w=canvas.width,h=canvas.height,p=t/SECONDS,part=Math.min(2,Math.floor(p*3)),local=(p*3)%1,alpha=Math.min(1,local*5,(1-local)*5);
c.fillStyle="#070707";c.fillRect(0,0,w,h);
const g=c.createRadialGradient(w*(.25+.5*Math.sin(t*.22)),h*.32,10,w*.5,h*.4,w*.8);g.addColorStop(0,"rgba(190,190,190,.16)");g.addColorStop(1,"transparent");c.fillStyle=g;c.fillRect(0,0,w,h);
c.strokeStyle="rgba(240,238,233,.25)";c.lineWidth=2;c.strokeRect(54,54,w-108,h-108);
c.fillStyle="#aaa";c.font="500 23px monospace";c.fillText(ad.top,82,120);c.textAlign="right";c.fillText("NC—001 / 2026",w-82,120);c.textAlign="left";
c.save();c.globalAlpha=alpha;c.translate(0,(1-alpha)*55);c.fillStyle="#f0eee9";c.textBaseline="middle";
if(part===0){c.font="900 172px Arial";c.fillText(ad.a,82,h*.4);c.fillText(ad.b,82,h*.4+190)}
else{c.font=part===1?"900 128px Arial":"italic 600 88px Georgia";const txt=part===1?ad.c:ad.end;const lines=txt.length>16?txt.split(" "):[txt];lines.forEach((line,i)=>c.fillText(line,82,h*.47+i*150))}
c.restore();c.fillStyle="#aaa";c.font="500 24px monospace";c.fillText(part===2?"NOCRAMPS® / INDEPENDENT CREATIVE PROJECT":ad.foot,82,h-190);c.fillStyle="#eee";c.fillRect(82,h-155,w-164,2);c.font="700 30px Arial";c.fillText("NOCRAMPS",82,h-100);c.textAlign="right";c.font="500 21px monospace";c.fillStyle="#aaa";c.fillText("LESS ITCH. MORE PEACE.",w-82,h-100);c.textAlign="left";
}
type EncoderCtor=new(init:{output:(chunk:unknown,meta?:unknown)=>void;error:(e:Error)=>void})=>{configure:(v:Record<string,unknown>)=>void;encode:(frame:unknown,opts?:{keyFrame?:boolean})=>void;flush:()=>Promise<void>;close:()=>void};
type FrameCtor=new(source:HTMLCanvasElement,init:{timestamp:number;duration:number})=>{close:()=>void};
export default function MP4Studio(){
const ref=useRef<HTMLCanvasElement>(null);const [id,setId]=useState("notice");const [status,setStatus]=useState("READY TO RENDER");const [busy,setBusy]=useState(false);const [progress,setProgress]=useState(0);const ad=ads.find(x=>x.id===id)??ads[0];
useEffect(()=>{const cv=ref.current;if(!cv)return;let raf=0,start=performance.now();const tick=(now:number)=>{paint(cv,ad,((now-start)/1000)%SECONDS);raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[ad]);
const exportMp4=useCallback(async()=>{
const cv=ref.current;if(!cv||busy)return;const E=(window as unknown as {VideoEncoder?:EncoderCtor}).VideoEncoder;const F=(window as unknown as {VideoFrame?:FrameCtor}).VideoFrame;
if(!E||!F){setStatus("H.264 EXPORT IS NOT AVAILABLE IN THIS BROWSER. TRY CURRENT CHROME OR EDGE.");return}
setBusy(true);setProgress(0);setStatus("PREPARING H.264 ENCODER…");let enc:InstanceType<EncoderCtor>|undefined;
try{
const {Muxer,ArrayBufferTarget}=await import("mp4-muxer");const target=new ArrayBufferTarget();const mux=new Muxer({target,video:{codec:"avc",width:W,height:H},fastStart:"in-memory"});
enc=new E({output:(chunk,meta)=>mux.addVideoChunk(chunk as never,meta as never),error:e=>{throw e}});
enc.configure({codec:"avc1.42001f",width:W,height:H,bitrate:5000000,framerate:FPS});setStatus("RENDERING MP4 — KEEP THIS TAB OPEN");
const total=SECONDS*FPS;
for(let i=0;i<total;i++){paint(cv,ad,i/FPS);const frame=new F(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});enc.encode(frame,{keyFrame:i%(FPS*2)===0});frame.close();if(i%12===0){setProgress(Math.round(i/total*100));await new Promise(r=>setTimeout(r,0))}}
await enc.flush();enc.close();mux.finalize();const blob=new Blob([target.buffer],{type:"video/mp4"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="nocramp-"+ad.id+"-promo.mp4";a.click();URL.revokeObjectURL(url);setProgress(100);setStatus("MP4 EXPORTED — CHECK DOWNLOADS");
}catch(e){enc?.close();setStatus(e instanceof Error?"EXPORT FAILED: "+e.message:"EXPORT FAILED. TRY A SUPPORTED BROWSER.")}finally{setBusy(false)}
},[busy,ad]);
return <main className="studio"><header><Link href="/" className="brand">NC<span>®</span></Link><span>NOCRAMPS / PROMOTION DIVISION</span><Link href="/">RETURN TO THE OFFICE ↗</Link></header><section className="intro"><small>INTERNAL CREATIVE TOOL / 001</small><h1>THE PROMO<br/><em>STUDIO.</em></h1><p>Build short campaign transmissions from animated HTML-style compositions. Preview the spot, choose a message, then render an MP4 locally in your browser.</p></section><section className="workspace"><aside><small>SELECT A CAMPAIGN</small>{ads.map((x,i)=><button key={x.id} className={id===x.id?"choice active":"choice"} onClick={()=>setId(x.id)} disabled={busy}><span>0{i+1}</span><b>{x.label}</b><i>{id===x.id?"SELECTED":"OPEN"}</i></button>)}<div className="specs"><span>FORMAT</span><b>1080 × 1920 / 9:16</b><span>DURATION</span><b>12 SECONDS</b><span>FRAME RATE</span><b>30 FPS</b><span>OUTPUT</span><b>H.264 / MP4</b></div><button className="render" onClick={exportMp4} disabled={busy}>{busy?"RENDERING…":"RENDER & DOWNLOAD MP4 ↗"}</button><div className="bar"><i style={{width:progress+"%"}}/></div><p className="status" aria-live="polite">{status}</p><p className="note">Encoding happens on this device. Keep this page open until the download completes. No video is uploaded.</p></aside><div className="preview"><div className="meta"><span>LIVE PREVIEW / {ad.label}</span><span>12 SEC / LOOP</span></div><div className="frame"><canvas ref={ref} width={W} height={H}/></div><div className="meta"><span>NOCRAMPS® ORIGINAL CAMPAIGN</span><span>SILENT / VERTICAL</span></div></div></section><footer><span>NOCRAMPS® — THE ANTI-ITCH OFFICE</span><span>INDEPENDENT CREATIVE PROJECT / NOT A CHARITY</span></footer></main>
}
