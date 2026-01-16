"use client"

import { clearBasket } from "@/service/basket-service";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";


const ClearButton = () => {

  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const handleClear  = async () => {
    setLoading(true);

    try {
      await clearBasket();
      router.refresh();
      toast.success("Sepet Temizlendi")
    } catch (error) {
      toast.error("Bir Hata Oluştu")
    }finally{
      setLoading(false);
    }
  };
  return (
    <button onClick={handleClear} 
    disabled={loading}
    className="hover:text-red-600 transition cursor-pointer disable:cursor-not-allowed disabled:text-gray-500">
      Temizle
    </button>
  );
};

export default ClearButton;
