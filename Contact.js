
function Contact() {
    return `
    <div class="fade-in">
        <div style="background-color: #D3F1FF; padding: 4rem 1rem; text-align: center; margin-bottom: 4rem;">
             <h1 class="title-xl">Nous contactez</h1>
        </div>

        <div class="container" style="display: flex; gap: 4rem; flex-wrap: wrap; margin-bottom: 4rem;">
            <!-- Form Section -->
            <div style="flex: 1; min-width: 300px; background-color: #D3F1FF; padding: 2rem; border-radius: var(--radius-md);">
                <form onsubmit="event.preventDefault(); 
                    const prenom = this.querySelector('input[placeholder=\'Prénom\']').value;
                    const nom = this.querySelector('input[placeholder=\'Nom\']').value;
                    const email = this.querySelector('input[type=\'email\']').value;
                    const tel = this.querySelector('input[type=\'tel\']').value;
                    const message = this.querySelector('textarea').value;
                    
                    const subject = 'Contact depuis le site Club Canin Vannetais';
                    const body = 'Nom: ' + nom + ' ' + prenom + '\\nEmail: ' + email + '\\nTéléphone: ' + tel + '\\n\\nMessage:\\n' + message;
                    
                    window.location.href = 'mailto:oceane.pasgrimaud@my-digital-school.org?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
                    ">
                    <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                        <div style="flex: 1;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Prénom</label>
                            <input type="text" placeholder="Prénom" style="width: 100%; padding: 0.8rem; border: none; border-radius: 4px;">
                        </div>
                        <div style="flex: 1;">
                            <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Nom</label>
                            <input type="text" placeholder="Nom" style="width: 100%; padding: 0.8rem; border: none; border-radius: 4px;">
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Adresse mail</label>
                        <input type="email" style="width: 100%; padding: 0.8rem; border: none; border-radius: 4px;">
                    </div>
                    
                    <div style="margin-bottom: 1rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Téléphone</label>
                        <input type="tel" style="width: 100%; padding: 0.8rem; border: none; border-radius: 4px;">
                    </div>
                    
                    <div style="margin-bottom: 2rem;">
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Commentaire</label>
                        <textarea style="width: 100%; padding: 0.8rem; border: none; border-radius: 4px; min-height: 150px;"></textarea>
                    </div>
                    
                    <button type="submit" class="btn" style="background-color: var(--color-primary-orange);">Envoyer</button>
                </form>
            </div>

            <!-- Contacts Info Section -->
            <div style="flex: 1; min-width: 300px; display: flex; flex-direction: column; gap: 2rem;">
                <!-- Agility -->
                <div style="border: 2px solid var(--color-primary-orange); border-radius: 30px; padding: 1.5rem; text-align: center;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Agility</h3>
                    <p style="margin-bottom: 1rem;">Coralie</p>
                    <p style="margin-bottom: 0.5rem;">📧 agility.ccv@gmail.com</p>
                    <p>📞 06 63 38 25 97</p>
                </div>
                
                <!-- Hoopers -->
                <div style="border: 2px solid var(--color-primary-orange); border-radius: 30px; padding: 1.5rem; text-align: center;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Hoopers</h3>
                    <p style="margin-bottom: 1rem;">Gislhaine</p>
                    <p style="margin-bottom: 0.5rem;">📧 dumaine.jean-claude@wanadoo.fr</p>
                    <p>📞 06 81 83 31 99</p>
                </div>
                
                <!-- Sauvetage -->
                <div style="border: 2px solid var(--color-primary-orange); border-radius: 30px; padding: 1.5rem; text-align: center;">
                    <h3 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Sauvetage</h3>
                    <p style="margin-bottom: 1rem;">Pascal</p>
                    <p style="margin-bottom: 0.5rem;">📧 paskal.56@hotmail.fr</p>
                    <p>📞 06 64 74 95 26</p>
                </div>
            </div>
        </div>

        <div class="container" style="text-align: center; margin-bottom: 4rem;">
            <h2 class="title-lg" style="margin-bottom: 2rem; color: var(--color-primary-blue);">Comment se rendre au club ?</h2>
            <div style="width: 100%; height: 400px; background: #eee; border-radius: var(--radius-md); overflow: hidden;">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2668.7494436034633!2d-2.699929423214589!3d47.65366917119253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480fe1ff59d22f3f%3A0xc4ee3aaf0c05d853!2sClub%20Canin%20Vannetais!5e0!3m2!1sen!2sfr!4v1709210000000!5m2!1sen!2sfr" 
                    width="100%" 
                    height="100%" 
                    style="border:0;" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
        </div>
    </div>
  `;
}
