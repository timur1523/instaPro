import { authorisation } from "../api.js";
import { render } from "../index.js";
import { header } from "./header.js";

export function auth(){
  const app = document.querySelector('#app');
  app.innerHTML = `
  <div class="page-container">
          <div class="header-container">
</div>
          <div class="form">
              <h3 class="form-title">
                Вход в&nbsp;Instapro
                </h3>
              <div class="form-inputs">
    
                  
                  
                  <input type="text" id="login-input" class="input" placeholder="Логин">
                  <input type="password" id="password-input" class="input" placeholder="Пароль">
                  
                  <div class="form-error"></div>
                  
                  <button class="button" id="login-button">Войти</button>
              </div>
            
              <div class="form-footer">
                <p class="form-footer-title">
                  Нет аккаунта?
                  <button class="link-button" id="toggle-button">
                    Зарегистрироваться.
                  </button>
                </p> 
               
              </div>
          </div>
      </div>
  `
  header()
  const regButton = document.querySelector('.link-button');
  regButton.addEventListener('click', () => {
    render('regPage')
  })
  const authButton = document.querySelector('#login-button');
  const login = document.querySelector('#login-input');
  const password = document.querySelector('#password-input');
  authButton.addEventListener('click', () => {
    authorisation(login.value, password.value).then(({user}) => {
      console.log(user);
      console.log(user.token);
      localStorage.setItem('token', user.token)
      render('postsPage')
    })
  })

}
