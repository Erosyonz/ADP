import paperClip from '../../assets/paperClip.png'
import PicMe from './pic_me.jsx'
import Njz from './njz.jsx'
import Bio from './bio.jsx'
import papers from '../../assets/papers.png'
import paperA from '../../assets/paperA.png'
import introA from '../../assets/IntroA.png'
import dec from '../../assets/dec.png'
import kinsa from '../../assets/kinsa.png'
import eros from '../../assets/eros.png'
import border from '../../assets/border.png'
import stackedP from '../../assets/stackedP.png'
import orangePC from '../../assets/orangePC.png'
import texture from '../../assets/texture.png'

function AboutMe() {
  return (
    <div className="relative bg-[#b68016] h-[80vh] w-full rounded-[10px] flex items-center">

      <img
        src={texture}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-none opacity-35 mix-blend-multiply"
      />
      <div className="relative z-60 -ml-52">
        <img
          src={paperClip}
          alt="Paper clip"
          className="h-100 w-100 object-contain -rotate-90"
        />
      </div>

      <div className="relative z-20 -ml-20">
        <img
          src={papers}
          alt="Paper clip"
          className="h-100 h-[80%] w-[95%]  object-contain -rotate-90"
        />
      </div>
      

      {/* <div className="relative z-10 ml-25 mt-125"> 
        <Bio />
      </div> */}
     

      
      <div className="absolute left-15 top-33 z-50 w-90">
        <PicMe />
      </div>

      <div className="absolute left-90 top-17 z-40 w-150">
        <img
          src={introA}
          className="h-150 w-150 object-contain "
        />
      </div>

      <div className="absolute left-156 top-74 z-10 w-150">
        <img
          src={eros}
          className="h-full w-full object-contain rotate-22"
        />
      </div>

      <div className="absolute left-5 top-85 z-30 w-110">
        <img
          src={kinsa}
          className="h-150 w-150 object-contain rounded-md"
        />
      </div>


      <div className="absolute left-240 -top-20 z-50 w-75 rotate-10">
        <Njz />
      </div>


      <div className="absolute left-212 top-95 z-0 w-120 ">
        <img
          src={stackedP}
          className="h-full w-full object-contain rounded-md rotate-90" 
        />
      </div>

      <div className="absolute left-302 top-115 z-20 w-40 ">
        <img
          src={orangePC}
          className="h-full w-full object-contain rounded-md rotate-90" 
        />
      </div>

    </div>
  )
}

export default AboutMe