import { useEffect, useState } from "react"
import ImageInput from "./components/ImageInput"

type StoryImage = {
  imageBase64: string, 
  date: string,
}

const App = () => {
  const [images, setImages] = useState<StoryImage[]>([])

  const uploadNewImage = (image: string) => {

    const newImage:StoryImage = {
      imageBase64: image,
      date: (new Date()).toISOString()
    }

    setImages(prev => [...prev, newImage])
  }

  useEffect(()=>{
    setInterval(()=>{
      const currentDateTime = new Date()

      images.forEach((image) => {
        const timeSpent = currentDateTime.getTime() - (new Date(image.date)).getTime()
        if(timeSpent > 3 * 1000){
          setImages(prev => prev.filter((prevImg) => prevImg !== image))
        }
      })
    }, 500)
  },[images])

  return (
    <div>
      <h1>Alsópolcos Insta</h1>
      <ImageInput uploadNewImage={uploadNewImage}/>

      <div className="imageWrapper">
        {images.map(image => <img src={image.imageBase64} />)}
      </div>
    </div>
  )
}

export default App