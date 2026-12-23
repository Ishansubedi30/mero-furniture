const STRIP={products:'sofa',categories:'bed',inventory:'shelf',stock:'shelf',orders:'dining',order:'dining',delivery:'delivery',custom:'workshop',enquiries:'coffee',messages:'coffee',users:'chair',admins:'desk',finance:'desk',sales:'desk',payments:'desk',reports:'desk',content:'wardrobe',campaigns:'coffee'};
const ROLES={u:['Customer',Pages.customer],a:['Admin',Pages.admin],s:['Super Admin',{...Pages.admin,...Pages.superadmin}]};
const site=(cur,body)=>Navbar(cur)+`<main class="wrap">${body}</main>`+Footer();
function view(cur){const [route,param='']=cur.split('?');const [r,k]=route.split('-');
if(k&&ROLES[r]&&ROLES[r][1][k]){const [role,set]=ROLES[r];return `<div class="dash">${Sidebar(r,k,set)}<div>${Topbar(r,role)}<main class="wrap"><div class="strip"><img src="${IMG[STRIP[k]||'room']}" data-fb="${STRIP[k]||'room'}" alt=""><div>${Tabs(r,k,set)}</div></div>${set[k][1](r,param)}</main></div></div>`}
if(Pages.auth[cur])return site(cur,`<div class="auth">${ph('Living room showcase',1)}<div class="card">${Pages.auth[cur][1]()}</div></div>`);
if(cur=='sitemap')return site(cur,H('Page index','Every screen in this preview')+`<div class="grid">${[['Public website',Pages.public,''],['Login and sign up',Pages.auth,''],['Customer',Pages.customer,'u-'],['Admin',Pages.admin,'a-'],['Super Admin',ROLES.s[1],'s-']].map(([n,set,p])=>P(n,Object.keys(set).map(x=>`<a class="line" href="#${p}${x}">${set[x][0]}</a>`).join(''))).join('')}</div>`);
if(r=='cat'){const re={Sofas:/sofa/i,Beds:/bed/i,Tables:/table/i,Chairs:/chair/i,Wardrobes:/wardrobe/i,Office:/desk|bookshelf/i}[k]||/./;return site(cur,H(k,'Products in this category',B('All products','products',1))+`<div class="grid">${prods.filter(p=>re.test(p)).map(card).join('')}</div>`)}
const id=Pages.public[cur]?cur:'home';return site(cur,Pages.public[id][1]())}
function render(){document.getElementById('app').innerHTML=view(location.hash.slice(1)||'home');scrollTo(0,0)}
addEventListener('hashchange',render);render();
