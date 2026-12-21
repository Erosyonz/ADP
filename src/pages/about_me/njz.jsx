import omg from '../../assets/omg.png'
import njzwin from '../../assets/njzwin.png'

function Njz() {
  return (
    <div className="h-full w-full relative">
      
      <div className="relative z-20 translate-y-5">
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
    </div>
  )
}

export default Njz