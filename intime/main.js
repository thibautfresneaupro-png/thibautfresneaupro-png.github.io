var header=document.getElementById("header");function onScroll(){if(!header)return;if(window.scrollY>40)header.classList.add("scrolled");else header.classList.remove("scrolled");}window.addEventListener("scroll",onScroll,{passive:true});onScroll();
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("on");io.unobserve(en.target);}});},{threshold:0.12});document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});}else{document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("on");});}
// Images réelles du pack (héros + cartes)
var IMG={couple:'https://files.catbox.moe/chwqto.jpg',spa:'https://files.catbox.moe/56krip.jpg',silk:'https://files.catbox.moe/zvm2mp.jpg'};
var slug=(location.pathname.split('/').pop()||'index.html').replace('.html','');
var heroMap={index:'couple','sex-toy-debutant':'spa','bdsm-soft':'silk',lubrifiants:'spa','sex-toys-couple':'couple','hygiene-entretien':'spa'};
var hb=document.querySelector('.hero .bg')||document.querySelector('.guide-hero .bg');
if(hb&&heroMap[slug]){hb.style.backgroundImage='linear-gradient(180deg,rgba(22,38,31,.25),rgba(22,38,31,.75)),url('+IMG[heroMap[slug]]+')';hb.style.backgroundSize='cover';hb.style.backgroundPosition='center';}
var cardMap={'Premier sex toy':'spa','BDSM soft':'silk','Lubrifiants':'spa','Sex toys en couple':'couple','Hygiène et entretien':'spa'};
document.querySelectorAll('.card .thumb, .rel-card > div[style*="aspect-ratio"]').forEach(function(t){var h=t.parentElement.querySelector('h3');var key=h?h.textContent.trim():'';for(var k in cardMap){if(key.indexOf(k)===0){t.style.backgroundImage='url('+IMG[cardMap[k]]+')';t.style.backgroundSize='cover';t.style.backgroundPosition='center';break;}}});
