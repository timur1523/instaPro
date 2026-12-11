import { render } from "../index.js";

export function header() {
  const header = document.querySelector(".header-container");
  const user = localStorage.getItem('token');
  header.innerHTML = `<div class="page-header">
      <h1 class="logo">instapro</h1>
      ${user? `<button class="header-button add-or-login-button">
      <div title="Добавить пост" class="add-post-sign"></div>
      </button>` : ''}
      ${user? `<button class="header-button logout-button">
      Выйти в окно
      </button>` : `<button class="header-button add-or-login-button">
      Войти
      </button>`}
  </div>`;
  const authButton = document.querySelector('.add-or-login-button');
  const sign = authButton.querySelector('.add-post-sign')
  authButton?.addEventListener('click', () => {
    if(sign) {
      render('addPostPage')
    } else {
      render('authPage')
    }
  })
  const logoButton = document.querySelector('.logo');
  logoButton.addEventListener('click', () => {
    render('postsPage')
  })
   
  const logoutButton = document.querySelector('.logout-button');
  logoutButton?.addEventListener('click', () => {
    localStorage.removeItem('token')
    render('postsPage')
  })
}


