
function Header() {
  return `
    <header style="padding: 1rem 0; background-color: var(--color-bg-alt);">
      <div class="container" style="display: flex; justify-content: space-between; align-items: center;">
        <div class="logo">
           <a href="/" data-link onclick="event.preventDefault(); window.history.pushState(null, null, '/'); router();" style="display:flex; align-items:center; gap:10px;">
             <img src="src/assets/2.png" alt="Club Canin Vannetais" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">

             
             <span style="font-weight:700; font-size:1.2rem; color: #333;">Club Canin<br>Vannetais</span>
           </a>
        </div>
        
        <nav>
          <ul style="display: flex; gap: 2rem; font-weight: 500; font-size: 0.95rem;">
            <li><a href="/" data-link class="nav-link">Accueil</a></li>
            <li><a href="/ecole-chiot" data-link class="nav-link">École du chiot</a></li>
            <li><a href="/discipline-sportive" data-link class="nav-link">Discipline sportive</a></li>
            <li><a href="/contact" data-link class="nav-link">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `;
}
