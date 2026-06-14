package mth.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "registrations")
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Many registrations can belong to one user
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Many registrations can belong to one event
    @ManyToOne
    @JoinColumn(name = "event_id")
    private Event event;

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public Event getEvent() {
        return event;
    }

    public void setEvent(Event event) {
        this.event = event;
    }

	@Override
	public String toString() {
		return "Registration [id=" + id + ", user=" + user + ", event=" + event + "]";
	}
}