package UrbanVastra.Urban_vastra_Backend.service;

import UrbanVastra.Urban_vastra_Backend.exception.OrderException;
import UrbanVastra.Urban_vastra_Backend.model.Address;
import UrbanVastra.Urban_vastra_Backend.model.Order;
import UrbanVastra.Urban_vastra_Backend.model.User;

import java.util.List;

public interface OrderService {
    public Order createOrder(User user, Address shippingAddress);
    public Order findOrderById(Long orderId) throws OrderException;
    public List<Order> usersOrderHistory(Long userId);
    public Order placedOrder(Long orderId) throws OrderException;
    public Order confirmedOrder(Long orderId) throws OrderException;
    public Order shippedOrder(Long orderId) throws OrderException;
    public Order deliveredOrder(Long orderId) throws OrderException;
    public Order cancledOrder(Long orderId) throws OrderException;
    public List<Order> getAllOrders();
    public void deleteOrder(Long orderId) throws OrderException;
}
