
import Card from './components/Card'



const App = () => {

  const products = [
    { title: "iPhone 17", description: "New iPhone 17 256GB renewed", img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97" },
    { title: "AirPods", description: "AirPods Pro with noise cancellation", img: "https://images.unsplash.com/photo-1588423771073-b8903fbb85b5" },
    { title: "Headphones", description: "Sony WH-1000XM4 wireless headphones", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e" }
  ]

  return (
    <div className="flex gap-4 p-4 justify-center items-center flex-wrap max-w-6xl mx-auto">
       <h2 className="text-3xl font-bold mb-4 w-full ">  Products</h2>
       <p className="text-lg text-gray-600 mb-8 w-full ">Created by Khaled Saeed</p>
     {products.map((product, index) => (
      <Card key={index} title={product.title} description={product.description} img={product.img} />

     ))} 
 

  
    </div>
  )
}

export default App