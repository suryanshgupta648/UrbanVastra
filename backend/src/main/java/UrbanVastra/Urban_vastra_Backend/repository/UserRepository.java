package UrbanVastra.Urban_vastra_Backend.repository;

import UrbanVastra.Urban_vastra_Backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    public User findByEmail(String email);
}
