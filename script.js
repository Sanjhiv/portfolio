// Fade-in sections
window.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach(sec => {
    const pos = sec.getBoundingClientRect().top;
    if(pos < window.innerHeight - 100){
      sec.style.opacity="1";
      sec.style.transform="translateY(0)";
    }
  });

  // Animate skill bars
  document.querySelectorAll(".bar span").forEach(span => {
    span.style.width = span.style.width || span.getAttribute("style");
  });
});

// Modal popup
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");

function openModal(project){
  let content="";
  if(project==="poster") content="<h3>Poster Design</h3><p>High-quality, creative posters for events.</p>";
  if(project==="photo-editing") content="<h3>Photo Editing</h3><p>Retouched and enhanced images.</p>";
  if(project==="ui-ux") content="<h3>UI/UX Design</h3><p>Interactive web and app designs.</p>";
  modalBody.innerHTML=content;
  modal.style.display="flex";
}

function closeModal(){ modal.style.display="none"; }
window.onclick = e => { if(e.target==modal) closeModal(); }

// Initial section hidden
document.querySelectorAll("section").forEach(sec => {
  sec.style.opacity="0";
  sec.style.transform="translateY(40px)";
  sec.style.transition="all 0.8s ease-out";
});
