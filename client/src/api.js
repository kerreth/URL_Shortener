export async function shortenUrl(longUrl) {
    const response = await fetch("http://localhost:3000/api/shorten" , {
        method: 'POST',
        headers: { 'Content-Type': 'application/json'},
        body: JSON.stringify({ url: longUrl })
    });

    if (!response.ok) {
        throw new Error(`Could not shorten link: ${response.status}`)
    }

    const json = await response.json();

    return json;
}
