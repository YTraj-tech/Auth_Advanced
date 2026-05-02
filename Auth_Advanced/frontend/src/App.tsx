import React from 'react'
import { useState } from 'react'

const App = () => {

  interface Iproduct {
    name: string,
    images: File[]
  }

  const [from, setfrom] = useState<Iproduct>({
    name: "",
    images: []
  })

  const [prevImg, setPrevImg] = useState<string[]>([])

  const handelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target
    if (name === 'ProductsImg') {
      if (!files || files?.length === 0) {
        console.log("please select the file")
        return
      }
      const ProductImages = Array.from(files)
      const ImgUrl = ProductImages.map((file) => URL.createObjectURL(file))
      setPrevImg(ImgUrl);
      setfrom((prev) => ({
        ...prev,
        [name]: ProductImages
      }))
    }
  }

  const handelSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData()
    from.images.forEach((file) => formData.append("images", file))
    formData.append("name", from.name)
    const response = await fetch('/api/createproduct', {
      method: "POST",
      body: formData
    })

    const data = await response.json()
    console.log(data)
  }
  return (
    <div>
      <form onSubmit={handelSubmit}>
        <input type="text" onChange={handelChange} name='name' value={from.name} />
        <input type="file" onChange={handelChange} name='images'  multiple />
        <button type='submit' >Submit</button>
      </form>
    </div>
  )
}

export default App
