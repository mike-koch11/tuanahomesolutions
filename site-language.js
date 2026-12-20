(()=>{const lang=document.documentElement.lang||'en';const query=new URLSearchParams(location.search);if(/^\/(?:gallery)\/?$/.test(location.pathname)&&['tr','es'].includes(query.get('lang'))){const next=query.get('lang');query.delete('lang');location.replace('/'+next+'/gallery'+(query.size?'?'+query.toString():'')+location.hash);return;}document.querySelectorAll('a[data-site-language]').forEach(a=>{let u=new URL(a.href,location.origin);for(const [k,v] of query.entries())if(k!=='lang'&&!u.searchParams.has(k))u.searchParams.set(k,v);if(location.hash)u.hash=location.hash;a.href=u.pathname+u.search+u.hash;});})();
(() => {
  const styles = document.createElement('style');
  styles.textContent = `.tuana-langs{display:inline-flex;align-items:center;flex:none;gap:2px;padding:3px;border-radius:9px;background:#f8f8f3;border:1px solid #cdd8d2;font:600 12px/1.2 Arial,sans-serif}
.tuana-langs a,.tuana-langs button{display:inline-flex;align-items:center;justify-content:center;min-height:32px;min-width:34px;padding:0 8px;color:#184638!important;border:0;border-radius:6px;background:transparent;text-decoration:none;font:inherit;letter-spacing:0;white-space:nowrap}
.tuana-langs :is(a,button):hover{background:#e0eae3}
.tuana-langs :is([aria-current=page],[aria-pressed=true]){background:#184638!important;color:white!important}
.tuana-langs :focus-visible{outline:2px solid #bd883a;outline-offset:1px}
.tuana-langs i{display:none;font-style:normal}
.nav-inner .nav-links{gap:5px 13px;flex-wrap:wrap;justify-content:center}.nav-inner .nav-links a{font-size:12px;letter-spacing:.02em;white-space:nowrap}.nav-inner .nav-cta{padding-inline:10px;letter-spacing:.02em;white-space:nowrap}
@media(max-width:1350px){.nav-inner .nav-links{gap:13px}.nav-inner .nav-cta{padding-inline:11px}}
@media(max-width:1240px){.mobile-menu.visible{display:flex}.nav-inner .nav-links,.nav-inner .nav-cta{display:none}.nav-inner .nav-hamburger{display:flex}.nav-inner .tuana-langs{margin-left:auto}}
@media(max-width:1100px){.header .wrap{flex-wrap:wrap;gap:10px;padding-block:10px}.header .wrap .nav{order:3;flex-basis:100%;justify-content:center;flex-wrap:wrap}}
@media(max-width:560px){.tuana-langs a,.tuana-langs button{padding:0 5px}.tuana-langs span{display:none}.tuana-langs i{display:inline}.nav-inner .nav-logo img{display:none}.nav-inner .nav-logo-text span:last-child{letter-spacing:1px;font-size:8px}.nav-inner .nav-logo-text span:first-child{font-size:21px}}
@media(max-width:380px){.nav-inner .nav-hamburger{padding:4px}.nav-inner .nav-logo-text span:first-child{font-size:17px}.nav-inner .nav-logo-text span:last-child{letter-spacing:0}}`;
  document.head.append(styles);
  document.querySelectorAll('details.ths-languages').forEach(menu => {
    const links = menu.querySelectorAll('a[data-site-language]');
    if (links.length !== 3) return;
    const group = document.createElement('div');
    group.className = 'tuana-langs';
    group.setAttribute('role','group');
    group.setAttribute('aria-label',menu.querySelector('summary').getAttribute('aria-label') || 'Language');
    for (const link of links) {
      const label = link.textContent.trim();
      link.setAttribute('aria-label',label);
      link.title = label;
      const full = document.createElement('span'), short = document.createElement('i');
      full.textContent = label;
      short.textContent = link.lang.toUpperCase();
      link.replaceChildren(full,short);
      group.append(link);
    }
    menu.replaceWith(group);
  });
})();