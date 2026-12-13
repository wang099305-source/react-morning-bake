import React from 'react'
function ProductsCard ({ name , description ,  price, imge}) {
  return (
   <div className="w-80 rounded-xl bg-white p-6 shadow mt-6">

     <img src={imge}className="mt-3 h-60 w-full rounded-lg object-cover"/>

      <h1 className="text-2xl font-bold text-center m-3 ">
       {name}
      </h1>
      <p className="mt-4 text-gray-500 font-bold text-center">
       {description}
      </p>
       <h1 className="mt-4 text-orange-500 font-bold text-center">
       {price} บาท
      </h1>


   </div>
  )
}

export default ProductsCard