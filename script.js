// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior: 'smooth'});
    document.getElementById('nav-links').classList.remove('active');
  });
});

// Toggle mobile nav
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('nav-links').classList.toggle('active');
});

// Particles background
particlesJS("particles-js",{
  particles:{number:{value:70},color:{value:"#00ff88"},shape:{type:"circle"},
  opacity:{value:0.5},size:{value:3},line_linked:{enable:true,distance:150,color:"#00ff88",opacity:0.3,width:1},
  move:{enable:true,speed:2}},interactivity:{events:{onhover:{enable:true,mode:"repulse"}},modes:{repulse:{distance:100}}},retina_detect:true});

// Scroll reveal animations
const sr = ScrollReveal({distance:'40px',duration:1000,delay:100,reset:false});
sr.reveal('.intro',{origin:'left'});
sr.reveal('.hero-img',{origin:'right',delay:200});
sr.reveal('.about',{origin:'bottom'});
sr.reveal('.project-card',{interval:100});
sr.reveal('.skill-list span',{interval:80});
sr.reveal('.connect',{origin:'bottom'});
sr.reveal('.contact',{origin:'bottom'});

// Typewriter
const words = ["Full-Stack Developer","AI & ML Enthusiast","Game Creator","Secure Systems Builder"];
let i = 0, j = 0, deleting = false, current = "", speed = 100;
function type() {
  const display = document.getElementById("typewriter");
  if(!display) return;
  current = words[i];
  display.textContent = current.substring(0, j);
  if(!deleting && j < current.length) j++;
  else if(deleting && j > 0) j--;
  else if(!deleting && j === current.length){ deleting = true; setTimeout(type, 1000); return; }
  else if(deleting && j === 0){ deleting = false; i = (i + 1) % words.length; }
  setTimeout(type, deleting ? 40 : speed);
}
type();

// Load Projects dynamically
fetch('projects.json')
  .then(res => res.json())
  .then(projects => {
    const grid = document.getElementById('project-grid');
    projects.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <p class="meta">Tech: ${p.tech}</p>
        ${p.link ? `<a href="${p.link}" target="_blank" class="project-link">View Project</a>` : ''}
      `;
      grid.appendChild(card);
    });
  });
