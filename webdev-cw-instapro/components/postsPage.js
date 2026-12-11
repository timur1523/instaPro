import { header } from "./header.js";
import { formatDistanceToNow } from "https://cdn.jsdelivr.net/npm/date-fns@4/+esm";
import { ru } from "https://cdn.jsdelivr.net/npm/date-fns@4/locale/ru/+esm";
import { render } from "../index.js";
import { dislikePost, likePost } from "../api.js";

export function postsPage(posts) {
  const mainPage = document.querySelector("#app");
  console.log(posts);
  const renderPosts = posts
    .map(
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
    )
    .join("");
  mainPage.innerHTML = `
    <div class="page-container">
                <div class="header-container"></div>
                <ul class="posts">
                ${renderPosts}
                </ul>
          </div>`;
  header();
  const divUserPage = document.querySelectorAll(".post-header");
  divUserPage.forEach((item) => {
    item.addEventListener("click", () => {
      console.log(1);
      render("userPostPage", item.dataset.userId);
    });
  });

  const likeButton = document.querySelectorAll('.like-button');
  likeButton.forEach((button) => {
    button.addEventListener('click', () => {
      const postId = button.dataset.postId
      const post = posts.find((post) => post.id === postId)
      console.log(post);
      if (!post.isLiked) {
        likePost(postId)
      } else {
        dislikePost(postId)
      }
      post.isLiked = !post.isLiked
      button.querySelector('img').src = `./assets/images/like${post.isLiked ? "" : "-not"}-active.svg`
      const countLikes = +button.nextElementSibling.querySelector('strong').textContent
      button.nextElementSibling.innerHTML = `Нравится: <strong>${post.isLiked ? countLikes + 1 : countLikes - 1}</strong>`
    })
  })

}
