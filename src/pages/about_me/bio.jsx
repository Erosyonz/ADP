import paperA from '../../assets/paperA.png'
import paperB from '../../assets/paperB.png'
import clipS from '../../assets/clipS.png'

function Bio() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      
      <div className="relative z-10 h-full w-[78%]">
        <img
          src={paperA}
          alt=""
          aria-hidden="true"
          className="block h-full w-full object-cover rotate-90"
        />
      </div>

      
      <div className=" absolute inset-0 z-20 flex items-center justify-center">
        <img
          src={paperB}
          alt=""
          aria-hidden="true"
          className="h-auto w-full -translate-y-2"
        />
      </div>

      <div className="absolute inset-0 z-30 flex items-center justify-center">
        <img
          src={clipS}
          className="h-auto w-[17%] -translate-y-30.5 rotate-299"
        />
      </div>

    </div>
  )
}

export default Bio