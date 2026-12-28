"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import DocumentLanguage from "../../components/DocumentLanguage";
import { dashboardHref, loginHref, loginLanguage } from "../../lib/accountNavigation";
import { htmlLanguage, interfaceText } from "../../lib/interface";

const texts = {
  RU: { title:"Вход в личный кабинет", intro:"Войдите как студент или преподаватель, чтобы открыть свой кабинет.", login:"Логин", password:"Пароль", submit:"Войти", working:"Вход…", invalid:"Неверный логин или пароль.", connection:"Не удалось связаться с сервером. Попробуйте ещё раз.", guest:"Продолжить без входа", hint:"Для чтения учебника вход не нужен." },
  EN: { title:"Sign in to your dashboard", intro:"Sign in as a student or teacher to open your dashboard.", login:"Username", password:"Password", submit:"Sign in", working:"Signing in…", invalid:"Incorrect username or password.", connection:"Couldn't reach the server. Please try again.", guest:"Continue without signing in", hint:"You do not need an account to read the textbook." },
  KZ: { title:"Жеке кабинетке кіру", intro:"Жеке кабинетті ашу үшін студент немесе оқытушы ретінде кіріңіз.", login:"Пайдаланушы аты", password:"Құпиясөз", submit:"Кіру", working:"Кіру орындалуда…", invalid:"Пайдаланушы аты немесе құпиясөз қате.", connection:"Серверге қосылу мүмкін болмады. Қайталап көріңіз.", guest:"Кірмей жалғастыру", hint:"Оқулықты оқу үшін жүйеге кіру қажет емес." },
} as const;

export default function LoginPage() {
  const router=useRouter(),query=useSearchParams();
  const language=loginLanguage(query.get("lang"),query.get("next"));
  const target=dashboardHref(language),text=texts[language];
  const [username,setUsername]=useState(""),[password,setPassword]=useState("");
  const [error,setError]=useState<""|"invalid"|"connection">(""),[busy,setBusy]=useState(false);

  useEffect(()=>{
    let active=true;
    fetch("/api/auth/me").then(r=>{if(active&&r.ok)router.replace(target)}).catch(()=>{});
    return ()=>{active=false};
  },[router,target]);

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();setBusy(true);setError("");
    try {
      const response=await fetch("/api/auth/login",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({username,password})});
      if(!response.ok){setError(response.status>=500?"connection":"invalid");return}
      router.replace(target);router.refresh();
    } catch {setError("connection")} finally {setBusy(false)}
  }

  return <main lang={htmlLanguage[language]} style={{minHeight:"100vh",display:"grid",placeItems:"center",background:"#eef5fa",padding:24}}>
    <DocumentLanguage language={language}/>
    <div style={{width:"min(100%,440px)",boxSizing:"border-box",background:"#fff",padding:24,borderRadius:18,border:"1px solid #dce8ef"}}>
      <nav aria-label={interfaceText[language].language} style={{display:"flex",gap:12,justifyContent:"flex-end"}}>
        {(["RU","EN","KZ"] as const).map(code=><Link key={code} href={loginHref(code)} aria-current={language===code?"page":undefined}>{code}</Link>)}
      </nav>
      <form onSubmit={submit}>
        <h1>{text.title}</h1>
        <p>{text.intro}</p>
        <label>{text.login}<input autoComplete="username" required value={username} onChange={event=>setUsername(event.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:10,margin:"6px 0 16px"}}/></label>
        <label>{text.password}<input type="password" autoComplete="current-password" required value={password} onChange={event=>setPassword(event.target.value)} style={{display:"block",width:"100%",boxSizing:"border-box",padding:10,margin:"6px 0 16px"}}/></label>
        {error&&<p role="alert" style={{color:"#a20d25"}}>{text[error]}</p>}
        <button disabled={busy} type="submit" style={{padding:"11px 18px",fontWeight:700}}>{busy?text.working:text.submit}</button>
      </form>
      <p style={{marginTop:22,fontSize:14}}>{text.hint} <Link href={`/?lang=${language}#course`}>{text.guest}</Link></p>
    </div>
  </main>;
}
