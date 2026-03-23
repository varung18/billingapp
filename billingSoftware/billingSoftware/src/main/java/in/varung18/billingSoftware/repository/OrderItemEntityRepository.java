package in.varung18.billingSoftware.repository;

import in.varung18.billingSoftware.entity.OrderItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemEntityRepository extends JpaRepository <OrderItemEntity, Long> {
    
}
