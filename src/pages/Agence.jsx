import React from 'react'

const Agence = () => {
  return (
    <div>
      <div className='Section1 '>
        <div className='absolute h-[20vw] w-[15vw] overflow-hidden top-50 left-[30vw] rounded-4xl bg-rose-200'>
          <img className='h-full w-full object-cover' src="https://k72.ca/uploads/teamMembers/Claire_480x640-480x640.jpg" alt="" />
        </div>

        <div className='relative mt-[55vh]'>
          <div>
            <h1 className='font-[font2] text-[20vw] uppercase leading-[17vw] text-center'>Soixan7e <br />
              Douze</h1>
          </div>
          <div className='pl-[40%] mt-20'>
            <p className=' font-[font1] text-6xl'> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
          </div>
        </div>
      </div>
      <div className="Section2 h-screen">

      </div>
    </div>
  )
}

export default Agence