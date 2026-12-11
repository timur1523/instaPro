import { render } from "../index.js";
import { header } from "./header.js";

export function registration() {
    const app = document.querySelector('#app');
    app.innerHTML = `
    <div class="page-container">
          <div class="header-container"></div>
          <div class="form">
              <h3 class="form-title">
                Регистрация в&nbsp;Instapro
                </h3>
              <div class="form-inputs">   
                      <div class="upload-image-container">
  <div class="upload=image">
      
            <label class="file-upload-label secondary-button">
                <input type="file" class="file-upload-input" style="display:none">
                Выберите фото
            </label>
  </div>
</div>
                      <input type="text" id="name-input" class="input" placeholder="Имя">
                  <input type="text" id="login-input" class="input" placeholder="Логин">
                  <input type="password" id="password-input" class="input" placeholder="Пароль">
                  <div class="form-error"></div>
                  <button class="button" id="login-button">Зарегистрироваться</button>
              </div>
              <div class="form-footer">
                <p class="form-footer-title">
                  Уже есть аккаунт?
                  <button class="link-button" id="toggle-button">
                    Войти.
                  </button>
                </p> 
              </div>
          </div>
      </div>
    `
    header()
    const linkButton = document.querySelector('.link-button');
    linkButton.addEventListener('click', () => {
        render('authPage')
    })
}