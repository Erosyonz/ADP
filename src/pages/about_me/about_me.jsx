import paperClip from '../../assets/paperClip.png'
import PicMe from './pic_me.jsx'
import Bio from './bio.jsx'
import papers from '../../assets/papers.png'
import paperA from '../../assets/paperA.png'

function AboutMe() {
  return (
    <div className="relative bg-[#debf76] h-[80vh] w-full rounded-[10px] flex items-center">
      <div className="relative z-20 -ml-57">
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
     

      
      <div className="absolute left-15 top-33 z-30 w-90">
        <PicMe />
      </div>
  
    </div>
  )
}

export default AboutMe