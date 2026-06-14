package mth.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.entity.Registration;
import mth.repository.RegistrationRepository;

@Service
public class RegistrationService {

    @Autowired
    private RegistrationRepository registrationRepository;

    // Save Registration
    public Registration saveRegistration(Registration registration) {
        return registrationRepository.save(registration);
    }

    // Get All Registrations
    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }

    // Delete Registration
    public void deleteRegistration(Long id) {
        registrationRepository.deleteById(id);
    }
}