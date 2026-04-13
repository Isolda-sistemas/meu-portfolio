const meusProjetos = [
    { titulo: "Sistema Contábil", desc: "Análise de dados fiscais." },
    { titulo: "E-commerce Beleza", desc: "Loja virtual de cosméticos." },
    { titulo: "Energia Solar", desc: "Monitoramento de inversores." }
];

const container = document.getElementById('lista-projetos');

meusProjetos.forEach(proj => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `<h3>${proj.titulo}</h3><p>${proj.desc}</p>`;
    container.appendChild(card);
});