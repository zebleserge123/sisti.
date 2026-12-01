(function(){
var pages=["accueil","produits","stabilisateurs","creux","microcoupures","transformateurs-secs","optimiseurs","svg","transformateur-isolation","compensation-bt","efficacite-energetique","filtres-actifs","correction-mt","apropos","contact"];
function show(){
  var h=(location.hash||"#accueil").slice(1);
  var A={onduleurs:"produits",groupes:"produits",immobilier:"accueil"};var anc=A[h]?h:null;if(anc)h=A[h];
  if(pages.indexOf(h)<0)h="accueil";
  document.body.setAttribute("data-page",h);
  pages.forEach(function(p){
    document.getElementById(p).classList.toggle("on",p===h);
    var a=document.querySelector('nav a[data-p="'+p+'"]');
    if(a){if(p===((h==="stabilisateurs"||h==="creux"||h==="microcoupures"||h==="transformateurs-secs"||h==="optimiseurs"||h==="svg"||h==="transformateur-isolation"||h==="compensation-bt"||h==="efficacite-energetique"||h==="filtres-actifs"||h==="correction-mt")?"produits":h))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");}
  });
  if(anc){document.getElementById(anc).scrollIntoView();}else{window.scrollTo(0,0);}
}
window.addEventListener("hashchange",show);show();
document.getElementById("send").addEventListener("click",function(){
  var n=document.getElementById("n").value,t=document.getElementById("t").value,m=document.getElementById("m").value;
  var body="Nom : "+n+"\nContact : "+t+"\n\n"+m;
  location.href="mailto:contact@sisti.com?subject="+encodeURIComponent("Demande depuis le site SISTI")+"&body="+encodeURIComponent(body);
});
if("IntersectionObserver" in window){document.documentElement.classList.add("js");
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.1});
document.querySelectorAll(".card,.models figure,.gens figure,.polfig,.tbl,.reg-hero>*,.duo,.imm .illus,.ptile,.scard").forEach(function(el){el.classList.add("rv");io.observe(el);});}
var fs=document.getElementById("f-sys"),fc=document.getElementById("f-cat"),fn=document.getElementById("f-count");
function filt(){var n=0;document.querySelectorAll("#stabilisateurs .scard").forEach(function(c){var ok=(!fs.value||c.dataset.sys===fs.value)&&(!fc.value||c.dataset.cat===fc.value);c.hidden=!ok;if(ok)n++;});fn.textContent=n+(n>1?" Résultats":" Résultat");}
if(fs){fs.addEventListener("change",filt);fc.addEventListener("change",filt);document.getElementById("f-go").addEventListener("click",filt);document.getElementById("f-reset").addEventListener("click",function(){fs.value="";fc.value="";filt();});filt();}
(function(){var sec=document.getElementById("transformateur-isolation");if(!sec)return;
var cards=[].slice.call(sec.querySelectorAll(".scard")),F=[["g-gv","gv"],["g-mat","mat"],["g-k","k"]],cnt=document.getElementById("g-count");
F.forEach(function(f){var s=document.getElementById(f[0]),v=[];cards.forEach(function(c){var x=c.dataset[f[1]];if(v.indexOf(x)<0)v.push(x);});
v.sort(function(a,b){return isNaN(a)||isNaN(b)?(a>b?1:-1):a-b;});s.innerHTML='<option value="">Tous</option>'+v.map(function(x){return"<option>"+x+"</option>";}).join("");s.addEventListener("change",go);});
function go(){var n=0;cards.forEach(function(c){var ok=F.every(function(f){var val=document.getElementById(f[0]).value;return!val||c.dataset[f[1]]===val;});c.hidden=!ok;if(ok)n++;});cnt.textContent=n+(n>1?" Résultats":" Résultat");}
document.getElementById("g-go").addEventListener("click",go);
document.getElementById("g-reset").addEventListener("click",function(){F.forEach(function(f){document.getElementById(f[0]).value="";});go();});go();})();
(function(){var sec=document.getElementById("compensation-bt");if(!sec)return;
var cards=[].slice.call(sec.querySelectorAll(".scard")),F=[["h-fn","fn"],["h-cat","cat"]],cnt=document.getElementById("h-count");
F.forEach(function(f){var s=document.getElementById(f[0]),v=[];cards.forEach(function(c){var x=c.dataset[f[1]];if(x&&v.indexOf(x)<0)v.push(x);});
s.innerHTML='<option value="">Tous</option>'+v.map(function(x){return"<option>"+x+"</option>";}).join("");s.addEventListener("change",go);});
function go(){var n=0;cards.forEach(function(c){var ok=F.every(function(f){var val=document.getElementById(f[0]).value;return!val||c.dataset[f[1]]===val;});c.hidden=!ok;if(ok)n++;});cnt.textContent=n+(n>1?" Résultats":" Résultat");}
document.getElementById("h-go").addEventListener("click",go);
document.getElementById("h-reset").addEventListener("click",function(){F.forEach(function(f){document.getElementById(f[0]).value="";});go();});go();})();
(function(){var sec=document.getElementById("efficacite-energetique");if(!sec)return;
var cards=[].slice.call(sec.querySelectorAll(".scard")),F=[["i-int","int"],["i-prot","prot"]],cnt=document.getElementById("i-count");
function vals(c,k){return(c.dataset[k]||"").split("|").filter(Boolean);}
F.forEach(function(f){var s=document.getElementById(f[0]),v=[];cards.forEach(function(c){vals(c,f[1]).forEach(function(x){if(v.indexOf(x)<0)v.push(x);});});
s.innerHTML='<option value="">Tous</option>'+v.map(function(x){return"<option>"+x+"</option>";}).join("");s.addEventListener("change",go);});
function go(){var n=0;cards.forEach(function(c){var ok=F.every(function(f){var val=document.getElementById(f[0]).value;return!val||vals(c,f[1]).indexOf(val)>=0;});c.hidden=!ok;if(ok)n++;});cnt.textContent=n+(n>1?" Résultats":" Résultat");}
document.getElementById("i-go").addEventListener("click",go);
document.getElementById("i-reset").addEventListener("click",function(){F.forEach(function(f){document.getElementById(f[0]).value="";});go();});go();})();
(function(){var sec=document.getElementById("filtres-actifs");if(!sec)return;
var cards=[].slice.call(sec.querySelectorAll(".scard")),s=document.getElementById("j-cat"),cnt=document.getElementById("j-count"),v=[];
cards.forEach(function(c){var x=c.dataset.cat;if(x&&v.indexOf(x)<0)v.push(x);});
s.innerHTML='<option value="">Toutes</option>'+v.map(function(x){return"<option>"+x+"</option>";}).join("");
function go(){var n=0;cards.forEach(function(c){var ok=!s.value||c.dataset.cat===s.value;c.hidden=!ok;if(ok)n++;});cnt.textContent=n+(n>1?" Résultats":" Résultat");}
s.addEventListener("change",go);document.getElementById("j-go").addEventListener("click",go);
document.getElementById("j-reset").addEventListener("click",function(){s.value="";go();});go();})();
})();
