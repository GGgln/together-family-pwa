import type {Metadata,Viewport} from "next";import "./globals.css";import PWAInstall from "./pwa-install";
const base=process.env.NEXT_PUBLIC_BASE_PATH||"";
export const metadata:Metadata={title:"Together — 家庭待办",description:"可安装、支持离线使用的家庭共享待办应用。",manifest:`${base}/manifest.webmanifest`,appleWebApp:{capable:true,statusBarStyle:"default",title:"Together"},icons:{icon:[{url:`${base}/icons/icon-192.png`,sizes:"192x192",type:"image/png"},{url:`${base}/icons/icon-512.png`,sizes:"512x512",type:"image/png"}],apple:`${base}/icons/icon-192.png`}};
export const viewport:Viewport={themeColor:"#fbfaf7",width:"device-width",initialScale:1,viewportFit:"cover"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="zh-CN"><body>{children}<PWAInstall/></body></html>}
