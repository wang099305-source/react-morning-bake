import React from 'react'
import MainLayout from '../layouts/MainLayout'
import PageTitle from '../components/PageTitle'
import ProductsCard from '../components/ProductsCard'
function Products () {
const Products = [
  {
    id: 1,
    name: "Croissant",
    description: "Buttery and flaky French pastry.",
    price: 55,
    image: "/images/croissant.jpeg"
  },
  {
    id: 2,
    name: "Chocolate Muffin",
    description: "Soft muffin with rich chocolate.",
    price: 45,
    image: "/images/muffin.jpeg"
  },
  {
    id: 3,
    name: "Sourdough",
    description: "Traditional artisan sourdough bread.",
    price: 120,
    image: "/images/sourdough.jpeg"
  }
];

  return (
     <MainLayout>
         <h2 className="text-2xl font-bold text-orange-800 ">Our Products</h2>
         <br />
        <hr />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {Products.map((Products) => (
        <ProductsCard
        key={Products.id}
        name={Products.name}
        description ={Products.description}
        price={Products.price}
        imge={Products.image}

 />
        ))}
        </div>
    </MainLayout>
  )
}

export default Products