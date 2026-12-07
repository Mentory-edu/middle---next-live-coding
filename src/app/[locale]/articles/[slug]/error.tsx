'use client'

import Link from "next/link";

export default function articleError({retry, reset, error}: {retry: () => void, reset: () => void, error: Error}) {
    return (
        <div>
            <h1>Ошибка при загрузке статьи</h1>
            <p>Произошла ошибка при загрузке статьи. Пожалуйста, попробуйте снова.</p>
            <div>
                <code>
                    <pre>{JSON.stringify(error, null, 2)}</pre>
                </code>
            </div>
            <button onClick={retry}>Повторить</button>
            <button onClick={reset}>Сбросить</button>
            <Link href="/articles">Назад к списку статей</Link>
        </div>
    )
}