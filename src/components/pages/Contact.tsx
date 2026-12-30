import { useEffect } from "react";
import './Contact.css';
import eyes2Gif from '../assets/images/Eyes2.gif';
import { Link } from "react-router-dom";

export const Contact = () => {
    useEffect(() => {
        document.title = 'Contact - Yin';
      }, []);
    return (
      <main className="contact">
        <div className="desc">
          <img alt='' src={eyes2Gif} className="eyes2Gif"></img>
          Hello, this is Yin. 
          <br/>
          Recently, I am exploring with frame-by-frame experimental animation, memento mori,
          and different medium like, wool/silk, woodblock, marble and limestone.
          Sometimes I enjoy shaping them into something they are not supposed to be.
          <div >
            <br/>
           Sometimes I am in US, sometimes UK / Europe, usually at places with birds or squirrels and nice water, 
           with people who know Bell Hooks is or those who understand the perversity in my work.
           <br/>
           <br/>
            Don't like AI generated anything,<br/>
            and I usually avoid or hide from people that carry a vibe of exploitation and misogynism. 
            <br/>
            <br/>
            Any inquiry of commission or rates:<br/>
            <Link className="earthyLink" to="">info@yinanthony.com</Link><br/>
            <Link className="roseLink" to="">Normally won't reply</Link><br/>if you are not an artist / musician / model / playwright<br/> 
            or independent bookshop that I admire / working with.<br/>
            <br/> 
            If you ever received little handmade gift from me<br/> 
            and want to say Thank You, 
            <br/>you could Venmo me <Link className="bewaterLink" to="https://account.venmo.com/u/yinanthony"> @ yinanthony </Link><br/>
            or pay me any amount on <Link className="snowyLink" to="https://profile.stripe.com/@yinanthony">Stripe </Link><br/>
            ( any shipment out of US, I'll use DHL and will provide tracking code. )
          </div>
        </div>

      </main>
    )
}
