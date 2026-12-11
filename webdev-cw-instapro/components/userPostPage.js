import { header } from "./header.js";
import { formatDistanceToNow } from 'https://cdn.jsdelivr.net/npm/date-fns@4/+esm';
import { ru } from 'https://cdn.jsdelivr.net/npm/date-fns@4/locale/ru/+esm';


export function userPostPage(posts) {
  const app = document.querySelector("#app");
  const renderPost = posts.map(
    (item) => `<li class="post">
              
              <div class="post-header" data-user-id=${item.user.id}>
                    <img src=${item.user.imageUrl} class="post-header__user-image">
                    <p class="post-header__user-name">${item.user.name}</p>
                </div>
                <div class="post-image-container">
                  <img class="post-image" src=${item.imageUrl}>
                </div>
                <div class="post-likes">
                  <button data-post-id=${item.id} class="like-button">
                    <img src="./assets/images/like${item.isLiked ? "" : "-not"}-active.svg">
                  </button>
                  <p class="post-likes-text">
                    Нравится: <strong>${item.likes.length}</strong> 
                  </p>
                </div>
                <p class="post-text">
                  <span class="user-name">${item.user.name}</span>
                  ${item.description}
                </p>
                <p class="post-date">
                  ${formatDistanceToNow(item.createdAt, { locale: ru })} в зад
                </p>
              </li>`,
  ).join('');
  app.innerHTML = `<div class="page-container">
                              <div class="header-container"></div>
                              <ul class="posts">
                              ${renderPost}
                              </ul>
                        </div>`;
  header();
}
