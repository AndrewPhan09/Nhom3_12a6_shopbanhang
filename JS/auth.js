(function () {
  const scriptSrc = document.currentScript ? document.currentScript.src : location.href;
  const root = new URL("../", scriptSrc);
  const avatarURL = new URL("Assets/Avatar.jpg", root).href;
  const loginURL = new URL("HTML/LoginRegister.html", root).href;

  const isLoggedIn = () => {
    try { return localStorage.getItem("loggedIn") === "true"; } catch (err) { return false; }
  };

  const updateNavbar = () => {
    const navbarLinks = document.querySelector("#navbar-links");
    if (!navbarLinks) return;

    if (isLoggedIn()) {
      navbarLinks.innerHTML = `
        <div class="dropdown">
          <img class="navbar-avatar" src="${avatarURL}" alt="User Avatar" id="navbarAvatar" data-bs-toggle="dropdown" aria-expanded="false" />
          <ul class="dropdown-menu dropdown-menu-end mt-2" aria-labelledby="navbarAvatar">
            <li><button class="dropdown-item link-danger" onclick="handleSignOut()">Đăng xuất</button></li>
          </ul>
        </div>
      `;
    } else {
      navbarLinks.innerHTML = `
        <a href="${loginURL}">
          <i class="fa-solid fa-user" id="users"></i>
        </a>
      `;
    }
  };

  window.handleSignOut = () => {
    try { localStorage.removeItem("loggedIn"); } catch (err) {}
    updateNavbar();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", updateNavbar);
  } else {
    updateNavbar();
  }
})();
