package in.varung18.billingSoftware.controller;

import com.razorpay.RazorpayException;
import in.varung18.billingSoftware.io.OrderResponse;
import in.varung18.billingSoftware.io.PaymentRequest;
import in.varung18.billingSoftware.io.PaymentVerificationRequest;
import in.varung18.billingSoftware.io.RazorpayOrderResponse;
import in.varung18.billingSoftware.service.OrderService;
import in.varung18.billingSoftware.service.RazorpayService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final RazorpayService razorpayService;
    private final OrderService orderService;

    @PostMapping("/create-order")
    @ResponseStatus(HttpStatus.CREATED)
    public RazorpayOrderResponse createRazorpayOrder(@RequestBody PaymentRequest request) throws RazorpayException {
        return razorpayService.createOrder(request.getAmount(), request.getCurrency());
    }

    @PostMapping("/verify")
    public OrderResponse verifyPayment(@RequestBody PaymentVerificationRequest request) {
        return orderService.verifyPayment(request);
    }
}
