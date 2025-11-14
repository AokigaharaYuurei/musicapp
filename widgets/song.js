"use client";

import Image from "next/image";
import like from "../public/heart.svg";
import { Duration, Title, Artist, Cover } from "../shared/ui";
import secondsToMMSS from "@/app/utils/secondsToMMSS";
import { useContext } from "react";
import { AudioContext } from "@/app/context/audioContext";
import { useState } from "react";

export const Song = (track) => {
const { id, preview, title, artists, duration } = track;
const { currentTrack, isPlaying, handleToggleAudio } = useContext(AudioContext);

const [like, setLike] = useState(false);

const formatedDuration = secondsToMMSS(duration);
const isCurrentTrack = currentTrack?.id === id;

const handleChangeColor = () =>{
  if(like){
    setLike(false)
  }
  else{
    setLike(true)
  }
}

return (
    <div
     className="bg-[#F1F1F1] rounded-[10px] flex justify-between items-center w-full py-2.5 px-4 hover:cursor-pointer"
    >
     <div className="flex gap-3">
        <div>
         <Cover src={preview} />
        </div>
        <div className="flex flex-col">
         <div>
            <Title children={title} />
         </div>
         <div>
            <Artist children={artists} />
         </div>
        </div>
     </div>
     <div className="flex justify-between gap-2.5 items-center">
        <div onClick={()=>handleChangeColor()}>
          <i className="bi bi-heart-fill">
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill={like ? "red":"gray"} className="bi bi-heart-fill" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
            </svg>
          </i>
        </div>
        <Duration children={formatedDuration} />
        <div onClick={() => handleToggleAudio(track)}>
            {isCurrentTrack && isPlaying ? (
         <i className="bi bi-pause-fill">
            <svg
             xmlns="http://www.w3.org/2000/svg"
             width="32"
             height="32"
             fill="currentColor"
             className="bi bi-pause-fill"
             viewBox="0 0 16 16"
            >
             <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5m5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5" />
            </svg>
         </i>
        ) : (
         <i className="bi bi-play-fill">
            <svg
             xmlns="http://www.w3.org/2000/svg"
             width="32"
             height="32"
             fill="currentColor"
             className="bi bi-play-fill"
             viewBox="0 0 16 16"
            >
             <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393" />
            </svg>
         </i>
        )}
        </div>
     </div>
    </div>
);
};