import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'

function About() {
  return (
    <MainLayout>
     <h2 className="text-2xl font-bold text-orange-800 ">About</h2>
         <br />
        <hr />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mt-5">
        <img src="images/about.jpeg" className='w-full cover-object max-w-xl'/>
        <section className='p-6 pt-25 '>
          <h3 className="text-xl font-bold text-amber-500">Morning Bake</h3>
          <p>Location : Nakhonpathom, Thailand</p>
          <p>Opening Hours: 07:00 - 17:00</p>
          <p>Tel: 0949073026</p>
        </section>
        </div>  

    </MainLayout>
  )
}
export default About