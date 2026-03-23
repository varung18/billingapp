package in.varung18.billingSoftware.service;

import in.varung18.billingSoftware.io.OrderRequest;
import in.varung18.billingSoftware.io.OrderResponse;
import in.varung18.billingSoftware.io.PaymentVerificationRequest;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderService {
    OrderResponse createOrder(OrderRequest request);

    void deleteOrder(String orderId);

    List<OrderResponse> getLatestOrders();

    OrderResponse verifyPayment(PaymentVerificationRequest request);

    Double sumSalesByDate(LocalDateTime start, LocalDateTime end);

    Long countByOrderDate(LocalDateTime start, LocalDateTime end);

    List<OrderResponse> findRecentOrders();
}
