import { createContext, useContext, useState } from 'react';

const LocalStateContext = createContext();
const LocalStateProvider = LocalStateContext.Provider;

function CartStateProvider({ children }) {
  // This is our own custom provider! We will store data (state) and functionality (updaters) and anyone can access it via the consumer!

  const [cartOpen, setCartOpen] = useState(false);

  // Helper functions
  function toggleCart() {
    setCartOpen(!cartOpen);
  }
  function closeCart() {
    setCartOpen(false);
  }
  function openCart() {
    setCartOpen(true);
  }
  return (
    <LocalStateProvider value={{ cartOpen, setCartOpen, closeCart, openCart }}>
      {children}
    </LocalStateProvider> // value is the thing that anyone can access. In this case it is our cartOpen var
  );
}
// Make a custom Hook for accessing the cart local state
//  When we want to be able to access the cart data we don't have to both import useContext and the context itself
//  We can just use the useCart Hook that can internally access these values for us
function useCart() {
  // We use a consumer here to access the local state
  const all = useContext(LocalStateContext);
  return all;
}
export { CartStateProvider, useCart };
