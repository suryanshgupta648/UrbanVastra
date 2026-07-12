package UrbanVastra.Urban_vastra_Backend.service;

import UrbanVastra.Urban_vastra_Backend.exception.CartItemException;
import UrbanVastra.Urban_vastra_Backend.exception.UserException;
import UrbanVastra.Urban_vastra_Backend.model.Cart;
import UrbanVastra.Urban_vastra_Backend.model.CartItem;
import UrbanVastra.Urban_vastra_Backend.model.Product;

public interface CartItemService {
    public CartItem createCartItem(CartItem cartItem);
    public CartItem updateCartItem(Long userId, Long id, CartItem cartItem) throws CartItemException, UserException;
    public CartItem isCartItemExist(Cart cart, Product product, String size, Long userId);
    public void removeCartItem(Long userId, Long cartItemId) throws CartItemException, UserException;
    public CartItem findCartItemById(Long cartItemId) throws CartItemException;
}
