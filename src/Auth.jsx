import React,{useState} from 'react';
import {login,register} from './auth';
import './auth.css';
export default function Auth({onSuccess}){
 const [signup,setSignup]=useState(false),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setError('');const data=new FormData(e.currentTarget);if(signup&&data.get('password')!==data.get('confirm')){setError('As senhas não coincidem.');return}setBusy(true);try{const user=await (signup?register(data.get('name'),data.get('email'),data.get('password')):login(data.get('email'),data.get('password')));onSuccess(user)}catch(err){setError(err.message||'Não foi possível acessar a conta.')}finally{setBusy(false)}}
 return <div className="auth-panel"><h3>{signup?'Criar conta':'Entrar na sua conta'}</h3><p>Crie uma conta ou entre para avaliar os lugares.</p><form key={String(signup)} onSubmit={submit} className="auth-form">
 {signup&&<label>Nome<input name="name" autoComplete="name" required maxLength={80}/></label>}
 <label>E-mail<input name="email" type="email" autoComplete="email" required/></label>
 <label>Senha<input name="password" type="password" autoComplete={signup?'new-password':'current-password'} minLength={signup?8:undefined} required/></label>
 {signup&&<label>Confirmar senha<input name="confirm" type="password" autoComplete="new-password" required/></label>}
 {error&&<p role="alert">{error}</p>}<button className="primary" disabled={busy} type="submit">{busy?'Aguarde…':signup?'Criar conta':'Entrar'}</button></form>
 <button className="secondary" disabled={busy} onClick={()=>{setSignup(v=>!v);setError('')}}>{signup?'Já tenho conta':'Ainda não tenho conta'}</button><p className="fine">Seu e-mail não será exibido nas avaliações públicas.</p></div>
}
