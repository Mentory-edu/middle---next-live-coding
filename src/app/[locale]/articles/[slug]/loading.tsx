import { CopyIcon } from "@phosphor-icons/react/dist/ssr";

export default function LoadingArticle() {
    return (
        <div>
            <CopyIcon className="animate-spin size-20"  />
            <h1>Загрузка статьи...</h1>
            <p>Пожалуйста, подождите.</p>
        </div>
    )
}