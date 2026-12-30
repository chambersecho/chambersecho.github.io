import { useEffect } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loadeK
import { Carousel } from 'react-responsive-carousel';
import './MaindScarf.css';
import scarf_01 from '../assets/images/MaindScarf/01.jpg';
import scarf_02 from '../assets/images/MaindScarf/02.jpg';
import scarf_03 from '../assets/images/MaindScarf/03.jpg';
import scarf_05 from '../assets/images/MaindScarf/05.jpg';
import scarf_06 from '../assets/images/MaindScarf/06.jpg';
import scarf_07 from '../assets/images/MaindScarf/07.jpg';
import scarf_08 from '../assets/images/MaindScarf/08.jpg';

export const MaindScarf = () => {
    useEffect(() => {
        document.title = 'MY AD IS NO AD - Scarf';
      }, []);
    return (
      <main className="maindScarf">
        <div className='title'>MY AD IS NO AD - Scarf</div>
        <div className='link'>( <span className="text">Wool Scarf / Making of )</span></div>
        {/* <iframe title="vimeo-player" src="https://player.vimeo.com/video/1258555490?h=be0857b937" width="100%" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"></iframe> */}
        <div style={{ padding: '56.25% 0 0 0', position: 'relative' }}>
          <iframe
            src="https://player.vimeo.com/video/1258555490?h=be0857b937"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
            }}
            title="Wool Scarf / Making of"
          />
        </div>
        <br />
        <br />
        <Carousel swipeable={false} animationHandler={"fade"} thumbWidth={120} showIndicators={false}>
            <div>
              <img alt='' src={scarf_01}></img>
            </div>
            <div>
              <img alt='' src={scarf_02}></img>
            </div>
            <div>
              <img alt='' src={scarf_03}></img>
            </div>
            <div>
              <img alt='' src={scarf_06}></img>
            </div>
            <div>
              <img alt='' src={scarf_07}></img>
            </div>
            <div>
              <img alt='' src={scarf_08}></img>
            </div>
            <div>
              <img alt='' src={scarf_05}></img>
            </div>
        </Carousel>

        <p>NOTE</p><br/>
        "havn't stitched anything for a while, <br/>
        and working on so many things at the same time.<br/>
        but I have to keep challenging myself with a new mediums<br/>
        or my brain just doesn't feel right...<br/>
        I feel guility and uncomfortable sometimes<br/>
        when I am not learning something newn<br/><br/>
        you know how it is, if you are a woman, <br/>
        people just want you to stay the same forever = boring<br/><br/>
        Anyway, Happy New Year!<br/>
        I'll be thankful if you don't contact me <br/>
        for underpaid or exploitative gigs in 2027<br/>
        Love Ya!<br/>
        Dec 30 2026 - Yin"
      </main>
    )
  
}