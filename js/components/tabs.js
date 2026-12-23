const Tabs=(r,k,set)=>`<p class="crumbs">${NAV[r].find(x=>x[2].split(' ').includes(k))[0]} / ${set[k][0]}</p>`;
