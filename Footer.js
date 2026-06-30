
function Footer() {
  return `
    <footer style="background-color: var(--color-bg-alt); padding: var(--spacing-md) 0; margin-top: var(--spacing-lg);">
      <div class="container" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: var(--spacing-md);">
        
        <div style="display: flex; flex-direction: column; align-items: flex-start; gap: 1rem;">
             <img src="images/1.png" alt="Logo Club Canin" style="width:200px; height:200px; border-radius:50%; object-fit: cover;">
        </div>

        <div>
          <h4 style="color: var(--color-primary-orange); font-size: 1.2rem; margin-bottom: 1rem;">Infos</h4>
          <ul style="color: var(--color-text-main); line-height: 1.8; font-size: 0.9rem;">
            <li><a href="#">Qui sommes-nous ?</a></li>
            <li><a href="#">Mentions légales</a></li>
            <li><a href="#">Politiques de confidentialité</a></li>
            <li><a href="#">Tarifs et adhésions</a></li>
            <li><a href="#">Se documenter</a></li>
            <li><a href="#">Licence CNEAC</a></li>
          </ul>
        </div>

        <div>
          <h4 style="color: var(--color-primary-orange); font-size: 1.2rem; margin-bottom: 1rem;">Nous suivre</h4>
          <div style="display: flex; gap: 1rem;">
             <a href="https://www.facebook.com/CCVagility" target="_blank" rel="noopener noreferrer">
                 <img src="images/facebook-logo-facebook-icon-transparent-free-png.webp" alt="Facebook Agility" style="width:70px; height:70px; border-radius:4px; transition: transform 0.2s;">
             </a>
             <a href="https://www.facebook.com/profile.php?id=100075964192867" target="_blank" rel="noopener noreferrer">
                 <img src="images/facebook-logo-facebook-icon-transparent-free-png.webp" alt="Facebook Profile 1" style="width:70px; height:70px; border-radius:4px; transition: transform 0.2s;">
             </a>
             <a href="https://www.facebook.com/profile.php?id=100069197115892" target="_blank" rel="noopener noreferrer">
                 <img src="images/facebook-logo-facebook-icon-transparent-free-png.webp" alt="Facebook Profile 2" style="width:70px; height:70px; border-radius:4px; transition: transform 0.2s;">
             </a>
          </div>
          <p style="margin-top: 1rem; color: var(--color-text-main); font-size: 0.9rem;">
            Lieu dit "Le Pérenno"<br>56450 Theix<br>
            &copy; 2025 Club Canin Vannetais
          </p>
        </div>

      </div>
    </footer>
  `;
}
