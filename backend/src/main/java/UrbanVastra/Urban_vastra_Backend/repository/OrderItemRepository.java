package UrbanVastra.Urban_vastra_Backend.repository;

import UrbanVastra.Urban_vastra_Backend.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
