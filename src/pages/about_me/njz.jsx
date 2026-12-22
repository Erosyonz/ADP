import omg from '../../assets/omg.png'
import njzwin from '../../assets/njzwin.png'
import haerin from '../../assets/haerin.png'
import clipS from '../../assets/clipS.png'
import njf from '../../assets/njf.png'

function Njz() {
  return (
    <div className="h-full w-full relative">
      
      <div className="relative z-20 translate-y-25 -translate-x-25">
        <img
          src={omg}
          className="block h-full w-full object-contain -rotate-5"
        />
      </div>

      
      <div className="absolute inset-x-0 bottom-0 z-10 translate-x-5 translate-y-10">
        <img
          src={njzwin}
          className="block h-full w-full object-contain -rotate-15"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 translate-x-35 translate-y-22">
        <img
          src={haerin}
          className="block h-full w-full object-contain -rotate-15"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 translate-x-55 -translate-y-40">
        <img
          src={clipS}
          className="block h-full w-15 object-contain -rotate-45"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 translate-x-10 -translate-y-28">
        <img
          src={clipS}
          className="block h-full w-16 object-contain rotate-25 scale-x-[-1]"
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 -translate-x-18 translate-y-35">
        <img
          src={njf}
          className="block h-full w-40 object-contain "
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 translate-x-40 translate-y-35">
        <img
          src={njf}
          className="block h-full w-40 object-contain "
        />
      </div>
    </div>
  )
}

export default Njz