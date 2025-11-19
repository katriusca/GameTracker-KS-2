// 🌿 app.js — lógica principal del frontend de GameTracker

document.addEventListener("DOMContentLoaded", () => {
  let usuarioActual = null;
  let juegosJugados = [];
  let reseñas = JSON.parse(localStorage.getItem("reseñas")) || [];
  let juegosSimulados = JSON.parse(localStorage.getItem("juegos")) || [
    { titulo:"Minecraft Classic", descripcion:"Construye mundos infinitos.", imagen:"img/minecraft.jpg", url:"https://classic.minecraft.net/" },
    { titulo:"Fortnite", descripcion:"Batallas épicas.", imagen:"img/fortnite.jpg", url:"https://www.epicgames.com/fortnite" },
    { titulo:"Among Us", descripcion:"Descubre al impostor.", imagen:"img/amongus.jpg", url:"https://innersloth.com/gameAmongUs.php" },
    { titulo:"Zelda: Breath of the Wild", descripcion:"Explora Hyrule.", imagen:"img/zelda.jpg", url:"https://www.zelda.com/breath-of-the-wild/" },
    { titulo:"Tetris", descripcion:"Puzzle clásico.", imagen:"img/tetris.jpg", url:"https://tetris.com/play-tetris" },
    { titulo:"Pac-Man", descripcion:"Come puntos y evita fantasmas.", imagen:"img/pacman.jpg", url:"https://www.google.com/search?q=pacman+play" },
    { titulo:"Super Mario Bros", descripcion:"El clásico de Nintendo.", imagen:"img/mario.jpg", url:"https://www.nintendo.com/nes-classics/" },
    { titulo:"League of Legends", descripcion:"Estrategia en equipo.", imagen:"img/lol.jpg", url:"https://www.leagueoflegends.com/" },
    { titulo:"Call of Duty: Warzone", descripcion:"Combates intensos.", imagen:"img/warzone.jpg", url:"https://www.callofduty.com/warzone" },
    { titulo:"Roblox", descripcion:"Crea y juega mundos.", imagen:"img/roblox.jpg", url:"https://www.roblox.com/" }
  ];

  // ELEMENTOS
  const hero = document.querySelector(".hero");
  const galeria = document.getElementById("galeria");
  const juegosGrid = document.querySelector(".juegos-grid");
  const buscador = document.querySelector(".buscador");
  const btnLogin = document.getElementById("btnLogin");
  const btnLoginHero = document.getElementById("btnLoginHero");
  const btnRegister = document.getElementById("btnRegister");
  const btnRegisterHero = document.getElementById("btnRegisterHero");
  const logoutBtn = document.getElementById("logoutBtn");
  const reseñasBtn = document.getElementById("reseñasBtn");
  const modal = document.getElementById("authModal");
  const modalTitle = document.getElementById("modalTitle");
  const closeModal = document.getElementById("closeModal");
  const emailGroup = document.getElementById("emailGroup");
  const authSubmit = document.getElementById("authSubmit");
  const perfilModal = document.getElementById("perfilModal");
  const perfilBtn = document.getElementById("perfilBtn");
  const closePerfil = document.getElementById("closePerfil");
  const listaJuegos = document.getElementById("listaJuegos");
  const nivelProgreso = document.getElementById("nivelProgreso");
  const nivelTexto = document.getElementById("nivelTexto");
  const perfilTitulo = document.getElementById("perfilTitulo");
  const reseñasModal = document.getElementById("reseñasModal");
  const reseñasLista = document.getElementById("reseñasLista");
  const closeReseñas = document.getElementById("closeReseñas");
  const reseñaForm = document.getElementById("reseñaForm");
  const agregarJuegoBtn = document.getElementById("agregarJuegoBtn");
  const agregarJuegoModal = document.getElementById("agregarJuegoModal");
  const closeAgregarJuego = document.getElementById("closeAgregarJuego");
  const agregarJuegoForm = document.getElementById("agregarJuegoForm");

  // UI centralizada
  function setUIForAuth(isAuth) {
    if (isAuth) {
      hero.classList.add("hidden");
      galeria.classList.remove("hidden");
      perfilBtn.classList.remove("hidden");
      logoutBtn.classList.remove("hidden");
    } else {
      galeria.classList.add("hidden");
      hero.classList.remove("hidden");
      perfilBtn.classList.add("hidden");
      logoutBtn.classList.add("hidden");
    }
  }

  // Estado inicial
  const usuarioGuardado = localStorage.getItem("usuario");
  if (usuarioGuardado) {
    usuarioActual = JSON.parse(usuarioGuardado);
    const guardados = localStorage.getItem(`juegosJugados_${usuarioActual.username}`);
    juegosJugados = guardados ? JSON.parse(guardados) : [];
    setUIForAuth(true);
  } else {
    setUIForAuth(false);
  }

  mostrarJuegos(juegosSimulados);

  // Mostrar juegos
  function mostrarJuegos(juegos) {
    juegosGrid.innerHTML = "";
    juegos.forEach(juego => {
      const div = document.createElement("div");
      div.classList.add("juego");
      div.innerHTML = `
        <img src="${juego.imagen}" alt="${juego.titulo}">
        <h3>${juego.titulo}</h3>
        <p>${juego.descripcion}</p>
        <button class="oval jugar-btn">Jugar</button>
      `;
      div.querySelector(".jugar-btn").addEventListener("click", () => {
        if (usuarioActual) {
          registrarJuego(juego.titulo);
          window.open(juego.url, "_blank");
        } else {
          alert("Debes iniciar sesión para jugar.");
        }
      });
      juegosGrid.appendChild(div);
    });
  }

  // Buscador
  buscador.addEventListener("input", (e) => {
    const texto = e.target.value.toLowerCase();
    const filtrados = juegosSimulados.filter(j => j.titulo.toLowerCase().includes(texto));
    mostrarJuegos(filtrados);
  });

  // Modal login/register
  function abrirModal(tipo) {
    modalTitle.textContent = tipo === "login" ? "Iniciar Sesión" : "Registrarse";
    emailGroup.classList.toggle("hidden", tipo === "login");
    authSubmit.textContent = tipo === "login" ? "Entrar" : "Crear cuenta";
    modal.classList.remove("hidden");
  }
  [btnLogin, btnLoginHero].forEach(b => b.addEventListener("click", () => abrirModal("login")));
  [btnRegister, btnRegisterHero].forEach(b => b.addEventListener("click", () => abrirModal("register")));
  closeModal.addEventListener("click", () => modal.classList.add("hidden"));

  // Autenticación
  authSubmit.addEventListener("click", () => {
    const username = document.getElementById("usernameInput").value;
    const password = document.getElementById("passwordInput").value;
    const email = document.getElementById("emailInput").value;
    const isRegister = !emailGroup.classList.contains("hidden");

    if (!username || !password || (isRegister && !email)) return alert("Completa todos los campos.");

    usuarioActual = { username, nivel: 1 };
    const guardados = localStorage.getItem(`juegosJugados_${usuarioActual.username}`);
    juegosJugados = guardados ? JSON.parse(guardados) : [];
    localStorage.setItem("usuario", JSON.stringify(usuarioActual));

    hero.classList.add("fade-out");
    setTimeout(() => {
      setUIForAuth(true);
    }, 1000);

    modal.classList.add("hidden");
    alert(`🎮 Bienvenido, ${username}!`);
  });

  // Logout
  logoutBtn.addEventListener("click", () => {
    usuarioActual = null;
    localStorage.removeItem("usuario");
    setUIForAuth(false);
    alert("👋 Sesión cerrada con éxito.");
  });

  // PERFIL
  perfilBtn.addEventListener("click", () => {
    if (!usuarioActual) return alert("Inicia sesión primero.");
    perfilTitulo.textContent = `¡Hola, ${usuarioActual.username}! 👋`;

    listaJuegos.innerHTML = juegosJugados.length
      ? juegosJugados.map(j => `
          <li>
            ${j.titulo} -
            <input type="number" value="${j.horas || 0}" min="0" class="horas-input" data-titulo="${j.titulo}"> horas
          </li>
        `).join("")
      : "<li>Aún no has jugado nada.</li>";

    document.querySelectorAll(".horas-input").forEach(input => {
      input.addEventListener("change", (e) => {
        const titulo = e.target.dataset.titulo;
        const horas = parseInt(e.target.value) || 0;
        const juego = juegosJugados.find(j => j.titulo === titulo);
                if (juego) juego.horas = horas;
        localStorage.setItem(`juegosJugados_${usuarioActual.username}`, JSON.stringify(juegosJugados));
        actualizarNivel();
      });
    });

    actualizarNivel();
    perfilModal.classList.remove("hidden");
  });

  // Cerrar perfil con la X
  closePerfil.addEventListener("click", () => {
    perfilModal.classList.add("hidden");
  });

  // Cerrar perfil haciendo clic fuera del modal
  window.addEventListener("click", (e) => {
    if (e.target === perfilModal) {
      perfilModal.classList.add("hidden");
    }
  });

  // Registrar juego jugado
  function registrarJuego(titulo) {
    let juego = juegosJugados.find(j => j.titulo === titulo);
    if (!juego) {
      juegosJugados.push({ titulo, horas: 0 });
    }
    localStorage.setItem(`juegosJugados_${usuarioActual.username}`, JSON.stringify(juegosJugados));
    actualizarNivel();
  }

  // Actualizar nivel y progreso
  function actualizarNivel() {
    // Progreso por cantidad de juegos (5 juegos = 100%)
    const progreso = Math.min((juegosJugados.length / 5) * 100, 100);
    nivelProgreso.style.width = progreso + "%";

    const nivel = Math.max(1, Math.ceil(progreso / 20));
    const nombres = ["Novato 🎯", "Explorador 🧭", "Competidor ⚔️", "Experto 🧠", "Leyenda 🌟"];
    nivelTexto.textContent = `Nivel ${nivel} - ${nombres[nivel - 1]}`;

    // atributo para colores dinámicos en CSS
    nivelProgreso.setAttribute("data-nivel", String(nivel));
  }
  // RESEÑAS
  reseñasBtn.addEventListener("click", () => {
    reseñasLista.innerHTML = reseñas.length
      ? reseñas.map((r, i) => `
          <div class="reseña-item">
            <strong>${r.juego}</strong>
            <div class="estrellas">${"⭐".repeat(r.estrellas)}</div>
            <p>${r.comentario}</p>
            <button class="eliminar-reseña" data-index="${i}">Eliminar</button>
          </div>
        `).join("")
      : "<p>No hay reseñas aún.</p>";

    document.querySelectorAll(".eliminar-reseña").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const index = parseInt(e.target.dataset.index);
        reseñas.splice(index, 1);
        localStorage.setItem("reseñas", JSON.stringify(reseñas));
        reseñasBtn.click(); // refrescar lista
      });
    });

    reseñasModal.classList.remove("hidden");
  });

  // Cerrar reseñas con la X
  closeReseñas.addEventListener("click", () => {
    reseñasModal.classList.add("hidden");
  });

  // Formulario de reseñas
  reseñaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const juego = document.getElementById("juegoSelect").value;
    const estrellas = parseInt(document.getElementById("estrellasInput").value);
    const comentario = document.getElementById("comentarioInput").value;

    if (!juego || !estrellas || !comentario) return alert("Completa todos los campos.");
    if (estrellas < 1 || estrellas > 5) return alert("Las estrellas deben ser de 1 a 5.");

    reseñas.push({ juego, estrellas, comentario });
    localStorage.setItem("reseñas", JSON.stringify(reseñas));
    alert("⭐ Reseña agregada con éxito!");
    reseñaForm.reset();
  });
  // AGREGAR JUEGO
  agregarJuegoBtn.addEventListener("click", () => {
    agregarJuegoModal.classList.remove("hidden");
  });

  // Cerrar modal de agregar juego
  closeAgregarJuego.addEventListener("click", () => {
    agregarJuegoModal.classList.add("hidden");
  });

  // Formulario para agregar juego
  agregarJuegoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const titulo = document.getElementById("nuevoTitulo").value.trim();
    const descripcion = document.getElementById("nuevoDescripcion").value.trim();
    const imagen = document.getElementById("nuevoImagen").value.trim();
    const url = document.getElementById("nuevoUrl").value.trim();

    if (!titulo || !descripcion || !imagen || !url) return alert("Completa todos los campos.");

    const nuevoJuego = { titulo, descripcion, imagen, url };
    juegosSimulados.push(nuevoJuego);
    localStorage.setItem("juegos", JSON.stringify(juegosSimulados));
    mostrarJuegos(juegosSimulados);

    alert("🎮 Juego agregado con éxito!");
    agregarJuegoForm.reset();
    agregarJuegoModal.classList.add("hidden");
  });
});
