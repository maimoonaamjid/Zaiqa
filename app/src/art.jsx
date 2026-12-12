const S=({children,v='0 0 64 64',...p})=><svg viewBox={v} aria-hidden="true" {...p}>{children}</svg>
export const Logo=()=><span className="brand"><S width="44" height="44"><defs><linearGradient id="lg" x2="1" y2="1"><stop stopColor="#ff2d75"/><stop offset="1" stopColor="#ff7a2f"/></linearGradient></defs><rect width="64" height="64" rx="20" fill="url(#lg)"/><path d="M12 34h40a20 20 0 0 1-40 0Z" fill="#fff"/><path d="M24 10h16L24 28h16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></S>zaiqa</span>
export const Tomato=p=><S {...p}><circle cx="32" cy="35" r="24" fill="#ff4d4d"/><circle cx="32" cy="35" r="15" fill="#ff8a7a"/><path d="M32 14l-12-6 8 10-12 2 16 4 16-4-12-2 8-10Z" fill="#3fa34d"/></S>
export const Leaf=p=><S {...p}><path d="M8 56C6 24 28 8 58 8c0 32-20 50-50 48Z" fill="#56b85a"/><path d="M10 54L48 18" stroke="#d9f5c8" strokeWidth="3"/></S>
export const Chilli=p=><S {...p}><path d="M50 14c6 24-14 46-42 42 20-6 24-22 30-40Z" fill="#e5183f"/><path d="M38 17q6-8 13-3 0-8 6-11" stroke="#3fa34d" strokeWidth="5" fill="none"/></S>
export const Pizza=p=><S {...p}><path d="M6 14Q32 0 58 14L32 60Z" fill="#ffcc4d"/><path d="M6 14Q32 0 58 14" stroke="#d98324" strokeWidth="8" fill="none"/><g fill="#e5383b"><circle cx="24" cy="24" r="6"/><circle cx="41" cy="23" r="5"/><circle cx="32" cy="40" r="5"/></g></S>
export const Burger=()=><S v="0 0 300 300" className="burger">
 <path className="l1" d="M45 115C45 35 255 35 255 115Z" fill="#f5a742"/><g className="l1" fill="#fff3d6"><ellipse cx="110" cy="75" rx="7" ry="4"/><ellipse cx="155" cy="62" rx="7" ry="4"/><ellipse cx="195" cy="82" rx="7" ry="4"/></g>
 <path className="l2" d="M38 128q22-22 44 0t45 0 45 0 45 0 45 0v14H38Z" fill="#6ccf52"/>
 <rect className="l3" x="48" y="146" width="204" height="18" rx="9" fill="#ff4d4d"/>
 <path className="l4" d="M45 167h210l-35 14-20 24-24-24H45Z" fill="#ffd23f"/>
 <rect className="l5" x="42" y="185" width="216" height="36" rx="18" fill="#7a3b20"/>
 <path className="l6" d="M48 228h204c0 52-204 52-204 0Z" fill="#f5a742"/></S>
export const Floaters=()=><><Tomato className="fl a"/><Leaf className="fl b"/><Chilli className="fl c"/><Pizza className="fl d"/></>
export const Fries=p=><S {...p}><g stroke="#ffd23f" strokeWidth="6" strokeLinecap="round"><path d="M20 34L14 10M28 32V6M37 32l3-26M45 34l8-22"/></g><path d="M12 28h40l-6 34H18Z" fill="#e5183f"/><circle cx="32" cy="45" r="7" fill="#ffd23f"/></S>
export const Donut=p=><S {...p}><circle cx="32" cy="32" r="21" fill="none" stroke="#e8a45c" strokeWidth="18"/><circle cx="32" cy="32" r="21" fill="none" stroke="#ff5c9d" strokeWidth="12"/><path d="M18 17l4 3M42 14l-2 5M51 33h-5M22 49l3-4M42 48l-3-4" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></S>
export const Drink=p=><S {...p}><path d="M34 16l8-14h10" stroke="#fff" strokeWidth="4" fill="none"/><path d="M14 18h36l-5 44H19Z" fill="#ffb02e"/><path d="M12 14h40v7H12Z" fill="#fff"/><circle cx="32" cy="40" r="9" fill="#ff7a2f"/></S>
