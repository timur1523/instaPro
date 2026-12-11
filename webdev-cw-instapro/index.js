import { getPosts, getUserPost } from "./api.js";
import { addPostPage } from "./components/addPostPage.js";
import { auth } from "./components/auth.js";
import { postsPage } from "./components/postsPage.js";
import { registration } from "./components/regPage.js";
import { userPostPage } from "./components/userPostPage.js";

export function render(currentPage, userId) {
    if(currentPage === 'postsPage') {
        
        getPosts().then((body) => {
            console.log(body.posts);
            postsPage(body.posts)
        }).catch((error) => {
            alert(error)
        })
    } else if(currentPage === 'authPage') {
        auth()
    } else if(currentPage === 'regPage') {
        registration()
    } else if(currentPage === 'addPostPage') {
        addPostPage()
    } else if(currentPage === 'userPostPage') {
        getUserPost(userId).then((body) => {
            userPostPage(body.posts)
        }).catch((error) => {
            alert(error)
        })
    }

}
render('postsPage')

