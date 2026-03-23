package in.varung18.billingSoftware.service;

import com.razorpay.RazorpayException;
import in.varung18.billingSoftware.io.RazorpayOrderResponse;

public interface RazorpayService {
    RazorpayOrderResponse createOrder(Double amount, String currency) throws RazorpayException;
}
