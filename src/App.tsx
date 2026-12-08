import { useEffect, useState } from "react"
import ImageInput from "./components/ImageInput"

const removeTime = 5

type StoryImage = {
  imageBase64: string, 
  date: string,
  timeLeft: number,
}

const App = () => {
  const [images, setImages] = useState<StoryImage[]>([])

  const uploadNewImage = (image: string) => {

    const newImage:StoryImage = {
      imageBase64: image,
      date: (new Date()).toISOString(),
      timeLeft: removeTime
    }

    setImages(prev => [...prev, newImage])
  }

  useEffect(()=>{
    const intervalId = setInterval(()=>{
      const currentDateTime = new Date()

      images.forEach((image) => {
        const timeSpent = currentDateTime.getTime() - (new Date(image.date)).getTime()
        if(timeSpent > removeTime * 1000){
          setImages(prev => prev.filter((prevImg) => prevImg !== image))
        }
      })
    }, 500)

    return () => clearInterval(intervalId)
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