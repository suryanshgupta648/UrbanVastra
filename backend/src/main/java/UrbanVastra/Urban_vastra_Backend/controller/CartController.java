package UrbanVastra.Urban_vastra_Backend.controller;

import UrbanVastra.Urban_vastra_Backend.exception.CartItemException;
import UrbanVastra.Urban_vastra_Backend.exception.ProductException;
import UrbanVastra.Urban_vastra_Backend.exception.UserException;
import UrbanVastra.Urban_vastra_Backend.model.Cart;
import UrbanVastra.Urban_vastra_Backend.model.CartItem;
import UrbanVastra.Urban_vastra_Backend.model.User;
import UrbanVastra.Urban_vastra_Backend.request.AddItemRequest;
import UrbanVastra.Urban_vastra_Backend.service.CartItemService;
import UrbanVastra.Urban_vastra_Backend.service.CartService;
import UrbanVastra.Urban_vastra_Backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private CartItemService cartItemService;

    @Autowired
    private UserService userService;

    @GetMapping("/")
    public ResponseEntity<Cart> findUserCart(@RequestHeader("Authorization") String jwt) throws UserException {
        User user = userService.findUserProfileByJwt(jwt);
        Cart cart = cartService.findUserCart(user.getId());
        return new ResponseEntity<>(cart, HttpStatus.OK);
    }

    @PutMapping("/add")
    public ResponseEntity<String> addItemToCart(@RequestBody AddItemRequest req, @RequestHeader("Authorization") String jwt) throws UserException, ProductException {
        User user = userService.findUserProfileByJwt(jwt);
        cartService.addCartItem(user.getId(), req);
        return new ResponseEntity<>("Item Added To Cart", HttpStatus.OK);
    }

    @DeleteMapping("/cartItem/{cartItemId}")
    public ResponseEntity<String> removeCartItem(@PathVariable Long cartItemId, @RequestHeader("Authorization") String jwt) throws UserException, CartItemException {
        User user = userService.findUserProfileByJwt(jwt);
        cartItemService.removeCartItem(user.getId(), cartItemId);
        return new ResponseEntity<>("Item Removed From Cart", HttpStatus.OK);
    }

    @PutMapping("/cartItem/{cartItemId}")
    public ResponseEntity<CartItem> updateCartItem(@PathVariable Long cartItemId, @RequestBody CartItem cartItem, @RequestHeader("Authorization") String jwt) throws UserException, CartItemException {
        User user = userService.findUserProfileByJwt(jwt);
        CartItem updatedCartItem = cartItemService.updateCartItem(user.getId(), cartItemId, cartItem);
        return new ResponseEntity<>(updatedCartItem, HttpStatus.OK);
    }
}
