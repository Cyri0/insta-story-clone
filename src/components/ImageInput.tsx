import { useState, type ChangeEvent } from "react"

function imageToBase64(file:File): Promise<string>{
    return new Promise((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = () => {
            if(typeof reader.result === "string"){
                resolve(reader.result)
            }else{
                reject(new Error("Ezt nem sikerült konvertálni barátom..."))
            }
        }
        reader.onerror = () => {
            reject(reader.error ?? new Error("Ezt nem sikerült beolvasni barátom..."))
        }
        reader.readAsDataURL(file)
    })
}

type ImageInputProps = {
    uploadNewImage: (image: string) => void
}

const ImageInput = ({uploadNewImage}:ImageInputProps) => {
  const [loading, setLoading] = useState<boolean>(false)

  const handleUpload = async (e:ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if(!file) return;
    setLoading(true)
    const base64string = await imageToBase64(file)
    uploadNewImage(base64string)
    setLoading(false)
  }

  return (
    <div>
        <input 
            type="file"
            accept="image/*"
            disabled={loading}
            onChange={handleUpload}
        />

        { loading && <span>⌛</span> }
    </div>
  )
}

export default ImageInput