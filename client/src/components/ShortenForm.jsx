import { useNavigate } from 'react-router';
import './ShortenForm.css';
import { useState } from 'react'
import { shortenUrl } from '../api';

export default function ShortenForm({ onShorten }) {
    const [url, setUrl] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e) {  // Testimiseks https://www.testlink.com
        e.preventDefault() // Vajalik, et terve leht ei reloadiks peale 'lühenda' nupu vajutamist
        console.log("submitted", url)
        try {
            const data = await shortenUrl(url);
            onShorten(data.shortUrl, data.originalUrl);
            navigate('/result')
            setUrl('')
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <section className="link_box">
            <h2>Sisesta link mida lühendada</h2>
            <form className="urlForm" onSubmit={handleSubmit}>
              <input type='url' required className="urlInput" value={url} onChange={(e) => 
                {
                    setUrl(e.target.value)
                    setError('')
                }}/> {/*e.target.value annab meile inputi hetkeväärtuse*/}
              <button className="urlFormSubmit" type="submit">Lühenda</button>
            </form>
            {error  && <p>ERROR: {error}</p>}
        </section>
    )
}