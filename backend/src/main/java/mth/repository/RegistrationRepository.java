package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.entity.Registration;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {

}