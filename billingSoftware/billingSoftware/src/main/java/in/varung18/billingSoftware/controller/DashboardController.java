package in.varung18.billingSoftware.controller;

import in.varung18.billingSoftware.io.DashboardResponse;
import in.varung18.billingSoftware.io.OrderResponse;
import in.varung18.billingSoftware.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class DashboardController {

    private final OrderService orderService;

    @GetMapping("/dashboard")
    public DashboardResponse getDashboardData ()  {
        LocalDate today = LocalDate.now();
        LocalDateTime startOfDay = today.atStartOfDay();
        LocalDateTime endOfDay = today.atTime(23, 59, 59);

        Double todaySale = orderService.sumSalesByDate(startOfDay, endOfDay);
        Long todayOrderCount = orderService.countByOrderDate(startOfDay, endOfDay);
        List<OrderResponse> recentOrders = orderService.findRecentOrders();
        return new DashboardResponse(
                todaySale != null ? todaySale : 0.0,
                todayOrderCount != null ? todayOrderCount : 0,
                recentOrders
        );
    }
}
