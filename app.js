const labels={
fr:{navAbout:"À propos",navEducation:"Formation",navSkills:"Compétences",navProjects:"Projets",navExperience:"Expériences",navContact:"Contact",discover:"Découvrir mes projets",contactMe:"Me contacter",aboutLabel:"À PROPOS",aboutTitle:"Comprendre, concevoir, progresser.",yearLabel:"année de prépa intégrée",focusLabel:"domaines d'intérêt : mécanique, maths, informatique",educationLabel:"FORMATION",educationTitle:"Un parcours scientifique.",skillsLabel:"COMPÉTENCES",skillsTitle:"Des outils pour donner forme aux idées.",projectsLabel:"PROJETS",projectsTitle:"Apprendre en concevant.",projectsLead:"Quelques expériences de conception et de découverte technique.",experienceLabel:"EXPÉRIENCES",experienceTitle:"S'impliquer et apprendre.",interestsLabel:"CENTRES D'INTÉRÊT",interestsTitle:"Au-delà de l'ingénierie.",languagesLabel:"LANGUES",contactTitle:"Et si nous échangions ?",contactLead:"Disponible pour échanger autour d'un stage et de nouvelles expériences en ingénierie.",adminAccess:"Accès administration"},
en:{navAbout:"About",navEducation:"Education",navSkills:"Skills",navProjects:"Projects",navExperience:"Experience",navContact:"Contact",discover:"Explore my projects",contactMe:"Get in touch",aboutLabel:"ABOUT",aboutTitle:"Understand, design, grow.",yearLabel:"year of integrated preparatory studies",focusLabel:"areas of interest: mechanics, maths, computer science",educationLabel:"EDUCATION",educationTitle:"A scientific background.",skillsLabel:"SKILLS",skillsTitle:"Tools to bring ideas to life.",projectsLabel:"PROJECTS",projectsTitle:"Learning through design.",projectsLead:"Selected design and technical discovery experiences.",experienceLabel:"EXPERIENCE",experienceTitle:"Getting involved and learning.",interestsLabel:"INTERESTS",interestsTitle:"Beyond engineering.",languagesLabel:"LANGUAGES",contactTitle:"Let's get in touch.",contactLead:"Available to discuss an internship and new engineering experiences.",adminAccess:"Admin access"}
};
let currentLang="fr", content=null;
const $=s=>document.querySelector(s);
const escapeHTML=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function loadContent(){
 const fallback=await fetch("content.default.json").then(r=>r.json());
 content=fallback;
 if(window.SUPABASE_URL&&window.SUPABASE_ANON_KEY&&window.supabase){
  try{const client=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);const {data}=await client.from("site_content").select("content").eq("id",1).maybeSingle();if(data?.content)content=data.content;}catch(e){console.warn("Contenu distant indisponible, affichage du contenu local.",e);}
 }
 render();
}
function render(){
 const d=content[currentLang]||content.fr, t=labels[currentLang];
 document.documentElement.lang=currentLang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(t[k])el.textContent=t[k]});
 $("#heroName").textContent=d.name;$("#heroRole").textContent=d.role;$("#heroTagline").textContent=d.tagline;$("#heroIntro").textContent=d.intro;
 $("#schoolTop").textContent=`${d.school.toUpperCase()} · ${d.location.toUpperCase()}`;$("#stageText").textContent=d.stage;$("#aboutText").textContent=d.about;$("#aboutLead").textContent=d.tagline;
 $("#contactLocation").textContent=d.location;$("#emailButton").href=`mailto:${d.email}`;$("#phoneLink").href=`tel:${d.phone.replace(/\s/g,"")}`;$("#phoneLink").textContent=d.phone;
 $("#linkedinLink").href=d.linkedin||"#";$("#linkedinLink").hidden=!d.linkedin;$("#githubLink").href=d.github||"#";$("#githubLink").hidden=!d.github;
 $("#educationList").innerHTML=d.education.map(x=>`<article class="timeline-item"><div><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.place)}</p></div><div class="timeline-date">${escapeHTML(x.date)}</div></article>`).join("");
 $("#skillsGrid").innerHTML=d.skills.map(x=>`<article class="skill-card"><span>${escapeHTML(x.group)}</span><h3>${escapeHTML(x.name)}</h3><p>${escapeHTML(x.level)}</p></article>`).join("");
 const symbols=["⌁","◌","✳","⌘"];
 $("#projectsGrid").innerHTML=d.projects.map((x,i)=>`<article class="project-card"><div class="project-art"><span>${symbols[i%symbols.length]}</span></div><div class="project-body"><span class="project-type">${escapeHTML(x.type)}</span><h3>${escapeHTML(x.title)}</h3><p>${escapeHTML(x.description)}</p><details><summary>${currentLang==="fr"?"Voir les détails":"View details"}</summary><p>${escapeHTML(x.details)}<br><br><strong>${currentLang==="fr"?"Résultat":"Outcome"} :</strong> ${escapeHTML(x.result)}</p></details><div class="project-tools">${escapeHTML(x.tools)}</div></div></article>`).join("");
 $("#experienceList").innerHTML=d.experiences.map(x=>`<article class="experience-item"><div><h3>${escapeHTML(x.title)}</h3><div class="place">${escapeHTML(x.place)}</div><div class="date">${escapeHTML(x.date)}</div></div><p>${escapeHTML(x.description)}</p></article>`).join("");
 $("#interestsList").innerHTML=d.interests.map(x=>`<span class="interest-chip">${escapeHTML(x)}</span>`).join("");
 $("#languagesList").innerHTML=d.languages.map(x=>`<span class="language-item"><strong>${escapeHTML(x.name)}</strong>${escapeHTML(x.level)}</span>`).join("");
 document.querySelectorAll(".lang").forEach(b=>b.classList.toggle("active",b.dataset.lang===currentLang));
}
document.querySelectorAll(".lang").forEach(b=>b.addEventListener("click",()=>{currentLang=b.dataset.lang;render()}));
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav");nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",nav.classList.contains("open"))});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
$("#year").textContent=new Date().getFullYear();
if("IntersectionObserver"in window){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll(".content-section,.intro-strip").forEach(e=>{e.classList.add("reveal");obs.observe(e)})}
loadContent();
