const pages = {
    inicio: `
        <section class="hero">
            <div class="hero-content">
                <h1>Bem-vindo aos Voluntários</h1>
                <p>Transformando vidas através da solidariedade.</p>
            </div>
        </section>

        <section class="content-section">
            <h2>Nossa Missão</h2>
            <p>Promover o apoio humanitário e conectar voluntários a oportunidades reais de impacto.</p>
        </section>
    `,

    projetos: `
        <section class="hero hero-projetos">
            <div class="hero-content">
                <h1>Projetos Sociais</h1>
                <p>Conheça nossas ações e como você pode fazer parte.</p>
            </div>
        </section>

        <section class="content-section">
            <h2>Nossos Projetos</h2>
            <ul>
                <li>Distribuição de alimentos</li>
                <li>Apoio educacional</li>
                <li>Ações de saúde comunitária</li>
                <li>Apoio administrativo</li>
            </ul>
        </section>
    `,

    cadastro: `
        <section class="hero hero-cadastro">
            <div class="hero-content">
                <h1>Cadastre-se como Voluntário</h1>
                <p>Junte-se a nós e transforme vidas.</p>
            </div>
        </section>

        <section class="signup-section">
            <h2>Cadastro de Voluntários</h2>

            <div class="success-message" id="successMessage" style="display:none;">
                ✅ Cadastro enviado com sucesso!
            </div>

            <form id="volunteerForm">
                <fieldset>
                    <legend>Dados Pessoais</legend>
                    <div class="form-group">
                        <label for="nome">Nome *</label>
                        <input type="text" id="nome" required>
                    </div>

                    <div class="form-group">
                        <label for="email">E-mail *</label>
                        <input type="email" id="email" required>
                    </div>

                    <div class="form-group">
                        <label for="telefone">Telefone *</label>
                        <input type="tel" id="telefone" required>
                    </div>
                </fieldset>

                <button type="submit" class="btn-primary">Enviar Cadastro</button>
            </form>
        </section>
    `
};


function loadPage() {
    const hash = location.hash.replace("#", "") || "inicio";
    const app = document.getElementById("app");

    app.innerHTML = pages[hash] || pages.inicio;

   
    if (hash === "cadastro") {
        const form = document.getElementById("volunteerForm");
        const msg = document.getElementById("successMessage");

        form?.addEventListener("submit", (e) => {
            e.preventDefault();
            msg.style.display = "block";
            form.reset();
        });
    }

    
    updateActiveLink(hash);
}


function updateActiveLink(active) {
    document.querySelectorAll("nav a").forEach(link => {
        const linkHash = link.getAttribute("href").replace("#", "");
        link.classList.toggle("active", linkHash === active);
    });
}


function toggleMenu() {
    document.getElementById("navMenu").classList.toggle("open");
}



window.addEventListener("load", loadPage);
window.addEventListener("hashchange", loadPage);

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    announce("Modo escuro alternado");
}

// Alternar alto contraste
function toggleContrast() {
    document.body.classList.toggle("high-contrast");
    announce("Modo alto contraste alternado");
}

// Anunciador para leitores de tela
function announce(msg) {
    const div = document.createElement("div");
    div.className = "sr-only";
    div.setAttribute("aria-live", "polite");
    div.textContent = msg;
    document.body.appendChild(div);

    setTimeout(() => div.remove(), 800);
}


const toggleButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#navMenu");

toggleButton.addEventListener("click", () => {
    const expanded = toggleButton.getAttribute("aria-expanded") === "true";
    toggleButton.setAttribute("aria-expanded", !expanded);
    navMenu.classList.toggle("show");

    announce("Menu " + (!expanded ? "aberto" : "fechado"));
});


const app = document.getElementById("app");

function loadPage(hash) {
    const page = hash.replace("#", "") || "inicio";

    const pages = {
        inicio: `
            <h1>Bem-vindo</h1>
            <p>Esta é uma SPA acessível com Dark Mode, Alto Contraste e Leitores de Tela.</p>
        `,
        projetos: `
            <h1>Nossos Projetos</h1>
            <p>Conheça nossas ações que mudam vidas.</p>
        `,
        cadastro: `
            <h1>Cadastro</h1>
            <p>Preencha o formulário para ser voluntário.</p>
        `
    };

    app.innerHTML = pages[page] || "<h1>Página não encontrada</h1>";
    app.focus();
    announce("Página " + page + " carregada");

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
const pa = {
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
}

window.addEventListener("hashchange", () => loadPage(location.hash));
loadPage(location.hash);

