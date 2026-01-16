"use client"

import { checkoutBasket} from '@/service/basket-service';
import{ useState, type FC } from 'react'
import { FaSpinner } from 'react-icons/fa';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { toast } from 'react-toastify';

const CheckOutButton:FC = () => {
    const [loading, setLoading] = useState<boolean>(false);

     const handleCheckout = async () => {
          setLoading(true);

          try {
            // sepetteki ürünleri satın alım oturumunu oluştur
            const data = await checkoutBasket();

            // kullancıyı apinin gönderdği uryle yönlendir
            window.location.href = data.url
          } catch (error) {
            toast.error("Bir Hata Oluştu");
          } finally {
            setLoading(false);
          }
     };
  return (
    <button disabled={loading} onClick={handleCheckout} className='flex items-center cursor-pointer justify-center gap-2 mb-2  w-full bg-green-600 text-white px-4 h-10 rounded-md hover:bg-green-700 transtion  disabled:brightness-75 disabled:cursor-not-allowed'>
        {loading ? <FaSpinner className='animate-spin' /> : <MdOutlineShoppingCart /> }
      Ödeme Yap
    </button>
  )
};

export default CheckOutButton;
