import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

const NotFound = () => {
  return (
     <MainLayout>
        <PageTitle title="Not Found" />
        <h1 className="text-center text-4xl font-bolt text-red-600">...ไม่พบหน้าที่ต้องการ...</h1>
        <br />
         <a href="/"><button className="mt-4 rounded-full bg-orange-600 px-4 py-2 text-white mx-auto block">
          View Products
        </button></a>
    </MainLayout>
  )
}

export default NotFound