// Short built-in texts (buttons, hints, messages) in each site language.
// Page content comes from the editor; these are the texts that live in the code.
import { useLocale } from "../context/LocaleContext";

const UI_TEXT = {
    en: {
        scoreNeeded: "Score above 70% on either Colouring 1 or Colouring 2 to proceed further",
        invalidScore: "Invalid score data.",
        you: "You",
        fetchImagesFailed: "Failed to fetch approved images",
        forum: "Forum",
        createPost: "+ Create Post",
        cancel: "Cancel",
        title: "Title",
        postPlaceholder: "Your Post\nYour signature / nickname",
        selectImage: "Select Image",
        post: "Post",
        posting: "Posting...",
        comment: "Comment",
        loadPostsFailed: "Failed to load posts",
        needContent: "You must provide content or an image.",
        postSubmitted: "Post submitted for review!",
        createPostFailed: "Failed to create post",
        comments: "Comments",
        leaveComment: "Leave a Comment",
        commentPlaceholder: "Write your comment here...",
        postComment: "Post Comment",
        noComments: "No comments yet. Be the first to comment!",
        reply: "Reply",
        replyPlaceholder: "Reply to this comment...",
        submitReply: "Submit Reply",
        replying: "Replying...",
        deleteComment: "Delete comment",
        deleteReply: "Delete reply",
        commentError: "Error submitting comment",
        replyError: "Error submitting reply",
        deleteError: "Error deleting comment",
        loading: "Loading...",
        error: "Error:",
        pageNotFound: "Page not found",
        notFound404: "404 - Not Found",
        noContent: "No content available",
    },
    ru: {
        scoreNeeded: "Чтобы продолжить, наберите более 70% в Раскрашивании 1 или Раскрашивании 2",
        invalidScore: "Некорректные данные о результате.",
        you: "Вы",
        fetchImagesFailed: "Не удалось загрузить одобренные изображения",
        forum: "Форум",
        createPost: "+ Создать публикацию",
        cancel: "Отмена",
        title: "Заголовок",
        postPlaceholder: "Ваша публикация\nВаша подпись / никнейм",
        selectImage: "Выберите изображение",
        post: "Опубликовать",
        posting: "Публикация...",
        comment: "Комментировать",
        loadPostsFailed: "Не удалось загрузить публикации",
        needContent: "Необходимо добавить текст или изображение.",
        postSubmitted: "Публикация отправлена на проверку!",
        createPostFailed: "Не удалось создать публикацию",
        comments: "Комментарии",
        leaveComment: "Оставить комментарий",
        commentPlaceholder: "Напишите ваш комментарий здесь...",
        postComment: "Отправить комментарий",
        noComments: "Комментариев пока нет. Будьте первым!",
        reply: "Ответить",
        replyPlaceholder: "Ответьте на этот комментарий...",
        submitReply: "Отправить ответ",
        replying: "Отправка ответа...",
        deleteComment: "Удалить комментарий",
        deleteReply: "Удалить ответ",
        commentError: "Ошибка при отправке комментария",
        replyError: "Ошибка при отправке ответа",
        deleteError: "Ошибка при удалении комментария",
        loading: "Загрузка...",
        error: "Ошибка:",
        pageNotFound: "Страница не найдена",
        notFound404: "404 - Страница не найдена",
        noContent: "Содержимое отсутствует",
    },
};

export function uiText(locale, key) {
    return (UI_TEXT[locale] && UI_TEXT[locale][key]) || UI_TEXT.en[key] || key;
}

// In English the server's own message is shown when there is one; other languages use the built-in text.
export function serverOr(locale, serverMessage, key) {
    return locale === "en" && serverMessage ? serverMessage : uiText(locale, key);
}

export function useUiText() {
    const { locale } = useLocale();
    return (key) => uiText(locale, key);
}
