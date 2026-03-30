import './App.css'
import Image from './Image'

function App() {

  return (
    <>
      <h1>The Powerpuff Girls</h1>
      <section className='image_section'>
        <div className='blue'>
          <Image img_file={"bubbles.png"} width={110} height={100} 
          alt={"Picture of Bubbles"} />
          <h2>Bubbles</h2>
        </div>
        <div className='red'>
          <Image img_file={"blossom.png"} width={110} height={100} 
          alt={"Picture of Blossom"} />
          <h2>Blossom</h2>
        </div>
        <div className='green'>
          <Image img_file={"buttercup.png"} width={110} height={100} 
          alt={"Picture of Buttercup"} />
          <h2>Buttercup</h2>
        </div>
      </section>
      <div>
        <Image img_file={"mojojojo.png"} width={500} height={300} 
        alt={"The Powerpuff Girls defeating Mojo Jojo"} />
      </div>
    </>
  )
}

export default App