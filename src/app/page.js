'use client'

import { Logo } from "../../shared/ui";
import { Header } from "../../widgets/header";
import { Footer } from "../../widgets/footer";
import { Search } from "../../widgets/search";
import { CurrentSong } from "../../widgets/currentSong";
import { SongList } from "../../widgets/songList";
import { useState } from "react";
import tracksList from "./assets/tracksList";
import { AudioProvider } from "./context/audioContext";

const runSearch = (query) =>{
    if(!query){
        return tracksList;
    }

    const lowerCaseQuery = query.toLowerCase();

    return tracksList.filter((track) => 
    track.title.toLowerCase().includes(lowerCaseQuery) ||
    track.artists.toLowerCase().includes(lowerCaseQuery))
}

export default function Home() {
  const [tracks, setTracks] = useState(tracksList);

  const handleChange = (event) => {
            const foundTracks = runSearch(event.target.value);
            setTracks(foundTracks);
        };

  return (
    <AudioProvider>
    <div className="bg-[#B4B4B4] min-h-screen flex flex-col">
      <Header />
        <div className="flex flex-col justify-center 
        items-center mx-60 flex-1">
           <Search func={handleChange}/>
           <SongList songs={tracks}/>
           <CurrentSong />
        </div>
      <Footer/>
    </div>
    </AudioProvider>
  );
}
