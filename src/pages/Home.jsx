import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const photos = [
  {
    id: 1,
    image: '/images/home.jpeg',
  },
]
const Home = () => {
  return (
     <MainLayout>
        <PageTitle title="Welcome to  Mornig Bake"/>
          <div className="py-16 text-center">

        {photos.map((photo) => (
          <div key={photo.id}>
            <img
              src={photo.image}
              alt={photo.title}
              className="w-full max-w-2xl h-150 mx-auto rounded-lg object-cover"
            />
            <p>{photo.title}</p>
          </div>
        ))}
<br />
        <p className="mt-2 text-gray-600">
          Freshly baked bread and pastries, made with love every moring.
        </p>
        <a href="/products"><button className="mt-4 rounded-full bg-orange-600 px-4 py-2 text-white mx-auto block">
          View Products
        </button></a>

        </div>

    </MainLayout>
  )
}

export default Home