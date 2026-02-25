class RestaurantLanding {
    constructor(config) {
        this.config = config;
        this.benefitsContainer = document.querySelector('#benefits');
        this.faqContainer = document.querySelector('#faq');
    }

    renderBenefits() {
        const benefitsHTML = this.config.benefits.map(benefit => `
            <div class="benefit-card">
                <i class="icon fa fa-${benefit.icon_suggestion}"></i>
                <h3>${benefit.title}</h3>
                <p>${benefit.description}</p>
            </div>
        `).join('');

        this.benefitsContainer.innerHTML = `
            <h2>Perché Sceglierci</h2>
            <div class="benefits-grid">${benefitsHTML}</div>
        `;
    }

    renderFAQ() {
        const faqHTML = this.config.faq.map((item, index) => `
            <div class="faq-item" data-index="${index}">
                <h3 class="faq-question">${item.question}</h3>
                <p class="faq-answer">${item.answer}</p>
            </div>
        `).join('');

        this.faqContainer.innerHTML = `
            <h2>Domande Frequenti</h2>
            <div class="faq-list">${faqHTML}</div>
        `;
    }

    render() {
        this.renderBenefits();
        this.renderFAQ();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const config = {
        benefits: [/* configurazione benefici */],
        faq: [/* configurazione FAQ */]
    };
    const landing = new RestaurantLanding(config);
    landing.render();
});