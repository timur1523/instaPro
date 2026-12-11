import { addPost, postImage } from "../api.js";
import { render } from "../index.js";
import { header } from "./header.js";

export function addPostPage() {
  const app = document.querySelector("#app");
  app.innerHTML = `
    <div class="page-container">
      <div class="header-container"></div>
      <div class="form">
        <h3 class="form-title">Добавить пост</h3>
        <div class="form-inputs">
          <div class="upload-image-container">
  <div class="upload=image">
      
            <label class="file-upload-label secondary-button">
                <input type="file" class="file-upload-input" style="display:none">
                Выберите фото
            </label>
          
      
  </div>
</div>
          <label>
            Опишите фотографию:
            <textarea class="input textarea" rows="4"></textarea>
            </label>
            <button class="button" id="add-button">Добавить</button>
        </div>
      </div>
    </div>
    `;
  header();
  const inputImage = document.querySelector(".file-upload-input");
  let url
  inputImage.addEventListener("change", () => {
    postImage(inputImage.files[0]).then((data) => url = data.fileUrl)
  });
  const addPostButton = document.querySelector("#add-button");
  addPostButton.addEventListener("click", () => {
    addPost(url, document.querySelector('.textarea').value).then(() => render('postsPage'));
  });
}
