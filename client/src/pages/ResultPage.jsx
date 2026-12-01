import ShortenedCard from '.././components/ShortenedCard'


export default function ResultPage({longUrl, shortUrl}) {
    console.log(longUrl, " ", shortUrl)
    return (
        <>
        <ShortenedCard longUrl={longUrl} shortUrl={shortUrl}/>
        </> 
    )
}