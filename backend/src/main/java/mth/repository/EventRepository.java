package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.entity.Event;

public interface EventRepository extends JpaRepository<Event, Long> {

}