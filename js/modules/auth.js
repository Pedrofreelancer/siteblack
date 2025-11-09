
// ====== Auth & Aluno Area (demo localStorage) ======
const DEFAULT_USER = { email: "aluno@black360.com", name: "Aluno Black 360", password: "senha123",
  cursos: ["trafego","branding","redes","copy","mentoria"] };

function seedUser(){
  if(!localStorage.getItem('ab360_user')){
    localStorage.setItem('ab360_user', JSON.stringify(DEFAULT_USER));
  }
}

function login(email, password){
  seedUser();
  const user = JSON.parse(localStorage.getItem('ab360_user'));
  if(!user) return false;
  if(email === user.email && password === user.password){
    localStorage.setItem('ab360_session', JSON.stringify({email:user.email, time: Date.now()}));
    return true;
  }
  return false;
}

function logout(){
  localStorage.removeItem('ab360_session');
  window.location.href = "login.html";
}

function getSession(){
  const s = localStorage.getItem('ab360_session');
  return s ? JSON.parse(s) : null;
}

function requireAuth(){
  const s = getSession();
  if(!s){ window.location.href = "login.html?redirect=area-aluno.html"; }
}

function getAlunoCursos(){
  const user = JSON.parse(localStorage.getItem('ab360_user'));
  return user?.cursos || [];
}

function renderCursos(containerId){
  const map = {
    trafego: {title:"Gestão de Tráfego Pago", thumb:"../assets/img/curso-trafego.jpg"},
    branding:{title:"Design e Branding Estratégico", thumb:"../assets/img/curso-branding.jpg"},
    redes:   {title:"Redes Sociais Profissionais", thumb:"../assets/img/curso-redes.jpg"},
    copy:    {title:"Copywriting para Conversão", thumb:"../assets/img/curso-copy.jpg"},
    mentoria:{title:"Mentoria 360° em Marketing", thumb:"../assets/img/curso-mentoria.jpg"}
  };
  const cursos = getAlunoCursos();
  const el = document.getElementById(containerId);
  if(!el) return;
  if(cursos.length===0){ el.innerHTML = "<p class='muted'>Nenhum curso disponível no momento.</p>"; return; }
  el.innerHTML = cursos.map(id => {
    const c = map[id];
    return `<div class="card">
      <img src="${c.thumb}" alt="${c.title}" style="border-radius:12px; margin-bottom:10px">
      <h3>${c.title}</h3>
      <p class="muted">Progresso: xxxxxxx</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap">
        <a class="btn" href="#">Continuar</a>
        <a class="btn" href="#">Material</a>
      </div>
    </div>`;
  }).join("");
}
