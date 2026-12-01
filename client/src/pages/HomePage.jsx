import ShortenForm from '.././components/ShortenForm'



export default function HomePage({ onShorten }) {
    return (
        <>
            <ShortenForm onShorten={onShorten}/>
            <section className="overview">

            </section>
        </>
    )
}