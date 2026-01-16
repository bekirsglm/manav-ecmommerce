  import Grocery from "@/app/api/models/Grocery";
  import { getAllProducts } from "@/service/product-service";
  import { FC } from "react";
  import { BiCategory } from "react-icons/bi";
  import Card from "./card";
import { categoryNames } from "@/utils/constants";
  
    


  const Products:FC = async () => {
  const {groceries} = await getAllProducts();
  //apiden karışık olarak gelene  ürün verllerini  kategorisine ögöre dizilere ayır
  const groupedProduct = groceries.reduce<Record<string, Product[]>>((obj,grocery) => {

    // ürünün kategorisini alıyoruz burda
    const category = grocery.category;

    // nesne içerisinde kategori ismine karşılık field var mı yoksa o kategori isminde boş bir dizi oluştur
    if(!obj[category]){
      obj[category] = [];
    }

    // nesne içerisindeki ürünün kategorisine  ait diziye ürüne ekliyoruz
    obj[category].push(grocery);

    //nesneyi döndür
    return obj;
  }, {});

  console.log(groupedProduct);

    return (
     <div className="space-y-10">
  {Object.entries(groupedProduct).map(([category, products]) => (
    <div key={category}>
      <h2 className="text-2xl font-bold mb-5">{categoryNames[category as keyof typeof categoryNames]}</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl-grid-cols-4 gap-5">
        {products.map((product) => 
        <Card product={product} key={product._id} /> )}
      </div>
    </div>
  ))}
</div>
    );
  };

  export default Products;
