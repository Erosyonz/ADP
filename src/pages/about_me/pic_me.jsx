import alleah from '../../assets/alleah.png'
import orangeST from '../../assets/orangeST.png'
import introA from '../../assets/IntroA.png'
function PicMe() {
  return (
    <div className="h-full w-full overflow-hidden relative">
      <div className='z-10 translate-y-5'>
        <img
            src={alleah}
            className="block h-full w-full object-contain -rotate-5"
        />
      </div>
      
      <div className='z-20 -translate-y-90 translate-x-5' >
        <img
            src={orangeST}
            className="block h-full w-[25%] object-contain -rotate-25"
        />
      </div>



    </div>
  )
}

export default PicMe