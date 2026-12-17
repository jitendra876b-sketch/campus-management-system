package com.campus.management.service;

import com.campus.management.dto.FeeRequest;
import com.campus.management.dto.FeeResponse;
import com.campus.management.entity.Fee;
import com.campus.management.entity.Student;
import com.campus.management.repository.FeeRepository;
import com.campus.management.repository.StudentRepository;
import org.springframework.stereotype.Service;
import com.campus.management.exception.ResourceNotFoundException;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeeService {

    private final FeeRepository feeRepository;
    private final StudentRepository studentRepository;

    public FeeService(FeeRepository feeRepository,
                      StudentRepository studentRepository) {
        this.feeRepository = feeRepository;
        this.studentRepository = studentRepository;
    }

    // Add Fee
    public FeeResponse addFee(FeeRequest request) {

        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student Not Found"));

        Fee fee = new Fee();

        fee.setStudent(student);
        fee.setAmount(request.getAmount());
        fee.setStatus(request.getStatus());

        Fee savedFee = feeRepository.save(fee);

        FeeResponse response = new FeeResponse();

        response.setId(savedFee.getId());
        response.setStudentName(
                student.getFirstName() + " " + student.getLastName());
        response.setAmount(savedFee.getAmount());
        response.setStatus(savedFee.getStatus());

        return response;
    }

    // Get All Fees
    public List<FeeResponse> getAllFees() {

        return feeRepository.findAll()
                .stream()
                .map(fee -> {

                    FeeResponse response = new FeeResponse();

                    response.setId(fee.getId());
                    response.setStudentName(
                            fee.getStudent().getFirstName() + " " +
                                    fee.getStudent().getLastName());

                    response.setAmount(fee.getAmount());
                    response.setStatus(fee.getStatus());

                    return response;

                }).collect(Collectors.toList());
    }

    // Search Fees By Status
    public List<FeeResponse> searchFees(String keyword) {

        return feeRepository.findByStatusContainingIgnoreCase(keyword)
                .stream()
                .map(fee -> {

                    FeeResponse response = new FeeResponse();

                    response.setId(fee.getId());
                    response.setStudentName(
                            fee.getStudent().getFirstName() + " " +
                                    fee.getStudent().getLastName()
                    );
                    response.setAmount(fee.getAmount());
                    response.setStatus(fee.getStatus());

                    return response;

                }).collect(Collectors.toList());
    }
    // Filter Fees By Status
    public List<FeeResponse> getFeesByStatus(String status) {

        return feeRepository.findByStatusIgnoreCase(status)
                .stream()
                .map(fee -> {

                    FeeResponse response = new FeeResponse();

                    response.setId(fee.getId());
                    response.setStudentName(
                            fee.getStudent().getFirstName() + " " +
                                    fee.getStudent().getLastName());

                    response.setAmount(fee.getAmount());
                    response.setStatus(fee.getStatus());

                    return response;

                }).collect(Collectors.toList());
    }

    // Get Fee By Id
    public FeeResponse getFeeById(Long id) {

        Fee fee = feeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fee Not Found"));

        FeeResponse response = new FeeResponse();

        response.setId(fee.getId());
        response.setStudentName(
                fee.getStudent().getFirstName() + " " +
                        fee.getStudent().getLastName());

        response.setAmount(fee.getAmount());
        response.setStatus(fee.getStatus());

        return response;
    }

    // Update Fee
    public FeeResponse updateFee(Long id, FeeRequest request) {

        Fee fee = feeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fee Not Found"));

        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student Not Found"));

        fee.setStudent(student);
        fee.setAmount(request.getAmount());
        fee.setStatus(request.getStatus());

        Fee updatedFee = feeRepository.save(fee);

        FeeResponse response = new FeeResponse();

        response.setId(updatedFee.getId());
        response.setStudentName(
                student.getFirstName() + " " + student.getLastName());
        response.setAmount(updatedFee.getAmount());
        response.setStatus(updatedFee.getStatus());

        return response;
    }

    // Delete Fee
    public void deleteFee(Long id) {

        Fee fee = feeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Fee Not Found"));

        feeRepository.delete(fee);
    }
    // Get Total Fees
    public Double getTotalFees() {
        return feeRepository.getTotalFees();
    }
}
