async function api(path,body){const response=await fetch('/api'+path,{credentials:'same-origin',...(body===undefined?{}:{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Erro no servidor.');return data}
export const currentUser=()=>api('/me');
export const register=(name,email,password)=>api('/register',{name,email,password});
export const login=(email,password)=>api('/login',{email,password});
export const logout=()=>api('/logout',{});
export const saveReview=(id,ratings,comment,visitDate)=>api(`/places/${id}/reviews`,{ratings,comment,visitDate:visitDate||null});
export const listReviews=id=>api(`/places/${id}/reviews`);
