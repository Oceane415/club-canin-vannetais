
function Home() {
    return `
    <div class="fade-in">
        <section style="
            /* 
               [IMAGE] SECTION HERO
               Remplacez l'URL ci-dessous par le chemin de votre image :
               Exemple : url('images/votre-image.jpg')
            */
            background: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url('/images/Image.jpg');
            background-size: cover;
            background-position: center;
            height: 400px;
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
            color: white;
            border-radius: 0 0 20px 20px;
            margin-bottom: 2rem;
        ">
            <div>
                <h1 style="font-size: 3.5rem; font-weight: 700; text-shadow: 0 2px 4px rgba(0,0,0,0.3);">Club Canin<br>Vannetais</h1>
                <button class="btn" onclick="window.history.pushState(null, null, '/contact'); router();" style="margin-top: 1rem;">Nous contactez</button>
            </div>
        </section>

        <section class="container" style="margin-bottom: 4rem;">
            ${Carousel()}
        </section>

        <section class="container" style="margin-bottom: 4rem; text-align: center;">
             <h2 class="title-xl" style="font-size: 2.5rem; margin-bottom: 2rem;">Informations</h2>
             
             <div style="display: flex; gap: 2rem; flex-wrap: wrap; justify-content: center;">
                <div style="border: 2px solid var(--color-primary-blue); border-radius: var(--radius-md); padding: 2rem; flex: 1; min-width: 300px; max-width: 500px;">
                    <h3 style="font-size: 1.5rem; margin-bottom: 1rem; font-weight: 700;">Fin d'année 2025</h3>
                    <p style="text-align: left; font-size: 0.95rem;">FERMETURE DU CLUB le 14 décembre après les cours d’éducation</p>
                    <p style="text-align: left; font-weight: 700; margin-top: 1rem;">REPRISE des cours d’éducation le 4 janvier à 9h30</p>
                </div>

                <div style="border: 2px solid var(--color-primary-blue); border-radius: var(--radius-md); padding: 2rem; flex: 1; min-width: 300px; max-width: 500px;">
                    <h3 style="font-size: 1.5rem; margin-bottom: 1rem; font-weight: 700;">Vin chaud</h3>
                    <p style="text-align: left; font-size: 0.95rem;">Nous partagerons un moment convivial autour de notre traditionnel vin chaud de fin d'année qui sera servi après chacun des cours.</p>
                    <p style="text-align: left; font-weight: 700; margin-top: 1rem;">dimanche 14 décembre</p>
                    <p style="text-align: left; margin-top: 0.5rem; font-size: 0.9rem;">Tous les adhérents sont les bienvenus</p>
                </div>
             </div>
             
             <div style="margin-top: 2rem;">
                <a href="/ecole-chiot" data-link class="btn">L'école du chiot</a>
             </div>
        </section>

        <section class="container" style="text-align: center; margin-bottom: 4rem;">
            <h2 class="title-xl" style="font-size: 2rem;">Qui sommes nous ?</h2>
            <p style="max-width: 800px; margin: 0 auto 2rem auto;">
                Le Club Canin Vannetais a été créé en 1963 sous l'impulsion de passionnés. Les équipes sportives du CCV se sont distinguées à de nombreuses reprises en Agility (Champion de Bretagne et de France) et en Obéissance (Champion de Bretagne).
            </p>
            <div style="position: relative; max-width: 600px; margin: 0 auto;">
                <!-- 
                    [IMAGE] SECTION QUI SOMMES NOUS 
                    Remplacez le 'src' ci-dessous par votre image.
                -->
                <img src="/images/Photo-Nina-Mosny-1536x1025.jpg" alt="Club Dog" style="border-radius: var(--radius-md); width: 100%;">

            </div>
        </section>
    </div>
  `;
}
