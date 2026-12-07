addEventListener("DOMContentLoaded", async function(){
    document.querySelector("#updateBtn").addEventListener("click", updateSong)

    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')
    console.log(songID)

    const response = await fetch("http://localhost:3000/api/songs/" + songID)
    if(response.ok){
        let song = await response.json()
        console.log(song)

        document.querySelector("#title").value = song.title
        document.querySelector("#artist").value = song.artist
        document.querySelector("#released").value = song.releaseDate.subsring(0,10)
        document.querySelector("#popularity").value = song.popularity
        document.querySelector("#genre").value = song.genre
        document.querySelector("#song-header").innerHTML = `${song.title} by ${song.artist}`
    }
})

async function updateSong() {

    const urlparam = new URLSearchParams(window.location.search)
    const songID = urlparam.get('id')

    const song = {
        _id: songID,
        title: document.querySelector("#title").value,
        artist: document.querySelector("#artist").value,
        releaseDate: document.querySelector("#released").value,
        popularity: document.querySelector("#popularity").value,
        genre: document.querySelector("#genre").value ? document.querySelector("#genre").value.split(",") : []
    }

    const response = await fetch("http://localhost:3000/api/songs/" + songID,{
        method: "PUT",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(song)
    })

    if(response.ok){
        alert("Updated Song")

        window.location.href = "/index.html"
    }

    else{
        document.querySelector("error").innerHTML = "Cannot update song"
    }
}