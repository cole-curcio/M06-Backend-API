addEventListener("DOMContentLoaded", async function(){
    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')
    console.log(songID)

    const response = await fetch("http://localhost:3000/api/songs" + songID)
    const song = await response.json()
    console.log(song)

    let heading = ""
    heading += `${song.title}`
    document.querySelector("h1").innerHTML = heading

    let html = ""
    html += `
    <h3>Artist: ${song.artist} </h3>
    <p>Popularity: ${song.popularity} </p>
    <p>Release Date: ${song.releaseDate.substring(0,10)} </p>
    <p>Genre: ${song.genre} </p>
    <a href="details.html?id=${songID}">Edit Song </a>
    `

    document.querySelector("div").innerHTML = html
})