import React, { useEffect } from 'react'
import { useState } from 'react'

const App = () => {
  const [form, setForm] = useState({
    name: '',
    PrevImg: [] as string[],
    img: [] as File[]
  })



  const handelImgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target

    if (name === "productImg") {
      if (e.target.files?.length === 0 || !e.target.files) {
        console.log('file is required')
        return
      }

      const ProductImages = Array.from(e.target.files)
      const ProductsURL = ProductImages.map((file) => (
        URL.createObjectURL(file)
      ))
      setForm((prev) => ({
        ...prev,
        img: ProductImages,
        PrevImg: ProductsURL
      }))


    }
    else {
      setForm((prev) => ({
        ...prev,
        [name]: value
      }))
    }
  }


  useEffect(() => {
    return () => {
      form.PrevImg.forEach((file) => URL.revokeObjectURL(file))
    }
  }, [form.PrevImg])

  const handelSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData()
    
     
  }


  return (
    <div>

    </div>
  )
}

export default App
