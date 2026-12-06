import { Product } from "@/app/types/types";
import { addToCart } from "../../cart/actions";
import { useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { showToast } from "../components/Toaster";

export const useProductItem = (product: Product) => {
  const [isAdded, setIsAdded] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const { data: session } = useSession();

  const handleAddToCart = async () => {
    if (!session) {
      await signIn("google", {
        callbackUrl: "/products",
      });
      return;
    }

    if (isAdded || isAdding || product.quantity < 1) return;

    setIsAdding(true);
    try {
      await addToCart(product.id);
      setIsAdded(true);
      showToast({ type: "added", product });
      setTimeout(() => setIsAdded(false), 1800);
    } catch {
      showToast({ type: "error", product });
    } finally {
      setIsAdding(false);
    }
  };

  return { handleAddToCart, isAdded, isAdding };
};
