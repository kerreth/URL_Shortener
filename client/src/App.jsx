import { useState } from 'react'
import './App.css';
import { Routes, Route } from "react-router";
import HomePage from './pages/HomePage';
import ResultPage from './pages/ResultPage';


function App() {

  const [shortUrl, setShortUrl] = useState('');
  const [longUrl, setLongUrl] = useState('');

  function setUrls(short, long) {
    setShortUrl(short);
    setLongUrl(long);
  }

  return (
      <>
        <header className="page_header">
          <a href="#"><h1>URL Lühendaja</h1></a>
          <nav className="nav_list">
            <ul className = "nav_links">
              <li><a href="#">Klikkide edetabel</a></li>
              <li><a href="#">Vaata mitu klikki lingil on</a></li>
              <li><a href="#">Muuda link tagasi</a></li>
              <li><a href="#">Teata ebasobivast lingist</a></li>
            </ul>
          </nav>
        </header>

        <main className="main_content">
          <Routes>
            <Route path="/" element={<HomePage onShorten={ setUrls }/>} />  {"Anname HomePage-le kaasa setteri, et ta muudaks siin state-i, sest vaja hiljem lingid kaasa anda url-ile"}
            <Route path="/result" element={<ResultPage shortUrl = {shortUrl} longUrl = {longUrl}/>} />
          </Routes>
        </main>

        <footer className="page_footer">
          <p>2026</p>
        </footer>

      </>
  )
}

export default App
