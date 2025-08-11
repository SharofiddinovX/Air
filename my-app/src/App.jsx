import './App.css'
import { Card } from './Components/Card/Card'
import { Card3 } from './Components/Card3/Card3'
import { Card4 } from './Components/Card4/Card4'
import { Cardd } from './Components/Cardd/Cardd'
import { Fotr } from './Components/Footer/Fotr'
import { Mal } from './Components/Mal/Mal'
import { Navbar } from './Components/Navbar/Navbar'
import { Paragrf } from './Components/Paragrf/Paragrf'
import { TT } from './Components/tt/TT'
import { TTT } from './Components/ttt/TTT'

function App() {

  return (
    <>
    <Navbar/>
    <Paragrf/>
    <Card/>
    <div className="App">
      <Card img='./img/tez.png'/>
<Card Cardh5='Private Jet Charter' text='It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English. Many desktop publishing packages and web page editors'/>
    </div>
    <div className="App">
    <Card Cardh5='Business Jet Charter' text='It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using Content here, content here, making it look like readable English. Many desktop publishing packages and web page editors'/>
      <Card img='./img/orin.png'/>

    </div>
    <Mal/>
 
   <div className="asd">
    <div className="App2">
      <Card3 img='./img/orink.png' text='Luxury And Comfort' Cardp='It is a long established fact that a reader will be distracted by the readable'/>
      <Card3 img='./img/orink.png' text='Luxury And Comfort' Cardp='It is a long established fact that a reader will be distracted by the readable'/>
    </div>
    <div className="sam">
      <img src="./img/sam4.png" alt="" />
    </div>
    <div className="dsa">
    <Card3 img='./img/orink.png' text='Luxury And Comfort' Cardp='It is a long established fact that a reader will be distracted by the readable'/>
    <Card3 img='./img/orink.png' text='Luxury And Comfort' Cardp='It is a long established fact that a reader will be distracted by the readable'/>
    </div>
   </div>
   <TT/>
   <div className="App3">
   <div className="sdf11">
    <div>

   <Card4  img4='img/sam.png' Card4p='Piaggio P.180 Avanti' />
    </div>
    <div>

<Card4  img4='img/sam.png' Card4p='Piaggio P.180 Avanti' />
 </div>    <div>

<Card4  img4='img/sam.png' Card4p='Piaggio P.180 Avanti' />
 </div>    <div>

<Card4  img4='img/sam.png' Card4p='Piaggio P.180 Avanti' />
 </div>
   </div>
   </div>
   <TTT/>
   <div className="Cardd">
<Cardd name='Popular' ppp='What You’ll Get' ppp1='One-time initiation fee $0' ppp2='Deposit $50k' ppp3='Pricing / rates  Dynamic' ppp4='Priority fleet access Yes' ppp5='Guaranteed fleet access No' ppnarx='$250/month' pptugma='Choose' /> 

<Cardd name='Popular' ppp='What You’ll Get' ppp1='One-time initiation fee $0' ppp2='Deposit $50k' ppp3='Pricing / rates  Dynamic' ppp4='Priority fleet access Yes' ppp5='Guaranteed fleet access No' ppnarx='$250/month' pptugma='Choose' /> 

<Cardd name='Popular' ppp='What You’ll Get' ppp1='One-time initiation fee $0' ppp2='Deposit $50k' ppp3='Pricing / rates  Dynamic' ppp4='Priority fleet access Yes' ppp5='Guaranteed fleet access No' ppnarx='$250/month' pptugma='Choose' /> 
   </div>
   <Fotr/>
    </>
  )
}
export default App
