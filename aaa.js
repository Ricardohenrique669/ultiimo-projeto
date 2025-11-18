function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    // Se modo escuro ativado → desativa alto contraste
    if (document.body.classList.contains("dark-mode")) {
        document.body.classList.remove("high-contrast");
    }
}


// -------------------------------
// ALTO CONTRASTE
// -------------------------------
function toggleContrast() {
    document.body.classList.toggle("high-contrast");

    // Se alto contraste ativado → desativa modo escuro
    if (document.body.classList.contains("high-contrast")) {
        document.body.classList.remove("dark-mode");
    }
}


// -------------------------------
// MENU MOBILE ACESSÍVEL
// -------------------------------
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("show");

    // Atualiza atributo de acessibilidade
    menuToggle.setAttribute("aria-expanded", isOpen);
});


// -------------------------------
// SPA — CARREGAR PÁGINAS INTERNAS
// -------------------------------

// Conteúdo da SPA
const pages = {
    inicio: `
        <section>
            <h1>Bem-vindo à Minha Organização</h1>
            <p>Navegação acessível e interface inclusiva.</p>
        </section>
    `,
    projetos: `
        <section>
            <h1>Projetos Sociais</h1>
            <p>Aqui ficam os projetos e ações da organização.</p>
        </section>
    `,
    cadastro: `
        <section>
            <h1>Cadastro de Voluntários</h1>
            <p>Preencha o formulário e participe.</p>
        </section>
    `
};

// SPA Loader
function loadPage() {
    const hash = window.location.hash.replace("#", "") || "inicio";
    const pageContent = pages[hash] || "<h2>Página não encontrada.</h2>";

    const app = document.getElementById("app");
    app.innerHTML = pageContent;

    // Move o foco para o início do conteúdo carregado
    app.focus();

    // Atualiza destaque no menu
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + hash);
    });
}

