import { useNavigate } from 'react-router';
import './ShortenForm.css';
import { useState } from 'react'

export default function ShortenForm({ onShorten }) {
    const [url, setUrl] = useState('');
    const navigate = useNavigate();

    function handleSubmit(e) {  // Testimiseks https://www.testlink.com
        e.preventDefault() // Vajalik, et terve leht ei reloadiks peale 'lühenda' nupu vajutamist
        console.log("submitted", url)
        onShorten(generateRandomUrl(), url);
        console.log(url)
        setUrl('')
        navigate('/result')
    }

    function generateRandomUrl() {
        return "anfansfown";
    }

    return (
        <section className="link_box">
            <h2>Sisesta link mida lühendada</h2>
            <form className="urlForm" onSubmit={handleSubmit}>
              <input type='url' required className="urlInput" value={url} onChange={(e) => setUrl(e.target.value)}/> {/*e.target.value annab meile inputi hetkeväärtuse*/}
              <button className="urlFormSubmit" type="submit">Lühenda</button>
            </form>
        </section>
    )
}