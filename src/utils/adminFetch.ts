export function adminFetch(input:string, init:RequestInit={}) {
 const headers=new Headers(init.headers);
 headers.set('X-Admin-Portal',location.pathname.split('/').filter(Boolean)[0] || '');
 return fetch(input,{...init,headers,cache:'no-store',credentials:'same-origin'});
}
