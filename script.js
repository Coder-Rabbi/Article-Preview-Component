const shareButton = document.querySelector(".share_toggle-btn");
const articleContent = document.querySelector(".article-content");

shareButton.addEventListener("click", () => {
    articleContent.classList.toggle("show_share-list");
})