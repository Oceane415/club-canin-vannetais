
function Carousel() {
    const items = [
        { title: "Petit section", subtitle: "2 à 4 mois", color: "#E0F7FF" },
        { title: "Moyenne section", subtitle: "5 à 7 mois", color: "#F0F8FF" },
        { title: "Grande section", subtitle: "8 à 11 mois", color: "#F0F8FF" },
        { title: "Adulte", subtitle: "+ 12 mois", color: "#FFF8F0" },
        { title: "Perfectionnement", subtitle: "+ 12 mois", color: "#FFF8F0" },
    ];

    const cardsHtml = items.map(item => `
    <div style="
        min-width: 250px;
        height: 250px;
        background-color: ${item.color};
        border-radius: var(--radius-md);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        scroll-snap-align: start;
        flex-shrink: 0;
        box-shadow: var(--shadow-sm);
    ">
        <h3 style="color: var(--color-primary-blue); font-size: 1.2rem; font-weight: 700;">${item.title}</h3>
        <p style="color: #666; font-size: 0.9rem;">${item.subtitle}</p>
    </div>
  `).join('');

    return `
    <div style="position: relative; padding: 0 40px;">
        <button onclick="document.querySelector('.carousel-scroll').scrollBy({left: -300, behavior: 'smooth'})" style="position: absolute; left: 0; top: 50%; transform: translateY(-50%); background: none; border: none; font-size: 3rem; color: #ADD8E6; cursor: pointer; z-index: 10;">&lt;</button>
        
        <div class="carousel-scroll" style="
            display: flex;
            gap: 20px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            padding-bottom: 20px;
            scrollbar-width: none;
        ">
            ${cardsHtml}
        </div>
        
        <button onclick="document.querySelector('.carousel-scroll').scrollBy({left: 300, behavior: 'smooth'})" style="position: absolute; right: 0; top: 50%; transform: translateY(-50%); background: none; border: none; font-size: 3rem; color: #ADD8E6; cursor: pointer; z-index: 10;">&gt;</button>
    </div>
  `;
}
