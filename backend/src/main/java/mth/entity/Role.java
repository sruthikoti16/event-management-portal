package mth.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "roles")
public class Role {
	 @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	 private Long id;

	    public Long getId() {
		return id;
	}

	 public void setId(Long id) {
		 this.id = id;
	 }

	 public String getRoleName() {
		 return roleName;
	 }

	 public void setRoleName(String roleName) {
		 this.roleName = roleName;
	 }

		private String roleName;

		@Override
		public String toString() {
			return "Role [id=" + id + ", roleName=" + roleName + "]";
		}

}
