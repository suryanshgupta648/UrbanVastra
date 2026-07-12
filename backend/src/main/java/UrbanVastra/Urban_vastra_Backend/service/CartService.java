package UrbanVastra.Urban_vastra_Backend.service;

import UrbanVastra.Urban_vastra_Backend.exception.ProductException;
import UrbanVastra.Urban_vastra_Backend.model.Cart;
import UrbanVastra.Urban_vastra_Backend.model.User;
import UrbanVastra.Urban_vastra_Backend.request.AddItemRequest;

public interface CartService {
    public Cart createCart(User user);
    public String addCartItem(Long userId, AddItemRequest req) throws ProductException;
    public Cart findUserCart(Long userId);
}
