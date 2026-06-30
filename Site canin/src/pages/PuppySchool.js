
function PuppySchool() {
  return `
    <div class="fade-in">
      <div style="background-color: #D3F1FF; padding: 4rem 1rem; text-align: center; margin-bottom: 2rem;">
         <h1 class="title-xl">École du chiot</h1>
      </div>

      <div class="container">
        <div style="display: flex; gap: 4rem; margin-bottom: 4rem; flex-wrap: wrap; align-items: center;">
           <div style="flex: 1; min-width: 300px;">
               <!-- 
                   [IMAGE] ÉCOLE DU CHIOT
                   Remplacez le 'src' ci-dessous.
               -->
               <img src="/images/ecole-chiot-club-canin-vannetais-1000x1000-1-2.jpg" alt="Puppy School" style="border-radius: var(--radius-md); box-shadow: var(--shadow-md);">
           </div>
           <div style="flex: 1; min-width: 300px;">
               <p style="margin-bottom: 1rem;">Le but de l'École du chiot est d'apprendre aux maîtres et aux chiots de différentes origines à vivre ensemble.</p>
               <p style="margin-bottom: 1rem;">Le rôle du Club Canin Vannetais est de saisir cette chance unique, qu'est la période de 2 à 12 mois dans la vie du chiot, pour favoriser son intégration au quotidien.</p>
               <ul style="list-style-type: disc; padding-left: 1.5rem; margin-bottom: 1rem;">
                 <li>7 mois = fin de période de socialisation</li>
                 <li>12 mois de développement cérébral</li>
               </ul>
               <p>Les maîtres sont formés à comprendre et à contrôler leur nouveau compagnon.</p>
               <div style="text-align: right; font-size: 2rem; color: #ccc;">🐾</div>
           </div>
        </div>

        <div style="border: 2px solid var(--color-primary-blue); border-radius: var(--radius-md); padding: 2.5rem; margin-bottom: 4rem; position: relative;">
            <h2 class="title-lg" style="text-align: center; margin-bottom: 2rem;">L'école à 2 mois, pourquoi ?</h2>
            <p style="text-align: justify; margin-bottom: 1rem;">
              À la naissance, le chiot est naturellement et souvent uniquement avec sa mère, ses frères et sœurs, son groupe familial. La mère répond à ses besoins primaires: la nourriture, la chaleur, la sécurité, les premières règles de vie. Dès l'âge de 5 semaines, au moment de la pousse des dents, la mère assure son détachement et sa mise en autonomie (sevrage).
            </p>
            <p style="text-align: justify; margin-bottom: 1rem;">
              Les frères et sœurs lui apportent jeux et interactions nécessaires à son développement cérébral et locomoteur. Le petit apprend à se comporter au milieu de son groupe en explorant, en jouant, en expérimentant, puis en imitant. Exemple : Il apprend les niveaux d'interactions et de morsure sans blesser sa fratrie, étape essentielle dans les jeux. Si la morsure est trop forte, l'autre chiot partira et le jeu s'arrêtera. Le premier chiot saura dorénavant qu'il doit mordre moins fort s'il veut que le jeu se poursuive.
            </p>
            <p style="text-align: justify;">
              Durant les 3 premiers mois, le chiot est en exploration (découverte) et animé d'une forte attraction pour tout ce qui est nouveau car il n'identifie pas encore les dangers. Le cerveau du chiot se développe à une vitesse phénoménale et est alors largement influençable. Ce que les humains apprennent en plusieurs années, un chiot l'assimile en quelques semaines.
            </p>
        </div>

        <div style="text-align: center; margin-bottom: 4rem;">
            <button class="btn" onclick="window.history.pushState(null, null, '/discipline-sportive'); router();" style="background-color: var(--color-primary-orange);">Les disciplines</button>
        </div>

        <div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 2rem; text-align: center; margin-bottom: 4rem;">
            <div style="flex: 1; min-width: 250px;">
                <div style="font-size: 4rem; color: #888; margin-bottom: 1rem;">🕒</div>
                <h3 style="color: var(--color-primary-blue); margin-bottom: 1rem;">Horraire d'ouverture</h3>
                <p style="font-weight: 700;">le dimanche de 9h30 à 12h.</p>
                <img src="images/horaires-chiot.png" alt="Illustration horaires" style="margin-top: 1rem; border-radius: var(--radius-sm); width: 100%; max-width: 500px; display: inline-block;">
            </div>

            <div style="flex: 1; min-width: 250px;">
                <div style="font-size: 4rem; color: #888; margin-bottom: 1rem;">🦴</div>
                <h3 style="color: var(--color-primary-blue); margin-bottom: 1rem;">Le matériel nécessaire<br>est composé de :</h3>
                <ul style="text-align: left; display: inline-block; list-style: none;">
                    <li style="margin-bottom: 0.5rem;"><span style="color: var(--color-primary-blue); font-size: 2rem;">☑</span> Collier en cuir ou en tissus</li>
                    <li style="margin-bottom: 0.5rem;"><span style="color: var(--color-primary-blue); font-size: 2rem;">☑</span> Une laisse d'environ 1m20</li>
                    <li style="margin-bottom: 0.5rem;"><span style="color: var(--color-primary-blue); font-size: 2rem;">☑</span> Sacs à crottes</li>
                    <li style="margin-bottom: 0.5rem;"><span style="color: var(--color-primary-blue); font-size: 2rem;">☑</span> Friandises comme motivations</li>
                    <li style="margin-bottom: 0.5rem;"><span style="color: var(--color-primary-blue); font-size: 2rem;">☑</span> Des jouets</li>
                    <li><span style="color: var(--color-primary-blue); font-size: 2rem;">☑</span> Et votre bonne humeur !</li>
                </ul>
            </div>
        </div>

      </div>
    </div>
  `;
}
