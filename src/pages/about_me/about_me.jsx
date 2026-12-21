import paperClip from '../../assets/paperClip.png'
import PicMe from './pic_me.jsx'
import Njz from './njz.jsx'
import Bio from './bio.jsx'
import papers from '../../assets/papers.png'
import paperA from '../../assets/paperA.png'
import introA from '../../assets/IntroA.png'
import dec from '../../assets/dec.png'
import kinsa from '../../assets/kinsa.png'

function AboutMe() {
  return (
    <div className="relative bg-[#b68016] h-[80vh] w-full rounded-[10px] flex items-center">
      <div className="relative z-60 -ml-52">
        <img
          src={paperClip}
          alt="Paper clip"
          className="h-100 w-100 object-contain -rotate-90"
        />
      </div>

      <div className="relative z-10 -ml-20">
        <img
          src={papers}
          alt="Paper clip"
          className="h-100 h-[80%] w-[95%]  object-contain -rotate-90"
        />
      </div>
      

      <div className="relative z-0 ml-35 mb-125"> 
        <Bio />
      </div>
     

      
      <div className="absolute left-15 top-33 z-50 w-90">
        <PicMe />
      </div>

      <div className="absolute left-90 top-17 z-40 w-150">
        <img
          src={introA}
          className="h-150 w-150 object-contain "
        />
      </div>

      <div className="absolute left-265 top-80 z-20 w-90">
        <img
          src={dec}
          className="h-150 w-150 object-contain "
        />
      </div>

      <div className="absolute left-5 top-85 z-30 w-110">
        <img
          src={kinsa}
          className="h-150 w-150 object-contain rounded-md"
        />
      </div>


      <div className="absolute left-225 top-33 z-50 w-90">
        <Njz />
      </div>


    </div>
  )
}

export default AboutMe