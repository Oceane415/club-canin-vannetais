
function Sports() {
    /*
       [IMAGES] LISTE DES SPORTS
       Pour chaque sport ci-dessous, remplacez la propriété 'img' par le chemin de votre image.
       Exemple: img: "images/mon-agility.jpg"
    */
    const sports = [
        {
            title: "Agility",
            desc: "L’agility est un sport canin dans lequel le maître et son chien effectuent un parcours d’obstacles chronométré, après avoir eu un temps de reconnaissance pour le mémoriser. Il existe plusieurs catégories selon la taille du chien, et plusieurs grades selon le niveau du binôme. L’agility est une discipline qui complète parfaitement l’éducation car elle permet d’apprendre en s’amusant. Par ailleurs, c’est aussi un véritable sport qui nécessite un apprentissage encadré et progressif en partenariat avec un moniteur diplômé.",
            img: "/images/Hund_Agility_shutterstock_1915387303_Ratgeber-Headerbild_1905x1040.jpeg",
            reverse: false
        },
        {
            title: "Dog Dancing",
            desc: "La discipline de dog dancing, c'est-à-dire « danser avec son chien », est subdivisée en « heelwork to music » et « freestyle ». L’idée est de pratiquer une discipline sportive canine en mettant en évidence, par le rythme, la complicité du chien et du maître. De manière ludique, on apprend des tours à son chien, quels que soient la race, la taille, l’âge, pour ensuite les assembler en un enchaînement d’exercices exécutés en musique pour créer une chorégraphie complète.",
            img: "/images/641975821acd3_images_large.jpeg",
            reverse: true
        },
        {
            title: "Hoopers",
            desc: "La Société Centrale Canine nous le présente ainsi, nommé en raison de son obstacle principal, le « hoop » (cerceau, en anglais), le Hoopers est une activité directement inspirée de l’Agility et née de la volonté de rendre son parcours accessible à toutes les mobilités humaines et canines. Contrairement à l’Agility, au Hoopers le chien ne saute pas ni ne grimpe, mais traverse des arceaux ou encore des tunnels ; autre différence notable, le conducteur se déplace dans une zone très restreinte.",
            img: "/images/sport-canin-hoopers.jpg",
            reverse: false
        },
        {
            title: "Obéissance",
            desc: "La section obéissance du CCV est destinée aux personnes souhaitant pratiquer cette discipline en compétition. Les membres de cette section doivent avoir un carnet de travail et être licenciés. La pratique de l’obéissance demande un investissement personnel important, de la patience, de la persévérance et un bon esprit d’équipe. L’obéissance canine est une discipline sportive ouverte à tous les chiens sociables et qui ne doit pas être confondue avec l’éducation.",
            img: "/images/shiba-inu-obedience-training-768x512.webp",
            reverse: true
        },
        {
            title: "Sauvetage à l'eau",
            desc: "Le sauvetage à l’eau est une discipline sportive pratiquée en loisir ou en compétition. Elle combine les capacités d’initiatives, intellectuelles et physiques du chien pour secourir, de manière fictive, des personnes en difficulté en milieu aquatique sous la conduite de son maître.",
            img: "/images/_light-583-travail-chien-eau.jpg.webp",
            reverse: false
        }
    ];

    return `
    <div class="fade-in">
        <div style="background-color: #D3F1FF; padding: 4rem 1rem; text-align: center; margin-bottom: 4rem;">
             <h1 class="title-xl">Discipline sportive</h1>
        </div>
        
        <div class="container">
            ${sports.map(sport => `
                <div style="
                    display: flex; 
                    flex-direction: ${sport.reverse ? 'row-reverse' : 'row'}; 
                    gap: 2rem; 
                    margin-bottom: 4rem; 
                    align-items: center;
                    flex-wrap: wrap;
                ">
                    <div style="
                        flex: 1; 
                        border: 2px solid var(--color-primary-blue); 
                        border-radius: var(--radius-lg); 
                        padding: 2rem; 
                        min-width: 300px;
                        background: white;
                    ">
                        <h2 class="title-lg" style="margin-bottom: 1rem;">${sport.title}</h2>
                        <p style="text-align: justify; font-size: 0.95rem;">${sport.desc}</p>
                    </div>
                    <div style="flex: 1; min-width: 300px; display: flex; justify-content: center;">
                        <img src="${sport.img}" alt="${sport.title}" style="
                            border-radius: 30px 0 30px 0; 
                            width: 100%; 
                            max-width: 400px; 
                            height: 300px; 
                            object-fit: cover;
                            box-shadow: var(--shadow-md);
                        ">
                    </div>
                </div>
            `).join('')}
        </div>
    </div>
  `;
}
