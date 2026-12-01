import './ShortenedCard.css';

export default function ShortenedCard({longUrl, shortUrl}) {
    
    return (
        <section className="shortenedLinkBox">
            <h2>Sinu lühendatud link!</h2>
            <article className = "shortenedLinkArticle">
                <p>Lühike link: {shortUrl}</p>
                <p>Esialgne link: {longUrl}</p>
            </article>
        </section>
    )
}