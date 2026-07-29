"use client";
import {useEffect,useState} from "react";
interface InstallPromptEvent extends Event { prompt():Promise<void>; userChoice:Promise<{outcome:"accepted"|"dismissed"}> }
export default function PWAInstall(){
 const [prompt,setPrompt]=useState<InstallPromptEvent|null>(null),[installed,setInstalled]=useState(false),[offline,setOffline]=useState(false);
 useEffect(()=>{
  if("serviceWorker" in navigator) navigator.serviceWorker.register(`${process.env.NEXT_PUBLIC_BASE_PATH||""}/sw.js`);
  const standalone=window.matchMedia("(display-mode: standalone)").matches;
  setInstalled(standalone);setOffline(!navigator.onLine);
  const before=(e:Event)=>{e.preventDefault();setPrompt(e as InstallPromptEvent)};
  const online=()=>setOffline(false),off=()=>setOffline(true),done=()=>{setInstalled(true);setPrompt(null)};
  window.addEventListener("beforeinstallprompt",before);window.addEventListener("online",online);window.addEventListener("offline",off);window.addEventListener("appinstalled",done);
  return()=>{window.removeEventListener("beforeinstallprompt",before);window.removeEventListener("online",online);window.removeEventListener("offline",off);window.removeEventListener("appinstalled",done)};
 },[]);
 async function install(){if(!prompt)return;await prompt.prompt();const result=await prompt.userChoice;if(result.outcome==="accepted")setPrompt(null)}
 if(installed&&!offline)return null;
 return <div className={`pwaBar ${offline?"offline":""}`}>
  <span>{offline?"当前离线，仍可继续使用":"把 Together 安装到手机桌面"}</span>
  {!offline&&prompt&&<button onClick={install}>安装应用</button>}
  {!offline&&!prompt&&<small>在浏览器菜单中选择“添加到主屏幕”</small>}
 </div>
}

