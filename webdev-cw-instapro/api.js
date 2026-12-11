const baseURL = "https://wedev-api.sky.pro/api/v1/prod/instapro";
export async function getPosts() {
  try {
    const response = await fetch(baseURL);
    const body = await response.json();
    return body;
  } catch (error) {
    alert("Ошибка в сервере");
  }
}

export async function authorisation(login, password) {
  try {
    const res = await fetch("https://wedev-api.sky.pro/api/user/login", {
      method: "POST",
      body: JSON.stringify({ login, password }),
    });
    const body = await res.json();
    return body;
  } catch (error) {
    alert("Неверный логин или пароль");
  }
}

export async function addPost(imageUrl, description) {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Сперва авторизуйтесь");
    }
    await fetch(baseURL, {
      method: "POST",
      body: JSON.stringify({ imageUrl, description }),
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    alert(error.message);
  }
}

export async function likePost(id) {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Сперва авторизуйтесь");
    }
    await fetch(`${baseURL}/${id}/like`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    alert(error.message);
  }
}

export async function dislikePost(id) {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("Сперва авторизуйтесь");
    }
    await fetch(`${baseURL}/${id}/dislike`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (error) {
    alert(error.message);
  }
}

export function postImage(file) {
  const data = new FormData();
  data.append("file", file);

  return fetch("https://wedev-api.sky.pro/api/upload/image", {
    method: "POST",
    body: data,
  }).then((response) => {
    return response.json();
  });
}

export async function getUserPost(id) {
  try {
    const response = await fetch(`${baseURL}/user-posts/${id}`);
    const body = await response.json();
    return body;
  } catch (error) {
    alert("Ошибка в сервере");
  }
}
