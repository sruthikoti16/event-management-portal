package mth.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import mth.entity.Menu;
import mth.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long>{
	
	@Query("select U.id from User U where U.email=:email")
	public Object checkByEmail(@Param("email") String email);
	
	@Query("select U.role from User U where U.email =:username and U.password=:password")
	public Object validatecredentials(@Param("username") String username,@Param("password") String password);
	
	@Query("select U from User U where U.email=:email")
	public Object findByEmail(@Param("email") String email);
	
	@Query("select R.menu from RoleMapping R where R.role.id = :role order by R.menu.id")
	List<Menu> getMenu(@Param("role") Long role);
	
	@Query("select U from User U where U.email = :email")
	User profileByEmail(@Param("email") String email);
}