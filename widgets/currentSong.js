import { Cover } from "../shared/ui"
import { Artist } from "../shared/ui"
import { Title } from "../shared/ui"
import pic from "../public/music.png"
import Image from "next/image"
import heart from "../public/heart.svg"
import sound from "../public/sound.svg"
import play from '../public/play.svg';
import prev from '../public/prev.svg';
import next from '../public/next.svg';
import { useContext } from "react";
import { AudioContext } from "@/app/context/audioContext";
import { useState } from "react";

export const CurrentSong = () =>{
    const { currentTrack, isPlaying, handleToggleAudio } = useContext(AudioContext);
    const { id, preview, title, artists, duration } = currentTrack;

    const [like, setLike] = useState(false);

    const handleChangeColor = () =>{
    if(like){
        setLike(false)
    }
    else{
        setLike(true)
    }
    }

    return(
        <div className="flex px-5 mb-[33px] py-3.5 bg-[#FFFFFF] w-full rounded-[13px] justify-between items-center">
            <div className="flex gap-5 flex-1">
                <Cover src={preview}/>
                <div className="flex flex-col">
                    <Title children={title}/>
                    <Artist children={artists} />
                </div>
            </div>
            
            <div className="flex gap-3 justify-center items-center flex-1">
                <i className="bi bi-skip-backward-fill cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-skip-backward-fill" viewBox="0 0 16 16">
                        <path d="M.5 3.5A.5.5 0 0 0 0 4v8a.5.5 0 0 0 1 0V8.753l6.267 3.636c.54.313 1.233-.066 1.233-.697v-2.94l6.267 3.636c.54.314 1.233-.065 1.233-.696V4.308c0-.63-.693-1.01-1.233-.696L8.5 7.248v-2.94c0-.63-.692-1.01-1.233-.696L1 7.248V4a.5.5 0 0 0-.5-.5"/>
                    </svg>
                </i>
                <div onClick={()=>handleToggleAudio(currentTrack)}>
                    {!isPlaying ? <i className="bi bi-play-fill cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" className="bi bi-play-fill" viewBox="0 0 16 16">
                        <path d="m11.596 8.697-6.363 3.692c-.54.313-1.233-.066-1.233-.697V4.308c0-.63.692-1.01 1.233-.696l6.363 3.692a.802.802 0 0 1 0 1.393"/>
                    </svg>
                </i>:
                <i className="bi bi-pause-fill cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" fill="currentColor" className="bi bi-pause-fill" viewBox="0 0 16 16">
                        <path d="M5.5 3.5A1.5 1.5 0 0 1 7 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5m5 0A1.5 1.5 0 0 1 12 5v6a1.5 1.5 0 0 1-3 0V5a1.5 1.5 0 0 1 1.5-1.5"/>
                    </svg>
                </i>}
                </div>
                <i className="bi bi-skip-forward-fill cursor-pointer">
                    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" className="bi bi-skip-forward-fill" viewBox="0 0 16 16">
                        <path d="M15.5 3.5a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-1 0V8.753l-6.267 3.636c-.54.313-1.233-.066-1.233-.697v-2.94l-6.267 3.636C.693 12.703 0 12.324 0 11.693V4.308c0-.63.693-1.01 1.233-.696L7.5 7.248v-2.94c0-.63.693-1.01 1.233-.696L15 7.248V4a.5.5 0 0 1 .5-.5"/>
                    </svg>
                </i>
            </div>
            
            <div className="flex gap-3 justify-end items-center flex-1">
                <div onClick={()=>handleChangeColor()}>
          <i className="bi bi-heart-fill">
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill={like ? "red":"gray"} className="bi bi-heart-fill" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
            </svg>
          </i>
        </div>
                <Image src={sound} alt="sound" />
            </div>
        </div>
    )
}