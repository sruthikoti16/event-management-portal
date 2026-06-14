package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.entity.Role;

public interface RoleRepository extends JpaRepository<Role, Long> {

}