package UrbanVastra.Urban_vastra_Backend.controller;

import UrbanVastra.Urban_vastra_Backend.exception.OrderException;
import UrbanVastra.Urban_vastra_Backend.model.Order;
import UrbanVastra.Urban_vastra_Backend.repository.OrderRepository;
import UrbanVastra.Urban_vastra_Backend.response.PaymentLinkResponse;
import UrbanVastra.Urban_vastra_Backend.service.OrderService;
import UrbanVastra.Urban_vastra_Backend.service.UserService;
import com.razorpay.Payment;
import com.razorpay.PaymentLink;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class PaymentController {

    @Value("${razorpay.api.key}")
    String apiKey;

    @Value("${razorpay.api.secret}")
    String apiSecret;

    @Autowired
    private OrderService orderService;

    @Autowired
    private UserService userService;

    @Autowired
    private OrderRepository orderRepository;

    @PostMapping("/payments/{orderId}")
    public ResponseEntity<PaymentLinkResponse> createPaymentLink(@PathVariable Long orderId, @RequestHeader("Authorization") String jwt) throws OrderException, RazorpayException {
        
        Order order = orderService.findOrderById(orderId);
        
        try {
            RazorpayClient razorpay = new RazorpayClient(apiKey, apiSecret);

            JSONObject paymentLinkRequest = new JSONObject();
            paymentLinkRequest.put("amount", order.getTotalPrice() * 100);
            paymentLinkRequest.put("currency", "INR");

            JSONObject customer = new JSONObject();
            customer.put("name", order.getUser().getFirstName());
            customer.put("email", order.getUser().getEmail());
            paymentLinkRequest.put("customer", customer);

            JSONObject notify = new JSONObject();
            notify.put("sms", true);
            notify.put("email", true);
            paymentLinkRequest.put("notify", notify);

            paymentLinkRequest.put("callback_url", "http://localhost:5173/payment/" + orderId);
            paymentLinkRequest.put("callback_method", "get");

            PaymentLink payment = razorpay.paymentLink.create(paymentLinkRequest);
            String paymentLinkId = payment.get("id");
            String paymentLinkUrl = payment.get("short_url");

            PaymentLinkResponse res = new PaymentLinkResponse();
            res.setPayment_link_id(paymentLinkId);
            res.setPayment_link_url(paymentLinkUrl);

            return new ResponseEntity<>(res, HttpStatus.CREATED);

        } catch (Exception e) {
            throw new RazorpayException(e.getMessage());
        }
    }

    @PostMapping("/payments/test")
    public ResponseEntity<java.util.Map<String, Object>> createTestPaymentLink() throws RazorpayException {
        try {
            RazorpayClient razorpay = new RazorpayClient(apiKey, apiSecret);

            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", 100 * 100); // 100 INR in paise
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", "txn_test_123");

            com.razorpay.Order order = razorpay.orders.create(orderRequest);
            
            java.util.Map<String, Object> res = new java.util.HashMap<>();
            res.put("order_id", order.get("id"));
            res.put("amount", 100 * 100);
            res.put("currency", "INR");
            res.put("key", apiKey);

            return new ResponseEntity<>(res, HttpStatus.CREATED);

        } catch (Exception e) {
            throw new RazorpayException(e.getMessage());
        }
    }

    @GetMapping("/payments")
    public ResponseEntity<String> redirect(@RequestParam(name="payment_id") String paymentId, @RequestParam(name="order_id") Long orderId) throws OrderException, RazorpayException {
        
        Order order = orderService.findOrderById(orderId);
        RazorpayClient razorpay = new RazorpayClient(apiKey, apiSecret);
        
        try {
            Payment payment = razorpay.payments.fetch(paymentId);
            
            if (payment.get("status").equals("captured")) {
                order.getPaymentDetails().setPaymentId(paymentId);
                order.getPaymentDetails().setStatus("COMPLETED");
                order.setOrderStatus("PLACED");
                orderRepository.save(order);
            }
            
            return new ResponseEntity<>("Your order has been placed!", HttpStatus.ACCEPTED);
            
        } catch (Exception e) {
            throw new RazorpayException(e.getMessage());
        }
    }
}
